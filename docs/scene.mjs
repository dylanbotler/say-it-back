// The view from the crag, one picture per place. 1000 x 420, with the things that matter between 170 and 830.
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

// how dark it is getting
const dusk = { hello: 0, there: .05, edge: .14, fork: .24, bog: .32, fork2: .36, ram: .46, ice: .58, road: .72, name: .8, who: .84, down: .88, year: .92, end: 1 };

function nell(x, y, s, { face = 1, sunk = 0 } = {}) {
  const boots = `<path d="M-13 0h15v-13h-9v7q-6 0-6 6z" fill="#2a2233"/>` +
    (s.boot ? `<path d="M7 0h15v-6q-6 0-6-7h-9z" fill="#2a2233"/>` : `<path d="M7 0h12v-5q-5 0-5-8h-7z" fill="#f2e6d0"/><path d="M8-9h6" stroke="#c8452f" stroke-width="2.5"/>`);
  const hat = s.hat
    ? `<path d="M-13-92q0-19 14-19t14 19z" fill="#f0c04a"/><path d="M-15-92h32" stroke="#c98f22" stroke-width="6" stroke-linecap="round"/><circle cx="1" cy="-114" r="6" fill="#fff3d0"/>`
    : `<path d="M-13-84q-3-20 14-21t15 14q-9-1-14-6-5 8-10 6z" fill="#6b4a36"/>`;
  const wet = s.dry ? '' : `<path d="M-13-13h11v-11h-11z" fill="#4f7f96"/>`;
  const id = 'c' + Math.round(x);
  return `<defs><clipPath id="${id}"><rect x="-80" y="-140" width="160" height="${140 - sunk}"/></clipPath></defs>
  <g transform="translate(${x} ${y + sunk}) scale(${face} 1)" clip-path="url(#${id})" class="nell">
  <path d="M-12-8v-26h10v26zM6-8v-26h10v26z" fill="#3c3550"/>${wet}${boots}
  <path d="M-26-66q-6 4-6 14v14q0 5 6 5h10v-36z" fill="#3f6b52"/>
  <path d="M-19-28q-2-42 10-49h18q14 8 13 49z" fill="#e2602c"/>
  <path d="M2-76v48" stroke="#b34419" stroke-width="2.5"/>
  <circle cx="2" cy="-86" r="12.5" fill="#f3c9a5"/><circle cx="7" cy="-86" r="1.7" fill="#2a2233"/>
  <path d="M-10-76h22" stroke="#7fb2c4" stroke-width="7" stroke-linecap="round"/>
  <path d="M10-64l17 17" stroke="#c94f20" stroke-width="9" stroke-linecap="round"/><circle cx="28" cy="-46" r="4.5" fill="#f3c9a5"/>
  <path d="M29-58l6 58" stroke="#6b4a36" stroke-width="3.5" stroke-linecap="round"/>${hat}</g>`;
}
const sheep = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0v-12M-6 0v-12M10 0v-12M17 0v-12" stroke="#2a2233" stroke-width="4"/><path d="M-22-18q-6-14 8-16 6-10 16-4 14-4 16 8 10 6 0 16-8 8-20 4-16 4-20-8z" fill="#f4efe4"/><path d="M20-34q12-4 14 4 0 8-8 9-8-2-6-13z" fill="#2a2233"/></g>`;
const ram = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-22 0v-22M-10 0v-22M14 0v-22M26 0v-22" stroke="#2a2233" stroke-width="7"/><path d="M-34-28q-8-22 12-26 10-14 26-6 22-6 28 12 12 12-2 24-14 10-32 6-26 4-32-10z" fill="#e9e0cf"/><path d="M-32-58q-20-6-26 8-4 14 2 20 12 2 18-6 10-8 6-22z" fill="#3a2e3a"/><circle cx="-47" cy="-46" r="2.4" fill="#ffd66b"/><path d="M-30-58q16-10 20 6 0 14-14 13-9-3-6-11 4-5 8-1" fill="none" stroke="#b08a4e" stroke-width="7" stroke-linecap="round"/></g>`;
const reeds = (x, y, n = 6, c = '#5b5a45') => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 9} ${y}q${(i % 3) * 3 - 3}-22 ${(i % 2) * 8 - 3}-${34 + (i * 13) % 20}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
const gate = (x, y) => `<g stroke="#8a6a48" stroke-width="6" stroke-linecap="round"><path d="M${x} ${y}v-66M${x + 96} ${y}v-66"/><path d="M${x} ${y - 14}h96M${x} ${y - 32}h96M${x} ${y - 50}h96M${x} ${y - 14}l96-36" stroke-width="4.5"/></g>`;
const wall = (y, c, d) => `<path d="M-10 ${y}V${y - 30}q250-10 500-4t520-2V${y}z" fill="${c}"/>` + Array.from({ length: 34 }, (_, i) => `<path d="M${i * 31} ${y - 8 - (i % 2) * 11}h20" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`).join('');
const gritter = (x, y, beam) => `${beam ? `<path d="M${x} ${y - 34}L${x - 330} ${y - 78}v96L${x} ${y - 18}z" fill="#ffe9a8" opacity=".38"/>` : ''}<g transform="translate(${x} ${y})"><path d="M66-104h132l-14 74H66z" fill="#d9a62a"/><path d="M80-104q50-26 104 0z" fill="#e8e6e0"/><path d="M0-22v-34q0-6 5-14l12-24q3-6 10-6h38v78z" fill="#f2bd35"/><path d="M12-56l14-32h24v32z" fill="${beam ? '#40506b' : '#ffe2a0'}"/><path d="M0-22h190v10H0z" fill="#2a2233"/><circle cx="34" cy="-10" r="17" fill="#1d1826"/><circle cx="34" cy="-10" r="6" fill="#8b8794"/><circle cx="150" cy="-10" r="17" fill="#1d1826"/><circle cx="150" cy="-10" r="6" fill="#8b8794"/><circle cx="4" cy="-32" r="6" fill="#fff6d2"/><rect x="36" y="-110" width="16" height="10" rx="4" fill="#ff8a1f"/><circle class="lamp" cx="44" cy="-106" r="30" fill="#ff9c33" opacity=".35"/></g>`;

