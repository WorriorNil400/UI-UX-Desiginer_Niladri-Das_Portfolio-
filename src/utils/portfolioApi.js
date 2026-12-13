const LOCAL_STORAGE_KEY = 'niladri_portfolio_cms_v1';

export async function fetchPortfolioData() {
  try {
    const res = await fetch('/api/portfolio', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
      } catch {
        // Ignore storage quota errors
      }
      return { data, mode: 'server' };
    }
  } catch {
    // Fallback below when hosted purely statically
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (cached) {
    try {
      return { data: JSON.parse(cached), mode: 'local-cache' };
    } catch {
      // Ignore corrupt cache
    }
  }

  const staticRes = await fetch('/portfolio.json', { cache: 'no-store' });
  if (!staticRes.ok) {
    throw new Error('Failed to load portfolio data');
  }
  const staticData = await staticRes.json();
  return { data: staticData, mode: 'static' };
}

export async function savePortfolioData(data) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues
  }

  try {
    const res = await fetch('/api/portfolio', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      return res.json();
    }
    if (res.status === 404 || res.status === 405) {
      return { ok: true, mode: 'static-browser' };
    }
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to save portfolio data to local server');
  } catch (err) {
    if (err instanceof TypeError) {
      return { ok: true, mode: 'static-browser' };
    }
    throw err;
  }
}

export async function uploadImageFile(file, folder = 'samples') {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        dataUrl,
        folder,
      }),
    });
    if (res.ok) {
      return res.json();
    }
  } catch {
    // Static fallback returns inline dataUrl
  }

  return { ok: true, url: dataUrl, filename: file.name, inlineFallback: true };
}
