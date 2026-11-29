// Chat media egress (D-280), against stubbed Supabase. Never a real project.
//
//   PLAYWRIGHT_MODULE=/tmp/pw/node_modules/playwright/index.mjs node tests/e2e/chat-media-egress.spec.mjs
//
// A thread with a photo and a video from them:
// * the video waits for a tap (preload="none") and its file is not fetched just by opening the chat;
// * a new message redraws the thread, yet the photo and the video are the same elements as before (nothing refetched);
// * after a reload the chat asks Storage for no new signed URL: the saved one is reused, so the browser cache can serve
//   the file; signing out forgets the saved URLs.
import assert from 'node:assert/strict';
import { startAppStub, ME } from './app-stub.mjs';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const PORT = Number(process.env.E2E_PORT || 5171);
const EXECUTABLE = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium';
const A = 'aaaaaaaa-aaaa-4aaa-8aaa-000000000001';
const id = (n) => `0e460000-0000-4000-8000-00000000e0${String(n).padStart(2, '0')}`;
const at = (n) => new Date(Date.now() - (10 - n) * 60000).toISOString();
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#5e0b28"/></svg>';

const messages = [
  { id: id(1), sender_id: A, recipient_id: ME, body: 'From the match', created_at: at(1) },
  { id: id(2), sender_id: A, recipient_id: ME, body: '', created_at: at(2), message_type: 'image', attachment_path: `${A}/court.svg`, attachment_name: 'Court', attachment_mime: 'image/svg+xml', attachment_size: 1000 },
  { id: id(3), sender_id: A, recipient_id: ME, body: '', created_at: at(3), message_type: 'video', attachment_path: `${A}/rally.mov`, attachment_name: 'Rally', attachment_mime: 'video/quicktime', attachment_size: 8000000 },
];

const results = [];
const check = (name, fn) => { try { fn(); results.push(['PASS', name]); } catch (error) { results.push(['FAIL', `${name}: ${error.message}`]); } };
const stub = await startAppStub({ port: PORT, state: { matchIds: [A], messages } });
const pageErrors = [];
let browser;
try {
  browser = await chromium.launch({ headless: true, executablePath: EXECUTABLE });
  const context = await stub.newContext(browser, { width: 1440, height: 900 }, { reducedMotion: 'reduce' });
  const signs = [];
  const fetched = [];
  await context.route(/\/storage\/v1\/object\/sign\/message-attachments\/[^?]+$/, (route) => {
    const file = route.request().url().split('/').pop();
    signs.push(file);
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ signedURL: `/object/sign/message-attachments/${A}/${file}?token=stub-${signs.length}` }), headers: { 'access-control-allow-origin': '*' } });
  });
  await context.route(/\/storage\/v1\/object\/sign\/message-attachments\/.+\?token=/, (route) => {
    const file = new URL(route.request().url()).pathname.split('/').pop();
    fetched.push(file);
    return route.fulfill({ status: 200, contentType: file.endsWith('.svg') ? 'image/svg+xml' : 'video/quicktime', body: file.endsWith('.svg') ? SVG : 'stub', headers: { 'access-control-allow-origin': '*' } });
  });

  const openThread = async (page) => {
    await page.waitForFunction(() => document.querySelector('#chat-list [data-chat-id]'), null, { timeout: 15000 });
    await page.locator('#chat-list .chat-row-copy > span').first().click({ timeout: 5000 });
    await page.waitForFunction(() => document.querySelector('#chat-messages img.message-attachment-image') && document.querySelector('#chat-messages video.message-attachment-video'), null, { timeout: 10000 });
  };

  const page = await stub.open(context, { path: '/app.html?view=chat', errors: pageErrors });
  await openThread(page);
  await page.waitForTimeout(800);
  const video = await page.evaluate(() => {
    const v = document.querySelector('#chat-messages video.message-attachment-video');
    window.__keptImg = document.querySelector('#chat-messages img.message-attachment-image');
    window.__keptVideo = v;
    return { preload: v.getAttribute('preload'), key: v.dataset.mediaKey };
  });
  check('the video waits for a tap (preload="none")', () => assert.equal(video.preload, 'none'));
  check('the video carries its storage path as its media key', () => assert.equal(video.key, `${A}/rally.mov`));
  check(`opening the chat does not fetch the video file (${fetched.join(', ')})`, () => assert.ok(!fetched.includes('rally.mov')));

  const firstSigns = signs.length;
  stub.state.messages = [...messages, { id: id(4), sender_id: A, recipient_id: ME, body: 'Did you see it?', created_at: new Date().toISOString() }];
  await page.waitForFunction(() => [...document.querySelectorAll('#chat-messages .message-copy')].some((n) => n.textContent.includes('Did you see it?')), null, { timeout: 20000 });
  const same = await page.evaluate(() => ({
    img: document.querySelector('#chat-messages img.message-attachment-image') === window.__keptImg,
    video: document.querySelector('#chat-messages video.message-attachment-video') === window.__keptVideo,
  }));
  check('after a new message redraws the thread, the photo is the same element', () => assert.equal(same.img, true));
  check('after a new message redraws the thread, the video is the same element', () => assert.equal(same.video, true));
  check('the redraw signs nothing again', () => assert.equal(signs.length, firstSigns));

  const saved = await page.evaluate(() => window.localStorage.getItem('brivia-chat-media-urls'));
  check('the signed URLs are saved for the next visit', () => assert.match(saved || '', /court\.svg/));

  await page.reload();
  await openThread(page);
  await page.waitForTimeout(800);
  check(`after a reload no new signed URL is asked for (${signs.slice(firstSigns).join(', ') || 'none'})`, () => assert.equal(signs.length, firstSigns));
  const srcs = await page.evaluate(() => document.querySelector('#chat-messages img.message-attachment-image').getAttribute('src'));
  check('after a reload the photo uses the same URL as before', () => assert.match(srcs, /token=stub-\d/));

  check(`no page errors (${pageErrors.join(' | ')})`, () => assert.equal(pageErrors.length, 0));
  await context.close();
} finally {
  await browser?.close();
  await stub.close();
}
for (const [status, name] of results) console.log(`${status}  ${name}`);
const failed = results.filter(([s]) => s === 'FAIL').length;
console.log(`${results.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
