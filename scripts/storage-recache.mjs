// D-280: one-off. Files uploaded before D-280 were stored with Supabase's default Cache-Control (max-age=3600), and an
// object keeps the header it was uploaded with. This re-uploads each member file at the SAME path with the one-year
// cache, so photos already on the site stop being downloaded again every hour. URLs and database rows do not change.
//
// Only paths in a member's own folder (<uuid>/...) are touched: they are never reused. Edge-function logos
// (company-logos/directory/...) are left alone. Cost: one download of each file (uncached egress, a few hundred MB at
// most, from the separate 5 GB Egress quota). Dry run by default.
//
//   SUPABASE_URL=https://<ref>.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node scripts/storage-recache.mjs          # dry run
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/storage-recache.mjs --apply
//
// The service-role key bypasses RLS: run this from your own machine, never commit it, never paste it into the client.
import { createClient } from '@supabase/supabase-js';
import { IMMUTABLE_CACHE_CONTROL } from '../site/scripts/storage-cache.js';

const BUCKETS = ['profile-photos', 'community-posts', 'event-posters', 'event-brochures', 'company-logos', 'message-attachments', 'career-resumes'];
const MEMBER_FOLDER = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const apply = process.argv.includes('--apply');
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'); process.exit(1); }
const admin = createClient(url, key, { auth: { persistSession: false } });

// Every file under prefix (folders have id null in list()).
async function listAll(bucket, prefix = '') {
  const out = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await admin.storage.from(bucket).list(prefix, { limit: 1000, offset });
    if (error) throw new Error(`${bucket}/${prefix}: ${error.message}`);
    for (const item of data) {
      const path = prefix ? `${prefix}/${item.name}` : item.name;
      if (item.id === null) out.push(...await listAll(bucket, path));
      else out.push({ path, size: item.metadata?.size || 0, mimetype: item.metadata?.mimetype, cacheControl: item.metadata?.cacheControl || '' });
    }
    if (data.length < 1000) return out;
  }
}

let total = { files: 0, bytes: 0, done: 0, failed: 0 };
for (const bucket of BUCKETS) {
  let files;
  try { files = await listAll(bucket); } catch (error) { console.warn(`skip ${bucket}: ${error.message}`); continue; }
  // career-resumes paths are <uuid>-<name> at the top level; everything else sits in <uuid>/.
  const own = files.filter((f) => (bucket === 'career-resumes' ? MEMBER_FOLDER.test(f.path.slice(0, 36)) : MEMBER_FOLDER.test(f.path.split('/')[0])));
  const todo = own.filter((f) => !String(f.cacheControl).includes(IMMUTABLE_CACHE_CONTROL));
  const bytes = todo.reduce((sum, f) => sum + f.size, 0);
  console.log(`${bucket}: ${files.length} files, ${todo.length} to re-cache (${(bytes / 1e6).toFixed(1)} MB)`);
  total.files += todo.length; total.bytes += bytes;
  if (!apply) continue;
  for (const f of todo) {
    const { data: blob, error: getError } = await admin.storage.from(bucket).download(f.path);
    if (getError) { total.failed += 1; console.warn(`  download ${f.path}: ${getError.message}`); continue; }
    const { error: putError } = await admin.storage.from(bucket).update(f.path, blob, { cacheControl: IMMUTABLE_CACHE_CONTROL, contentType: f.mimetype || blob.type || 'application/octet-stream', upsert: true });
    if (putError) { total.failed += 1; console.warn(`  upload ${f.path}: ${putError.message}`); continue; }
    total.done += 1;
  }
}
console.log(`${apply ? 'Re-cached' : 'Would re-cache'} ${apply ? total.done : total.files} files (${(total.bytes / 1e6).toFixed(1)} MB)${total.failed ? `, ${total.failed} failed` : ''}.${apply ? '' : ' Run again with --apply.'}`);
