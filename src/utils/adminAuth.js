const AUTH_SALT = 'niladri-portfolio-salt-v1:';
const AUTH_STORAGE_KEY = 'niladri_admin_auth_v1';
const AUTH_SESSION_KEY = 'niladri_admin_session_v1';

export const DEFAULT_ADMIN_AUTH = {
  email: 'niladrid247@gmail.com',
  // SHA-256 of "niladri-portfolio-salt-v1:Niladri@2026"
  passwordHash: 'bf81c9f8b29c54686fbfbed2227325a5609e1150fda02611df84b93280955326',
};

// Pure-JS SHA-256 fallback for contexts without crypto.subtle
function sha256Fallback(ascii) {
  const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};

  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash[7] = hash[6];
      hash[6] = hash[5];
      hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2];
      hash[2] = hash[1];
      hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

export async function hashAdminPassword(password) {
  const input = `${AUTH_SALT}${password}`;
  if (window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  const utf8 = unescape(encodeURIComponent(input));
  return sha256Fallback(utf8);
}

export function getEffectiveAdminAuth(portfolioData) {
  const fromData = portfolioData?.adminAuth;
  if (fromData?.email && fromData?.passwordHash) {
    return {
      email: String(fromData.email).trim().toLowerCase(),
      passwordHash: String(fromData.passwordHash),
    };
  }
  try {
    const cached = localStorage.getItem(AUTH_STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed?.email && parsed?.passwordHash) {
        return {
          email: String(parsed.email).trim().toLowerCase(),
          passwordHash: String(parsed.passwordHash),
        };
      }
    }
  } catch {
    // Ignore parse errors
  }
  return DEFAULT_ADMIN_AUTH;
}

export function persistAuthLocally(auth) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  } catch {
    // Ignore storage quota errors
  }
}

export async function verifyAdminCredentials(emailInput, passwordInput, portfolioData) {
  const auth = getEffectiveAdminAuth(portfolioData);
  const normalizedEmail = String(emailInput || '').trim().toLowerCase();
  if (!normalizedEmail || normalizedEmail !== auth.email.toLowerCase()) {
    return false;
  }
  const inputHash = await hashAdminPassword(String(passwordInput || ''));
  return inputHash === auth.passwordHash;
}

export function getSessionTokenForAuth(auth) {
  return `${auth.email.toLowerCase()}::${auth.passwordHash.slice(0, 16)}`;
}

export function isSessionAuthenticated(portfolioData) {
  try {
    const token = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!token) return false;
    const auth = getEffectiveAdminAuth(portfolioData);
    return token === getSessionTokenForAuth(auth);
  } catch {
    return false;
  }
}

export function setSessionAuthenticated(auth) {
  try {
    sessionStorage.setItem(AUTH_SESSION_KEY, getSessionTokenForAuth(auth));
  } catch {
    // Ignore storage errors
  }
}

export function clearSessionAuthentication() {
  try {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}
