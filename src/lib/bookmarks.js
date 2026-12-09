const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SLUG_PATTERN = /^mona-[a-zA-Z0-9]{4,8}$/;

export function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) throw new Error('Enter a URL to save.');

  const isHttpUrl = /^https?:\/\//i.test(trimmed);
  const isHostWithPort = /^[^/:?#]+:\d+(?:[/?#]|$)/.test(trimmed);
  const hasUnsupportedScheme = /^[a-z][a-z\d+.-]*:/i.test(trimmed) && !isHostWithPort && !isHttpUrl;
  if (hasUnsupportedScheme) {
    throw new Error('Only http and https links can be saved.');
  }

  let parsed;
  try {
    parsed = new URL(isHttpUrl ? trimmed : `https://${trimmed}`);
  } catch {
    throw new Error('Enter a valid web address.');
  }

  if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname) {
    throw new Error('Enter a valid web address.');
  }

  return parsed.href;
}

export function isValidBookmark(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  if (typeof value.url !== 'string' || typeof value.slug !== 'string' || !SLUG_PATTERN.test(value.slug)) {
    return false;
  }

  try {
    return normalizeUrl(value.url) === value.url;
  } catch {
    return false;
  }
}

export function loadBookmarks(serialized) {
  if (typeof serialized !== 'string' || serialized.trim() === '') return [];

  try {
    const value = JSON.parse(serialized);
    if (!Array.isArray(value) || !value.every(isValidBookmark)) return [];
    if (new Set(value.map((bookmark) => bookmark.slug)).size !== value.length) return [];
    return value;
  } catch {
    return [];
  }
}

export function readBookmarks(readStorage) {
  try {
    return loadBookmarks(readStorage());
  } catch {
    return [];
  }
}

export function createUniqueSlug(bookmarks, fillRandomValues) {
  const existingSlugs = new Set(bookmarks.map((bookmark) => bookmark.slug));

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const values = new Uint8Array(6);
    fillRandomValues(values);
    const token = Array.from(values, (value) => BASE62[value % BASE62.length]).join('');
    const slug = `mona-${token}`;
    if (!existingSlugs.has(slug)) return slug;
  }

  throw new Error('Unable to generate a unique bookmark slug. Please try again.');
}

export function formatBookmark(bookmark) {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
