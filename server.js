import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 4173);
const DIST_DIR = path.join(__dirname, 'dist');
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'data', 'portfolio.json');
const UPLOADS_DIR = path.join(PUBLIC_DIR, 'uploads');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readRequestBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function safeResolve(baseDir, reqPath) {
  const normalized = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const resolved = path.join(baseDir, normalized);
  if (!resolved.startsWith(baseDir)) return null;
  return resolved;
}

function serveStaticFile(res, filePath) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const isAsset = ext === '.js' || ext === '.css' || ext === '.woff2';
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
    });
    res.end(content);
  });
}

function ensureDirs() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.mkdirSync(path.join(UPLOADS_DIR, 'profile'), { recursive: true });
  fs.mkdirSync(path.join(UPLOADS_DIR, 'samples'), { recursive: true });
}

ensureDirs();

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(urlObj.pathname);

    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
    }

    if (req.method === 'GET' && pathname === '/api/portfolio') {
      if (!fs.existsSync(DATA_FILE)) {
        return sendJson(res, 404, { error: 'Portfolio data not initialized' });
      }
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      return res.end(raw);
    }

    if (req.method === 'PUT' && pathname === '/api/portfolio') {
      const bodyStr = await readRequestBody(req);
      const parsed = JSON.parse(bodyStr);
      if (!parsed || typeof parsed !== 'object' || !parsed.profile || !parsed.categories) {
        return sendJson(res, 400, { error: 'Invalid portfolio payload' });
      }
      const formatted = JSON.stringify(parsed, null, 2);
      const tmpFile = `${DATA_FILE}.tmp`;
      fs.writeFileSync(tmpFile, formatted, 'utf8');
      fs.renameSync(tmpFile, DATA_FILE);

      const distDataFile = path.join(DIST_DIR, 'portfolio.json');
      if (fs.existsSync(DIST_DIR)) {
        fs.writeFileSync(distDataFile, formatted, 'utf8');
      }
      return sendJson(res, 200, { ok: true, savedAt: new Date().toISOString() });
    }

    if (req.method === 'POST' && pathname === '/api/upload') {
      const bodyStr = await readRequestBody(req);
      const { filename, dataUrl, folder = 'samples' } = JSON.parse(bodyStr);
      if (!filename || !dataUrl || typeof dataUrl !== 'string') {
        return sendJson(res, 400, { error: 'Missing filename or dataUrl' });
      }
      const safeFolder = folder === 'profile' ? 'profile' : 'samples';
      const match = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp|gif|svg\+xml));base64,(.+)$/i);
      if (!match) {
        return sendJson(res, 400, { error: 'Only PNG, JPG, WEBP, GIF, or SVG base64 images are allowed' });
      }
      const mime = match[1].toLowerCase();
      const base64Data = match[2];
      const extMap = {
        'image/png': '.png',
        'image/jpeg': '.jpg',
        'image/jpg': '.jpg',
        'image/webp': '.webp',
        'image/gif': '.gif',
        'image/svg+xml': '.svg',
      };
      const baseName = path
        .basename(filename, path.extname(filename))
        .replace(/[^a-zA-Z0-9_-]/g, '-')
        .slice(0, 48) || 'asset';
      const finalName = `${baseName}-${Date.now()}${extMap[mime] || '.png'}`;
      const buffer = Buffer.from(base64Data, 'base64');

      const targetDir = path.join(UPLOADS_DIR, safeFolder);
      fs.mkdirSync(targetDir, { recursive: true });
      const targetPath = path.join(targetDir, finalName);
      fs.writeFileSync(targetPath, buffer);

      const distUploadDir = path.join(DIST_DIR, 'uploads', safeFolder);
      if (fs.existsSync(DIST_DIR)) {
        fs.mkdirSync(distUploadDir, { recursive: true });
        fs.writeFileSync(path.join(distUploadDir, finalName), buffer);
      }

      return sendJson(res, 200, {
        ok: true,
        url: `/uploads/${safeFolder}/${finalName}`,
        filename: finalName,
      });
    }

    // Serve /uploads/* directly from public/uploads so newly uploaded files resolve immediately
    if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
      const rel = pathname.replace(/^\/uploads\//, '');
      const uploadPath = safeResolve(UPLOADS_DIR, rel);
      if (uploadPath && fs.existsSync(uploadPath) && fs.statSync(uploadPath).isFile()) {
        return serveStaticFile(res, uploadPath);
      }
    }

    // Serve static portfolio.json fallback if requested
    if (req.method === 'GET' && pathname === '/portfolio.json') {
      if (fs.existsSync(DATA_FILE)) {
        return serveStaticFile(res, DATA_FILE);
      }
    }

    // Serve built dist files
    if (req.method === 'GET') {
      const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const distFile = safeResolve(DIST_DIR, relPath);
      if (distFile && fs.existsSync(distFile) && fs.statSync(distFile).isFile()) {
        return serveStaticFile(res, distFile);
      }
      const publicFile = safeResolve(PUBLIC_DIR, relPath);
      if (publicFile && fs.existsSync(publicFile) && fs.statSync(publicFile).isFile()) {
        return serveStaticFile(res, publicFile);
      }
      // SPA route fallback for / and /admin
      const indexHtml = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexHtml)) {
        return serveStaticFile(res, indexHtml);
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found. Run `npm run build` first.');
  } catch (err) {
    console.error('Server error:', err);
    sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Niladri Das Portfolio Server running at:`);
  console.log(`  Viewer Side : http://localhost:${PORT}/`);
  console.log(`  Admin Side  : http://localhost:${PORT}/admin`);
});
