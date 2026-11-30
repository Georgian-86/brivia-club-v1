# Storage egress (D-280)

The org went over the Free plan's **Cached Egress** quota (6.5 of 5 GB, cycle ending 24 Nov 2026). Cached Egress
is the bytes Supabase's CDN serves for Storage files: our members' photos, post images, event posters, logos and
chat media. Uncached egress (API, database) was 0.8 of 5 GB and is not the problem. If the org stays over quota,
requests can return 402 after the grace period (22 Dec 2026).

## What D-280 changed

- **Every member upload is cached for a year** (`site/scripts/storage-cache.js`, `cacheControl: '31536000'`).
  Before, no upload set `cacheControl`, so Supabase served every file with `max-age=3600`: each viewer's browser
  fetched the same photo again after an hour. A year is safe because every upload path is new (a UUID or a
  timestamp) and is never overwritten; a changed photo is a new file at a new URL.
- The overwritten resume (`<uid>/resume.pdf`, upsert) keeps the short default on purpose.
- Edge-function company logos (`company-logos/directory/...`, upsert on a fixed path): a day.
- `tests/unit/storage-cache.test.mjs` fails if a new `.upload(` call in `site/scripts/` leaves the cache out.

## Files uploaded before D-280

An object keeps the Cache-Control it was uploaded with, so old photos still say one hour. Re-cache them once
(same paths, same URLs; costs one download of each file from the *uncached* egress quota, ~0.1 GB today):

```bash
SUPABASE_URL=https://wfbddovczpfdrspmxgfo.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node scripts/storage-recache.mjs          # dry run: counts and MB
SUPABASE_URL=https://wfbddovczpfdrspmxgfo.supabase.co SUPABASE_SERVICE_ROLE_KEY=... node scripts/storage-recache.mjs --apply
```

Run it from your own machine after this client is deployed. Never commit the service-role key.

## Finding what uses the egress

Dashboard → project → Logs → Logs Explorer, source `edge_logs` (Free keeps one day of logs):

```sql
select r.path as path, count(*) as requests
from edge_logs
  cross join unnest(metadata) as m
  cross join unnest(m.request) as r
where r.path like '/storage/v1/object/%'
group by path
order by requests desc
limit 50
```

Bucket sizes (SQL editor):

```sql
select bucket_id, count(*) as files, pg_size_pretty(sum((metadata->>'size')::bigint)) as size
from storage.objects group by bucket_id order by sum((metadata->>'size')::bigint) desc;
```

## Next levers (not done)

- **Small avatars.** Lists and chat show 40-60 px avatars from the 800 px profile photo (~100 KB each). A second
  ~160 px file uploaded next to it (or Supabase Image Transformations, Pro only) would cut most avatar bytes.
- **Signed chat URLs** last an hour and are kept per page, so moving between pages fetches chat images again.
- **Pro plan** ($25/month): 250 GB cached egress included, then $0.03/GB; also enables Image Transformations.
