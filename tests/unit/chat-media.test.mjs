// Chat media egress (D-280): stable signed URLs across reloads, loaded media kept across redraws. Run: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { createSignedUrlStore, collectMedia, restoreMedia, CHAT_MEDIA_TTL_SECONDS, CHAT_MEDIA_REFRESH_MS, CHAT_MEDIA_STORE_KEY, LONG_CACHE_CONTROL } from '../../site/scripts/chat-media.js';

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k), data };
};

test('signed URLs last a day, are renewed an hour before they expire, and the key is cleared with other brivia-* keys', () => {
  assert.equal(CHAT_MEDIA_TTL_SECONDS, 86400);
  assert.equal(CHAT_MEDIA_REFRESH_MS, 3600 * 1000);
  assert.match(CHAT_MEDIA_STORE_KEY, /^brivia-/);
  assert.equal(LONG_CACHE_CONTROL, '31536000');
});

test('a URL saved in one page load is returned in the next, so the browser cache is reused', () => {
  const storage = memoryStorage();
  let now = 1_000_000;
  const first = createSignedUrlStore({ storage, userId: 'u1', now: () => now });
  first.set('u1/a.jpg', 'https://x/sign/a?token=1', now + 86_400_000);
  const second = createSignedUrlStore({ storage, userId: 'u1', now: () => now });
  assert.deepEqual(second.get('u1/a.jpg'), { url: 'https://x/sign/a?token=1', expiresAt: now + 86_400_000 });
});

test('another member on the same device never sees the first member\'s URLs', () => {
  const storage = memoryStorage();
  const now = () => 1_000_000;
  createSignedUrlStore({ storage, userId: 'u1', now }).set('u1/a.jpg', 'https://x/a', 2_000_000_000);
  assert.equal(createSignedUrlStore({ storage, userId: 'u2', now }).get('u1/a.jpg'), null);
});

test('expired entries are dropped, and a broken or missing store is harmless', () => {
  const storage = memoryStorage();
  let now = 1_000_000;
  const store = createSignedUrlStore({ storage, userId: 'u1', now: () => now });
  store.set('p', 'https://x/p', now + 10);
  now += 11;
  assert.equal(store.get('p'), null);
  storage.setItem(CHAT_MEDIA_STORE_KEY, '{not json');
  assert.equal(createSignedUrlStore({ storage, userId: 'u1', now: () => now }).get('p'), null);
  const throwing = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); }, removeItem: () => { throw new Error('blocked'); } };
  const safe = createSignedUrlStore({ storage: throwing, userId: 'u1', now: () => now });
  safe.set('p', 'https://x/p', now + 1000);
  assert.equal(safe.get('p').url, 'https://x/p'); // kept in memory for this page load
  safe.clear();
  assert.equal(createSignedUrlStore({ storage: null, userId: 'u1', now: () => now }).get('p'), null);
});

test('clear removes every saved URL', () => {
  const storage = memoryStorage();
  const store = createSignedUrlStore({ storage, userId: 'u1', now: () => 0 });
  store.set('p', 'https://x/p', 10_000);
  store.clear();
  assert.equal(storage.getItem(CHAT_MEDIA_STORE_KEY), null);
  assert.equal(store.get('p'), null);
});

// A tiny element stand-in: just what collectMedia / restoreMedia touch.
const el = (tagName, key, src) => {
  const node = { tagName, src, dataset: { mediaKey: key }, replacedBy: null, getAttribute: (n) => (n === 'src' ? src : null), replaceWith(other) { this.replacedBy = other; } };
  return node;
};
const root = (nodes) => ({ querySelectorAll: (sel) => (sel === '[data-media-key]' ? nodes : []) });

test('a redraw puts back the already loaded photo or video with the same file and URL', () => {
  const oldVideo = el('VIDEO', 'u1/v.mov', 'https://x/v?t=1');
  const oldImg = el('IMG', 'u1/a.jpg', 'https://x/a?t=1');
  const kept = collectMedia(root([oldVideo, oldImg]));
  const newVideo = el('VIDEO', 'u1/v.mov', 'https://x/v?t=1');
  const newImg = el('IMG', 'u1/a.jpg', 'https://x/a?t=2'); // re-signed: different URL, not reused
  const fresh = el('IMG', 'u1/b.jpg', 'https://x/b?t=1');
  assert.equal(restoreMedia(kept, root([newVideo, newImg, fresh])), 1);
  assert.equal(newVideo.replacedBy, oldVideo);
  assert.equal(newImg.replacedBy, null);
  assert.equal(fresh.replacedBy, null);
});

test('one old element is reused once, and a different tag is never swapped in', () => {
  const old = el('IMG', 'k', 'https://x/k');
  const kept = collectMedia(root([old]));
  const a = el('IMG', 'k', 'https://x/k');
  const b = el('IMG', 'k', 'https://x/k');
  const v = el('VIDEO', 'k', 'https://x/k');
  assert.equal(restoreMedia(kept, root([v, a, b])), 1);
  assert.equal(v.replacedBy, null);
  assert.equal(a.replacedBy, old);
  assert.equal(b.replacedBy, null);
  assert.equal(restoreMedia(new Map(), null), 0);
});
