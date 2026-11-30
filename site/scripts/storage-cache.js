// D-280: how long browsers and the Supabase CDN may keep a stored file. Every member upload is written to a new,
// never-reused path (a random UUID or a timestamp) and is never overwritten, so a file's bytes at a URL never change:
// it is safe to keep them for a year. Without this, Supabase serves objects with max-age=3600 and every viewer asks
// for every photo again each hour, which is what pushed the org over the Free plan's Cached Egress quota.
// The one exception is the member's own resume (resume-file.js): a fixed path that Replace overwrites, so it keeps
// the short default.
export const IMMUTABLE_CACHE_CONTROL = '31536000';

// Upload options for a file at a path that is never reused.
export const immutableUpload = (contentType, extra = {}) => ({ ...extra, contentType, cacheControl: IMMUTABLE_CACHE_CONTROL });
