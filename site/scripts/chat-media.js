// Chat media egress (D-280). Photos and videos in a chat live in the private message-attachments bucket and are shown
// through signed URLs. A fresh URL on every page load (and every redraw rebuilding each <video>) made browsers download
// the same files again and again: ~2 GB a day of Supabase cached egress from a handful of files. Two fixes live here:
//   1. createSignedUrlStore: a signed URL is kept (per member, in localStorage) until an hour before it expires, so a
//      reload asks for the same URL and the browser serves the file from its own cache.
//   2. collectMedia / restoreMedia: when the thread is redrawn, a photo or video that is already loaded is moved into
//      the new markup instead of being rebuilt (a rebuilt <video> fetches its file again).
// No DOM globals are touched at import, so this runs under node.

export const CHAT_MEDIA_TTL_SECONDS = 24 * 60 * 60;
export const CHAT_MEDIA_REFRESH_MS = 60 * 60 * 1000;
// `brivia-*`: account deletion's clearLocal already removes it; sign-out clears it too.
export const CHAT_MEDIA_STORE_KEY = 'brivia-chat-media-urls';
// Uploaded files never change (each upload gets a new random path, upsert off), so browsers may keep them a year.
export const LONG_CACHE_CONTROL = '31536000';

export const createSignedUrlStore = ({ storage, userId, now = () => Date.now() } = {}) => {
  let entries = {};
  const owner = String(userId || '');
  const read = () => {
    try {
      const raw = storage?.getItem(CHAT_MEDIA_STORE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && parsed.owner === owner && parsed.entries && typeof parsed.entries === 'object') entries = parsed.entries;
    } catch { entries = {}; }
  };
  const write = () => {
    const at = now();
    for (const [path, entry] of Object.entries(entries)) if (!(entry?.expiresAt > at)) delete entries[path];
    try { storage?.setItem(CHAT_MEDIA_STORE_KEY, JSON.stringify({ owner, entries })); } catch { /* storage blocked: memory only */ }
  };
  read();
  return {
    get(path) {
      const entry = entries[path];
      if (!entry || typeof entry.url !== 'string' || !(entry.expiresAt > now())) return null;
      return { url: entry.url, expiresAt: entry.expiresAt };
    },
    set(path, url, expiresAt) {
      entries[path] = { url, expiresAt };
      write();
    },
    clear() {
      entries = {};
      try { storage?.removeItem(CHAT_MEDIA_STORE_KEY); } catch { /* nothing to clear */ }
    },
  };
};

const mediaSrc = (node) => node?.getAttribute?.('src') || '';

// The loaded media elements under root, by data-media-key (the file's storage path).
export const collectMedia = (root) => {
  const kept = new Map();
  if (!root) return kept;
  for (const node of root.querySelectorAll('[data-media-key]')) {
    const key = node.dataset?.mediaKey;
    if (key && !kept.has(key)) kept.set(key, node);
  }
  return kept;
};

// Swap each new element for the old one with the same file, tag and URL. Returns how many were reused.
export const restoreMedia = (kept, root) => {
  if (!root || !kept?.size) return 0;
  let reused = 0;
  for (const node of root.querySelectorAll('[data-media-key]')) {
    const key = node.dataset?.mediaKey;
    const old = key && kept.get(key);
    if (!old || old === node || old.tagName !== node.tagName || mediaSrc(old) !== mediaSrc(node)) continue;
    node.replaceWith(old);
    kept.delete(key);
    reused += 1;
  }
  return reused;
};
