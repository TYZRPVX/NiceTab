/** Display-only URL hints. Never fetch the page or decode opaque identifiers. */
export function getShortTitlePath(
  tab: { title?: string; url?: string },
  enabled = true,
): { text: string; full: string } | undefined {
  if (!enabled || Array.from((tab.title || '').trim()).length > 32 || !tab.url) return;
  let url: URL;
  try {
    url = new URL(tab.url);
  } catch {
    return;
  }
  // Only hierarchical addresses have a useful host-independent path.
  if (!url.host) return;
  const hashRoute = /^#!?\//.test(url.hash);
  const raw = hashRoute
    ? url.hash.replace(/^#!?\/+/, '') + (url.search ? ` ${url.search}` : '')
    : url.pathname.replace(/^\/+/, '') + url.search + url.hash;
  if (!raw) return;
  // decodeURI preserves escaped delimiters, including encoded slashes and query separators.
  const readable = (value: string) => {
    try {
      return decodeURI(value).replace(/[\u0000-\u001f\u007f]/g, '');
    } catch {
      return value;
    }
  };
  const full = readable(raw);
  const boundary = raw.search(/[?# ]/);
  const path = boundary < 0 ? raw : raw.slice(0, boundary);
  const suffix = boundary < 0 ? '' : raw.slice(boundary);
  const shortened = path.split('/').map(segment => {
    const chars = Array.from(readable(segment));
    return chars.length > 24
      ? chars.slice(0, 8).join('') + '…' + chars.slice(-6).join('')
      : chars.join('');
  }).join('/') + readable(suffix);
  const chars = Array.from(shortened);
  const text = chars.length > 72
    ? chars.slice(0, 40).join('') + '…' + chars.slice(-28).join('')
    : shortened;
  return text ? { text, full } : undefined;
}
