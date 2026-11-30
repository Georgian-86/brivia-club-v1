// D-280: every member upload is cached for a year (its path is never reused), so viewers stop downloading the same
// photo again every hour. Guards against a new upload call that forgets it. Run: npm run test:unit
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { IMMUTABLE_CACHE_CONTROL, immutableUpload } from '../../site/scripts/storage-cache.js';

test('immutableUpload keeps the caller options and adds a one-year cache', () => {
  assert.equal(IMMUTABLE_CACHE_CONTROL, '31536000');
  assert.deepEqual(immutableUpload('image/jpeg', { upsert: false }), { upsert: false, contentType: 'image/jpeg', cacheControl: '31536000' });
  assert.deepEqual(immutableUpload('application/pdf'), { contentType: 'application/pdf', cacheControl: '31536000' });
});

test('every client upload sets a cache lifetime (only the overwritten resume keeps the default)', () => {
  const dir = new URL('../../site/scripts/', import.meta.url);
  const calls = [];
  for (const name of readdirSync(dir).filter((f) => f.endsWith('.js'))) {
    readFileSync(new URL(name, dir), 'utf8').split('\n').forEach((line, i) => {
      if (/\.upload\(/.test(line)) calls.push({ where: `${name}:${i + 1}`, line });
    });
  }
  assert.ok(calls.length >= 9, `expected the known upload calls, found ${calls.length}`);
  const missing = calls.filter(({ where, line }) => !where.startsWith('resume-file.js:') && !/immutableUpload\(/.test(line));
  assert.deepEqual(missing.map((c) => c.where), []);
});

test('every upload path is new each time (a UUID or a timestamp), so a year-long cache is safe', () => {
  const src = readFileSync(new URL('../../site/scripts/supabase.js', import.meta.url), 'utf8');
  const paths = [...src.matchAll(/const path = `([^`]+)`;/g)].map((m) => m[1]);
  assert.ok(paths.length >= 7);
  for (const p of paths) assert.match(p, /crypto\.randomUUID\(\)|Date\.now\(\)/, p);
});
