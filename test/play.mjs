// node test/play.mjs OUTDIR : plays the page in a browser at two sizes, taking pictures as it goes.
import { homedir } from 'node:os';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(homedir() + '/tools/shot/node_modules/playwright/index.mjs');
const out = process.argv[2] || '/tmp/say-it-back', docs = new URL('../docs/', import.meta.url);
const type = { html: 'text/html', css: 'text/css', mjs: 'text/javascript', woff2: 'font/woff2' };
const srv = createServer(async (q, r) => {
  const p = q.url === '/' ? 'index.html' : q.url.slice(1);
  try { const b = await readFile(new URL(p, docs)); r.writeHead(200, { 'content-type': type[p.split('.').pop()] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const url = 'http://127.0.0.1:' + srv.address().port + '/';
const good = ['HELLO', 'HERE', 'KNOW', 'LEFT', 'BACK', 'RIGHT', 'RAM', 'ICE', 'STOP', 'ME', 'ECHO', 'OWN', 'YEAR'];
const b = await chromium.launch();
for (const [name, width, height] of [['wide', 1280, 690], ['phone', 390, 760]]) {
  const page = await b.newPage({ viewport: { width, height } });
  page.on('pageerror', e => console.log(name, 'ERROR', e.message));
  page.on('console', m => m.type() === 'error' && console.log(name, 'console', m.text()));
  await page.goto(url); await page.waitForTimeout(400);
  for (const [n, w] of good.entries()) {
    const len = await page.locator('#shout i[data-n]').count();
    await page.locator(`#shout i[data-n="${len - w.length}"]`).click();
    const got = await page.locator('#shout').getAttribute('aria-valuetext');
    if (got.replace(/[^A-Z]/g, '') !== w) console.log(name, 'wanted', w, 'got', got);
    await page.locator('#give').click(); await page.waitForTimeout(750);
    const m = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, y: Math.round(document.getElementById('give').getBoundingClientRect().bottom), b: document.getElementById('give').textContent }));
    console.log(name, n, w, m.b, 'page', m.w + 'x' + m.h, 'button bottom', m.y);
    await page.screenshot({ path: `${out}/${name}-${String(n).padStart(2, '0')}.png` });
    await page.locator('#give').click();
  }
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${name}-13.png` });
  await page.close();
}
await b.close(); srv.close();
