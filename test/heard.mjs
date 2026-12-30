// node test/heard.mjs [URL] : plays by keyboard and prints what a screen reader is given at each focus.
import { homedir } from 'node:os';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const { chromium } = await import(homedir() + '/tools/shot/node_modules/playwright/index.mjs');
const docs = new URL('../docs/', import.meta.url), type = { html: 'text/html', css: 'text/css', mjs: 'text/javascript', woff2: 'font/woff2' };
const srv = createServer(async (q, r) => {
  const p = q.url === '/' ? 'index.html' : q.url.slice(1);
  try { const b = await readFile(new URL(p, docs)); r.writeHead(200, { 'content-type': type[p.split('.').pop()] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const b = await chromium.launch(), page = await b.newPage(), cdp = await page.context().newCDPSession(page);
page.on('pageerror', e => console.log('ERROR', e.message));
await page.goto(process.argv[2] || 'http://127.0.0.1:' + srv.address().port + '/'); await page.waitForTimeout(500);
const focused = async () => {
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  const n = nodes.filter(n => n.properties?.some(p => p.name === 'focused' && p.value.value) && n.role.value !== 'RootWebArea')[0];
  return n ? `${n.role.value}: ${n.name?.value} | ${n.description?.value || 'NO DESCRIPTION'}` : 'nothing focused';
};
await page.locator('#shout').focus();
for (const w of ['HELLO', 'HERE', 'KNOW', 'LEFT', 'BACK', 'RIGHT', 'RAM', 'ICE', 'STOP', 'ME', 'ECHO', 'OWN', 'YEAR']) {
  console.log(await focused());
  const len = await page.locator('#shout i[data-n]').count();
  await page.keyboard.press('Home');
  for (let i = 0; i < len - w.length; i++) await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter'); await page.waitForTimeout(300);
  await page.keyboard.press('Enter'); await page.waitForTimeout(300);
}
console.log('end:', await page.locator('#see').textContent(), '| live:', await page.locator('#see').getAttribute('aria-live'));
await b.close(); srv.close();
