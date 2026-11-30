const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');
const { galaxyBackground } = require('./galaxy-background.cjs');

const c = themes.light;
const width = 900;
const spacePalette = `
:root{--nebula:#e9e0fb;--planet-light:#f7f8ff;--planet-mid:#b7b5ef;--planet-dark:#6269bb;--violet:#8250df;--starlight:#5178c2;--zodiac:#795126}
@media(prefers-color-scheme:dark){
  :root{--nebula:#332656;--planet-light:#b9d6ff;--planet-mid:#7169cb;--planet-dark:#181940;--violet:#a371f7;--starlight:#9ccaff;--zodiac:#f0d0a1}
}
`;
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const write = (name, height, seed, body) => {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
<style>${motion}${spacePalette}</style>
<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="15" fill="${c.paper}" stroke="${c.line}"/>
${galaxyBackground({ width, height, seed })}
${body}
</svg>`;
  fs.writeFileSync(path.join(__dirname, '../assets', name), adaptiveSvg(art) + '\n');
};
const trace = (d, color, delay = '0s') => `<path class="trace" d="${d}" pathLength="1" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" style="--delay:${delay}"/>`;
const line = (d, color, width = 1.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const point = (x, y, r, color, fill = c.paper) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="1.5"/>`;

const brandMark = fs.readFileSync(path.join(__dirname, '../assets/logos/tamir-mark.png')).toString('base64');
const stars = [
  [514,68,1], [530,168,1], [553,42,1], [563,221,1], [573,105,1.7],
  [583,58,1], [598,207,1.2], [620,33,1], [631,188,1], [666,29,1.2],
  [698,222,1], [751,216,1], [762,28,1], [788,214,1.5], [800,108,1],
  [811,46,1.4], [829,156,1], [836,205,1], [853,63,1], [855,112,1.5],
  [869,178,1], [871,34,1],
];
const star = (x, y, radius) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="var(--starlight)" opacity=".54"/>`;
const flare = (x, y, size, delay) => `<g class="pulse" style="--delay:${delay}"><path d="M${x - size} ${y}h${size * 2}M${x} ${y - size}v${size * 2}" stroke="var(--starlight)" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="1.7" fill="var(--starlight)"/></g>`;
// Draw the symbols as paths so the same marks render without emoji fonts.
const zodiac = [
  ['Aries', 'M0 7V0C0-11-10-9-8-3M0 0C0-11 10-9 8-3'],
  ['Taurus', 'M5 2A5 5 0 1 1-5 2A5 5 0 1 1 5 2ZM-8-8C-7-3-3-3 0-3S7-3 8-8'],
  ['Gemini', 'M-7-7Q0-4 7-7M-7 7Q0 4 7 7M-3-5.5V5.5M3-5.5V5.5'],
  ['Cancer', 'M-8-2C-6-7 3-8 8-4M8 2C6 7-3 8-8 4M-3-2a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0M8 2a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0'],
  ['Leo', 'M-2 1a3.5 3.5 0 1 0-7 0a3.5 3.5 0 1 0 7 0c-3-4-3-9 2-9c8 0 1 9 3 13c1 2 4 3 6 0'],
  ['Virgo', 'M-9-6q3 0 3 4v7m0-7q0-4 3-4t3 4v7m0-7q0-4 3-4c5 0 1 13 6 13m-9 1c7-2 12-9 8-10c-3-1-5 3-4 5'],
  ['Libra', 'M-9 6H9M-9 1h5a4.5 4.5 0 1 1 8 0h5'],
  ['Scorpio', 'M-9-6q3 0 3 4v7m0-7q0-4 3-4t3 4v7m0-7q0-4 3-4t3 4v6q0 4 4 3m-4-2l4 2-3 3'],
  ['Sagittarius', 'M-7 7L8-8H1m7 0v7M-6-2l8 8'],
  ['Capricorn', 'M-9-6q4 0 5 9q1-2 2-6q1-5 4-4q3 1 1 9q-2 7 2 6q5-1 4-5q-1-3-5-2l-5 2'],
  ['Aquarius', 'M-9-3l4-4 3 3 4-3 3 3 4-3M-9 4l4-4 3 3 4-3 3 3 4-3'],
  ['Pisces', 'M-7-8q9 8 0 16M7-8q-9 8 0 16M-10 0H10'],
];
const zodiacInk = 'var(--zodiac)';
const wheelCenter = { x: 691, y: 125 };
const position = (radius, angle) => [
  (wheelCenter.x + radius * Math.cos(angle)).toFixed(2),
  (wheelCenter.y + radius * Math.sin(angle)).toFixed(2),
];
const wheelTicks = Array.from({ length: 48 }, (_, index) => {
  const angle = (index / 48 - .25) * 2 * Math.PI;
  return `M${position(115, angle).join(' ')}L${position(index % 4 === 0 ? 108 : 112, angle).join(' ')}`;
}).join('');
const wheelSymbols = zodiac.map(([sign, icon], index) => {
  const [x, y] = position(96, (index / 12 - .25) * 2 * Math.PI);
  return `<g transform="translate(${x} ${y})"><title>${sign}</title>${line(icon, zodiacInk, 1.65)}</g>`;
}).join('\n  ');
const wheelHighlight = 'M691 10a115 115 0 1 1 0 230a115 115 0 1 1 0-230';
const frontRing = 'M553 125A138 39 0 0 0 829 125';

write('tamir-zodiac-header.svg', 258, 41, `
<defs>
  <radialGradient id="nebula" cx=".6" cy=".5" r=".6">
    <stop stop-color="var(--nebula)"/>
    <stop offset=".64" stop-color="${c.accentSurface}" stop-opacity=".7"/>
    <stop offset="1" stop-color="${c.paper}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="planet" cx=".32" cy=".27" r=".79">
    <stop stop-color="var(--planet-light)"/>
    <stop offset=".5" stop-color="var(--planet-mid)"/>
    <stop offset="1" stop-color="var(--planet-dark)"/>
  </radialGradient>
  <linearGradient id="ring"><stop stop-color="${c.accent}"/><stop offset=".55" stop-color="var(--starlight)"/><stop offset="1" stop-color="var(--violet)"/></linearGradient>
  <clipPath id="planet-disc"><circle cx="691" cy="125" r="71"/></clipPath>
  <clipPath id="header"><rect x="1" y="1" width="898" height="256" rx="14"/></clipPath>
  <mask id="brand" x="326" y="93" width="76" height="76" maskUnits="userSpaceOnUse" style="mask-type:alpha">
    <image href="data:image/png;base64,${brandMark}" x="326" y="93" width="76" height="76"/>
  </mask>
</defs>
<g clip-path="url(#header)">
  <rect x="457" y="-8" width="472" height="267" fill="url(#nebula)" opacity=".5"/>
  ${stars.map(([x, y, radius]) => star(x, y, radius)).join('\n  ')}
  ${flare(555, 92, 5, '-.7s')}${flare(827, 47, 4, '-1.9s')}${flare(851, 187, 6, '-1s')}
  <circle cx="691" cy="125" r="115" fill="none" stroke="${zodiacInk}" stroke-opacity=".48"/>
  <circle cx="691" cy="125" r="80" fill="none" stroke="${zodiacInk}" stroke-opacity=".35"/>
  <path d="${wheelTicks}" fill="none" stroke="${zodiacInk}" stroke-opacity=".62"/>
  ${trace(wheelHighlight, zodiacInk, '-1.8s')}
  ${wheelSymbols}
  <g transform="translate(691 125) scale(.52) translate(-691 -125)">
  <g transform="rotate(-20 691 125)">
    <ellipse cx="691" cy="125" rx="138" ry="39" fill="none" stroke="url(#ring)" stroke-width="4" opacity=".63"/>
    <ellipse cx="691" cy="125" rx="151" ry="46" fill="none" stroke="var(--starlight)" opacity=".44"/>
  </g>
  <circle cx="691" cy="125" r="71" fill="url(#planet)" stroke="var(--starlight)" stroke-width="1.25"/>
  <g clip-path="url(#planet-disc)" transform="rotate(-20 691 125)" fill="none" stroke="var(--planet-light)">
    <path d="M613 94Q683 123 769 91" stroke-width="9" opacity=".22"/>
    <path d="M610 119Q669 142 770 113" stroke-width="3" opacity=".30"/>
    <path d="M612 143Q686 174 772 138" stroke-width="13" opacity=".18"/>
    <path d="M616 165Q682 195 763 167" stroke-width="4" opacity=".24"/>
  </g>
  <g transform="rotate(-20 691 125)">
    <path d="${frontRing}" fill="none" stroke="var(--paper)" stroke-width="8" opacity=".7"/>
    <path d="${frontRing}" fill="none" stroke="url(#ring)" stroke-width="4"/>
    ${line('M540 125A151 46 0 0 0 842 125', 'var(--starlight)', .85)}
    ${trace(frontRing, 'var(--planet-light)', '-2.5s')}
  </g>
  </g>
  <circle class="pulse" cx="823" cy="155" r="7" fill="url(#planet)" stroke="var(--starlight)" style="--delay:-1.2s"/>
</g>
<path d="M45 61H72" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
<text class="mono" x="83" y="67" font-size="18" font-weight="650" letter-spacing="2" fill="${c.accent}">@tamir39</text>
<text x="39" y="163" font-size="102" font-weight="760" letter-spacing="-6" fill="${c.ink}">Tamir<tspan fill="${c.accent}">.</tspan></text>
<rect x="329" y="97" width="70" height="70" rx="19" fill="${c.surface}" stroke="${c.line}"/>
<rect x="326" y="93" width="76" height="76" fill="${c.accent}" mask="url(#brand)"/>
<text x="46" y="203" font-size="24" font-weight="650" fill="${c.muted}">Frontend development &amp; UI/UX</text>`);

const steps = [
  { x: 151, text: 'Design', icon: 'M-8-8H8V8H-8ZM-8-2H8M-2-2V8', color: c.accent },
  { x: 450, text: 'Build', icon: 'm-5-6-6 6 6 6m10-12 6 6-6 6m-4-16-3 20', color: c.accent },
  { x: 749, text: 'Refine', icon: 'm-9 0 6 6 11-12', color: c.green },
];
const processRail = 'M41 52C103 63 105 43 151 43S255 22 300 22 404 43 450 43 555 64 600 64 703 43 749 43 821 30 859 34';
const processSigns = [
  { x: 300, y: 22, sign: zodiac[6] },
  { x: 600, y: 64, sign: zodiac[8] },
  { x: 842, y: 31, sign: zodiac[10] },
];
write('tamir-zodiac-process.svg', 130, 17, `
  <path d="${processRail}" fill="none" stroke="var(--violet)" stroke-opacity=".46" stroke-width="1.5" stroke-dasharray="2 5"/>
  ${trace(processRail,c.accent)}
  ${processSigns.map(({ x, y, sign: [name, glyph] }, index) => `<g transform="translate(${x} ${y})">
    <title>${name}</title>
    <circle r="14.5" fill="${c.paper}" stroke="${zodiacInk}" stroke-opacity=".5"/>
    <g class="pulse" style="--delay:-${index}s">${line(glyph, zodiacInk, 1.6)}</g>
  </g>`).join('\n  ')}
  ${star(56, 24, 1)}${star(250, 58, 1.1)}${star(526, 17, 1)}${star(670, 23, 1.1)}${star(842, 61, 1)}
  ${steps.map(({x,text,icon,color}) => `<g transform="translate(${x} 43)">
    ${point(0,0,20,color,c.surface)}
    ${line(icon,color,2)}
    <text y="58" font-size="28" font-weight="650" fill="${c.ink}" text-anchor="middle">${escape(text)}</text>
  </g>`).join('\n  ')}`);