const places = {
  top: (s, g) => `<path d="M-10 430V350Q260 236 470 262T1010 372V430z" fill="${g.near}"/><path d="M300 285q8-14 16 0M560 281q8-14 16 0M700 306q8-14 16 0" stroke="${g.line}" stroke-width="3" fill="none"/>${sheep(268, 300)}${nell(470, 268, s)}`,
  edge: (s, g) => `<path d="M520 430q70-60 200-40t290-20v60z" fill="${g.mid}"/><path d="M596 392l9-26 9 26zM640 386l8-22 8 22zM700 388l8-22 8 22z" fill="${g.line}"/><path d="M-10 430V262Q220 226 512 240l12 8-14 34 10 40-18 42 12 66z" fill="${g.near}"/><path d="M500 258l-12 40 10 38-14 50" stroke="${g.line}" stroke-width="4" fill="none"/>${nell(476, 242, s)}`,
  fork: (s, g) => `<path d="M-10 430V290Q300 250 500 262T1010 290V430z" fill="${g.near}"/><path d="M470 430q10-70 26-100Q400 300 250 312L232 334q150-10 214 22-20 30-30 74zM470 430q0-60 26-100 110-26 230-16l10 18q-130-6-190 32-14 26-14 66z" fill="${g.path}"/><ellipse cx="252" cy="318" rx="96" ry="19" fill="#3b3a3a"/><ellipse cx="236" cy="314" rx="44" ry="6" fill="#6b7164"/>${reeds(168, 322)}${reeds(296, 326, 5)}${gate(690, 326)}${nell(494, 372, s, { face: s.at === 'fork2' ? -1 : 1 })}`,
  bog: (s, g) => `<path d="M-10 430V280Q300 250 520 268T1010 280V430z" fill="${g.near}"/><ellipse cx="470" cy="350" rx="290" ry="52" fill="#3b3a3a"/><ellipse cx="400" cy="334" rx="120" ry="9" fill="#6b7164"/>${reeds(214, 352, 8)}${reeds(676, 346, 7)}${nell(474, 340, s, { sunk: 38 })}<ellipse cx="474" cy="342" rx="42" ry="8" fill="none" stroke="#8b917f" stroke-width="3"/><circle cx="560" cy="362" r="6" fill="#6b7164"/><circle cx="580" cy="356" r="4" fill="#6b7164"/>`,
  ram: (s, g) => `<path d="M-10 430V262Q400 240 1010 262V430z" fill="${g.near}"/>${wall(290, g.stone, g.line)}<path d="M230 400q8-14 16 0M520 392q8-14 16 0M760 404q8-14 16 0" stroke="${g.line}" stroke-width="3" fill="none"/>${nell(330, 372, s)}${ram(668, 378)}`,
  ice: (s, g) => `<path d="M-10 430V270Q300 246 1010 270V430z" fill="${g.near}"/><path d="M372 356q60-60 270-54t250 58q-30 56-280 52t-240-56z" fill="#c9dfe8"/><path d="M430 352q80-34 200-34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M560 372l40-14 22 16 44-20 20 12M600 358l-8-20M666 354l22-22" stroke="#7fa3b5" stroke-width="3" fill="none"/>${reeds(640, 312, 8)}${reeds(392, 394, 5)}${nell(350, 362, s)}`,
  road: (s, g) => `<path d="M-10 430V280Q300 262 1010 280V430z" fill="${g.near}"/><path d="M-10 344H1010v62H-10z" fill="#3a3947"/><path d="M0 375h1000" stroke="#d8d4c4" stroke-width="4" stroke-dasharray="46 34"/>${gritter(624, 392, true)}${nell(330, 340, s)}`,
  cab: (s, g) => `<path d="M-10 430V280Q300 262 1010 280V430z" fill="${g.near}"/><path d="M-10 344H1010v62H-10z" fill="#3a3947"/><path d="M0 375h1000" stroke="#d8d4c4" stroke-width="4" stroke-dasharray="46 34"/>${gritter(486, 388, false)}${nell(430, 384, s)}`,
  end: (s, g) => `<path d="M-10 430V290Q300 262 1010 290V430z" fill="${g.near}"/><path d="M-10 344H1010v62H-10z" fill="#2c2b3a"/><path d="M0 375h1000" stroke="#8d8a93" stroke-width="4" stroke-dasharray="46 34"/><circle cx="196" cy="354" r="5" fill="#ff5a3c"/><circle cx="214" cy="354" r="5" fill="#ff5a3c"/><circle class="lamp" cx="205" cy="338" r="16" fill="#ff9c33" opacity=".5"/><path d="M560 262h40v-22l-20-14-20 14z" fill="${g.line}"/><rect x="574" y="244" width="11" height="11" fill="#ffd66b"/>${[[120, 60], [260, 34], [390, 84], [520, 40], [650, 76], [760, 30], [330, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('')}`,
};
const where = { hello: 'top', there: 'top', edge: 'edge', fork: 'fork', fork2: 'fork', bog: 'bog', ram: 'ram', ice: 'ice', road: 'road', name: 'cab', who: 'cab', down: 'cab', year: 'cab', end: 'end' };

