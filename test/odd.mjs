// node test/odd.mjs OUTDIR : the players who only press Enter, who never speak, and who drag about.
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
const b = await chromium.launch();
for (const [name, how] of [['enter', 'keys'], ['quiet', 'hush'], ['drag', 'drag']]) {
  const page = await b.newPage({ viewport: { width: 390, height: 760 }, reducedMotion: how === 'keys' ? 'reduce' : 'no-preference' });
  page.on('pageerror', e => console.log(name, 'ERROR', e.message));
  page.on('console', m => m.type() === 'error' && console.log(name, 'console', m.text()));
  await page.goto(url); await page.waitForTimeout(300);
  const label = () => page.locator('#give').textContent();
  let steps = 0, tall = 0, twice = 0, last = '';
  if (how === 'keys') await page.locator('#shout').focus();
  while (await label() !== 'Go again' && steps++ < 120) {
    const picking = await label() === 'Say it back';
    if (how === 'keys') await page.keyboard.press('Enter');
    else if (!picking) await page.locator('#give').click();
    else if (how === 'hush') await page.locator('#hush').click();
    else {
      const l = page.locator('#shout i[data-n]'), n = await l.count();
      const p = await l.nth(0).boundingBox(), q = await l.nth(Math.floor(n * ((steps * 0.37) % 1))).boundingBox();
      await page.mouse.move(p.x + 3, p.y + 9); await page.mouse.down();
      await page.mouse.move(q.x + 3, q.y + 9, { steps: 6 }); await page.mouse.up();
      await page.locator('#give').click();
    }
    await page.waitForTimeout(30);
    if (picking) { const r = await page.locator('#reply').innerText(); if (r === last) twice++; last = r; }
    tall = Math.max(tall, await page.evaluate(() => document.documentElement.scrollHeight));
  }
  await page.waitForTimeout(900);
  console.log(name, 'steps', steps, 'tallest', tall, 'same reply twice', twice, '|', await page.locator('#see').textContent(), '| role', await page.locator('#shout').getAttribute('role'));
  await page.screenshot({ path: `${out}/odd-${name}.png`, fullPage: true });
  if (how === 'keys') await page.keyboard.press('Enter'); else await page.locator('#give').click();
  await page.waitForTimeout(200);
  console.log('  again:', await page.locator('#shout').innerText(), await label(), '| focus', await page.evaluate(() => document.activeElement.id));
  await page.close();
}
await b.close(); srv.close();
