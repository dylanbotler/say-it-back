// node test/hill.mjs : every answer is a real tail, and every way of answering gets her down.
import { hill, letters, start, answer, home } from '../docs/hill.mjs';
let bad = 0;
for (const [k, n] of Object.entries(hill)) for (const t of Object.keys(n.hear))
  if (!letters(n.shout).endsWith(t)) { bad++; console.log('not a tail:', k, t); }
const key = s => [s.at, s.tries, s.been.includes('bog'), s.boot, s.hat, s.dry].join();
const seen = new Map(), q = [start()], ends = new Set();
while (q.length) {
  const s = q.pop();
  if (seen.has(key(s))) continue;
  seen.set(key(s), 1);
  if (s.at === 'end') { ends.add(home(s)); continue; }
  if (!hill[s.at]) { bad++; console.log('nowhere:', s.at); continue; }
  const all = letters(hill[s.at].shout);
  for (let i = 0; i <= all.length; i++) {
    const c = structuredClone(s), r = answer(c, all.slice(i));
    if (!r.say || /undefined/.test(r.say)) { bad++; console.log('no words:', s.at, all.slice(i)); }
    q.push(c);
  }
}
// Anything at random must finish.
let most = 0;
for (let k = 0; k < 20000; k++) {
  const s = start(); let n = 0;
  while (s.at !== 'end' && n < 200) { const a = letters(hill[s.at].shout); answer(s, a.slice(Math.floor(Math.random() * (a.length + 1)))); n++; }
  if (s.at !== 'end') { bad++; console.log('stuck', s.at); break; }
  most = Math.max(most, n);
}
console.log(seen.size, 'states,', ends.size, 'ways home, longest random walk', most, bad ? 'BAD ' + bad : 'all fine');
for (const e of ends) console.log(' ', e);
