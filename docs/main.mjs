import { hill, letters, start, answer, home } from './hill.mjs';
import { scene, rock } from './scene.mjs';
const $ = id => document.getElementById(id);
const curl = t => t.replace(/(^|[\s(])"/g, '$1\u201c').replace(/"/g, '\u201d').replace(/(^|\s)'(?=\w)/g, (m, a) => a + '\u2019').replace(/'/g, '\u2019').replace(/ ?\.\.\. ?/g, '\u2026 ');
const isLetter = c => /[A-Z]/.test(c);

let s, from, phase; // phase: pick, on, end
const all = () => letters(hill[s.at].shout);

// The end of a shout as she shouted it, commas and all, starting at letter n.
function tailText(shout, n) {
  let k = -1;
  for (let i = 0; i < shout.length; i++) if (isLetter(shout[i]) && ++k === n) return curl(shout.slice(i).replace(/^([A-Z]) (?=[A-Z])/, i && isLetter(shout[i - 1]) ? '$1' : '$1 '));
  return '';
}
function el(tag, text, cls) { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; }
function draw(view = s) { $('scene').innerHTML = scene(view); document.body.style.setProperty('--you', rock(view)); }

function showShout() {
  let k = 0;
  $('shout').replaceChildren(...hill[s.at].shout.split(' ').flatMap(w => {
    const b = el('b', '');
    for (const c of curl(w)) { const i = el('i', c); if (isLetter(c)) i.dataset.n = k++; b.append(i); }
    return [b, ' '];
  }));
}
function pick(n) {
  from = Math.max(0, Math.min(all().length - 1, n));
  let on = false;
  for (const i of $('shout').querySelectorAll('i')) {
    const here = i.dataset.n === String(from);
    on ||= here;
    i.classList.toggle('on', on); i.classList.toggle('from', here);
  }
  const t = tailText(hill[s.at].shout, from), sh = $('shout');
  sh.setAttribute('aria-valuemax', all().length - 1);
  sh.setAttribute('aria-valuenow', from);
  sh.setAttribute('aria-valuetext', t);
  $('give').textContent = 'Say it back';
}
function ask() {
  phase = 'pick';
  draw();
  $('see').textContent = curl(hill[s.at].see);
  showShout();
  $('shout').setAttribute('role', 'slider');
  $('shout').setAttribute('aria-describedby', 'see'); // focus lands here, so what's ahead of her gets read out too
  $('shout').setAttribute('aria-label', 'She shouts: ' + hill[s.at].shout + ' Where your echo starts');
  $('shout').tabIndex = 0;
  $('how').textContent = s.said.length < 2 ? 'You\u2019re the echo. You can only say the end of it. Press the letter where the end begins.' : '';
  $('reply').replaceChildren();
  $("hush").style.visibility = "";
  pick(0);
}
function give(tail) {
  const was = s.at, shout = hill[was].shout;
  const r = answer(s, tail);
  const said = tail ? el('p', tailText(shout, letters(shout).length - tail.length), 'echo') : el('p', 'You keep quiet.', 'act');
  const bits = [said, el('p', '\u201c' + curl(r.say).replace(/\u201c/g, '\u2018').replace(/\u201d/g, '\u2019') + '\u201d')];
  if (r.act) bits.push(el('p', curl(r.act), 'act'));
  $('reply').replaceChildren(...bits);
  draw({ ...s, at: was });
  if (!r.moved) return;
  phase = 'on';
  $('shout').removeAttribute('role'); $('shout').tabIndex = -1;
  $('shout').removeAttribute('aria-describedby');
  $('see').setAttribute('aria-live', s.at === 'end' ? 'polite' : 'off'); // the last line has no shout to read it
  $('how').textContent = '';
  $("hush").style.visibility = "hidden";
  $('give').textContent = 'Go on';
  $('give').focus({ preventScroll: true });
}
function end() {
  phase = 'end';
  draw();
  $('see').textContent = curl(home(s));
  $('shout').textContent = 'Everything you said';
  $('how').textContent = '';
  const ul = el('ul', ''); ul.id = 'said';
  for (const [n, x] of s.said.entries()) {
    const was = s.said[n - 1];
    if (was && was.at === x.at && was.tail === x.tail) continue;
    const sh = hill[x.at].shout;
    ul.append(x.tail ? el('li', tailText(sh, letters(sh).length - x.tail.length)) : el('li', 'nothing', 'hush'));
  }
  $('reply').replaceChildren(ul, el('p', s.said.some(x => x.tail) ? 'Every word of it was hers.' : 'She did all the talking.'));
  $('give').textContent = 'Go again';
}
function press() {
  if (phase === 'pick') give(all().slice(from));
  else if (phase === 'on') { s.at === 'end' ? end() : ask(); if (phase === 'pick') $('shout').focus({ preventScroll: true }); }
  else { s = start(); ask(); }
}

// Touch or drag anywhere on the shout: the nearest letter is where you come in.
function near(e) {
  let best = null, far = 1e9;
  for (const i of $('shout').querySelectorAll('i[data-n]')) {
    const r = i.getBoundingClientRect();
    const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
    const d = dx + dy * 3;
    if (d < far) { far = d; best = i; }
  }
  if (best) pick(+best.dataset.n);
}
$('shout').addEventListener('pointerdown', e => { if (phase !== 'pick') return; $('shout').setPointerCapture(e.pointerId); near(e); });
$('shout').addEventListener('pointermove', e => { if (phase === 'pick' && e.buttons) near(e); });
$('shout').addEventListener('keydown', e => {
  if (phase !== 'pick') return;
  const to = { ArrowRight: from + 1, ArrowUp: from + 1, ArrowLeft: from - 1, ArrowDown: from - 1, Home: 0, End: 999 }[e.key];
  if (to !== undefined) { e.preventDefault(); pick(to); }
  else if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); press(); }
});
$('give').addEventListener('click', press);
$('hush').addEventListener('click', () => { if (phase === 'pick') give(''); });
s = start();
ask();
