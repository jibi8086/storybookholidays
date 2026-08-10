/**
 * Normalize media paths so they keep working on locale routes (/ar, /fr, …).
 * Relative paths like "assets/images/x.jpg" would otherwise resolve to
 * "/ar/assets/images/x.jpg" and 404.
 */
export function mediaUrl(value = '') {
  if (!value) return '';
  const raw = String(value).trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw) || raw.startsWith('data:') || raw.startsWith('blob:')) {
    return raw;
  }
  if (raw.startsWith('/')) {
    return raw;
  }
  return `/${raw.replace(/^\.?\//, '')}`;
}

export default mediaUrl;