export function scene(s) {
  const t = dusk[s.at];
  const g = {
    sky: mix('#c9cdd6', '#1b2140', t), low: mix('#efe3dc', '#4a4468', t), far: mix('#aab3c0', '#2f3558', t), mid: mix('#8f9cab', '#2b3050', t),
    near: mix('#76876f', '#27343f', t), line: mix('#53624f', '#1a2430', t), path: mix('#b9ab8d', '#5a5661', t), stone: mix('#a3a49f', '#4a4d60', t), fog: mix('#f3f1ee', '#8d90ad', t), you: mix('#4b4a5c', '#11142a', t),
  };
  const fog = s.at === 'end' ? .12 : .5;
  return `<svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g.sky}"/><stop offset="1" stop-color="${g.low}"/></linearGradient>
  <filter id="soft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="16"/></filter></defs>
  <rect x="-10" y="-10" width="1020" height="440" fill="url(#sky)"/>
  <path d="M-10 430V210Q130 120 280 190T560 150T800 200T1010 160V430z" fill="${g.far}"/>
  <path d="M-10 430V270Q200 190 420 236T1010 220V430z" fill="${g.mid}" opacity=".7"/>
  ${places[where[s.at]](s, g)}
  <g filter="url(#soft)" fill="${g.fog}" opacity="${fog}"><g class="drift"><ellipse cx="200" cy="214" rx="260" ry="24"/><ellipse cx="640" cy="196" rx="280" ry="22"/></g><g class="drift back"><ellipse cx="420" cy="410" rx="300" ry="16"/><ellipse cx="60" cy="330" rx="150" ry="20"/></g></g>
  <path d="M1010-10H872l-16 46 22 30-34 44 18 40-30 52 26 40-22 58 24 50-14 80h164z" fill="${g.you}"/><path d="M892 40l-10 60 22 40-20 70 18 60-14 90" stroke="${mix(g.you, '#ffffff', .13)}" stroke-width="4" fill="none"/>
  </svg>`;
}
// The page is painted the colour of the crag, because that's who you are.
export const rock = s => mix('#4b4a5c', '#11142a', dusk[s.at]);
