const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const focusMotion = `
:root{--orbit-violet:#8250df}
@media(prefers-color-scheme:dark){:root{--orbit-violet:#a371f7}}
.focus-beat{opacity:0}
@media(prefers-reduced-motion:no-preference){
  .focus-beat{animation:focus-in-turn 9s ease-in-out infinite;animation-delay:var(--beat-delay,0s)}
  @keyframes focus-in-turn{0%,33%,100%{opacity:0}11%,22%{opacity:1}}
}
`;

const box = (x, y, w, h, fill = c.paper, stroke = c.line, radius = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}"/>`;
const pathLine = (d, stroke = c.line, weight = 1.5) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${weight}" stroke-linejoin="round" stroke-linecap="round"/>`;
const indicator = (x, y, stroke = c.line) =>
  `<circle cx="${x}" cy="${y}" r="4" fill="${c.paper}" stroke="${stroke}" stroke-width="1.5"/>`;

const groups = [
  {
    title: 'Visual hierarchy',
    accent: c.accent,
    delay: '0s',
    diagram: `
      ${box(38, 61, 202, 76)}
      ${pathLine('M38 79h202')}
      <circle cx="50" cy="70" r="2" fill="${c.muted}"/>
      <circle cx="58" cy="70" r="2" fill="${c.line}"/>
      <circle cx="66" cy="70" r="2" fill="${c.line}"/>
      ${box(48, 90, 68, 36, c.accentSurface, c.line, 4)}
      ${pathLine('m58 115 11-13 14 11 8-7 15 11', c.accent)}
      ${pathLine('M131 96h75', c.ink, 4)}
      ${pathLine('M131 107h64m-64 9h46', c.line, 2.5)}
      <rect class="focus-beat" x="44" y="86" width="76" height="44" rx="6" fill="none" stroke="${c.accent}" stroke-width="2"/>
    `,
  },
  {
    title: 'Clear actions',
    accent: 'var(--orbit-violet)',
    delay: '-6s',
    diagram: `
      ${pathLine('M54 100h147', c.line, 2)}
      ${box(42, 87, 26, 26, c.paper, c.line, 6)}
      ${pathLine('M50 96h10m-10 5h8', c.muted)}
      ${box(115, 86, 34, 28, c.paper, 'var(--orbit-violet)', 6)}
      ${pathLine('M124 100h16m-5-5 5 5-5 5', 'var(--orbit-violet)')}
      ${box(197, 87, 26, 26, c.paper, c.line, 6)}
      ${pathLine('m204 100 4 4 7-8', c.muted)}
      ${indicator(89, 100)}
      ${indicator(174, 100)}
      <g class="focus-beat" fill="none" stroke="var(--orbit-violet)" stroke-width="2">
        <path d="M69 100h45m36 0h46"/>
        <rect x="110" y="81" width="44" height="38" rx="9"/>
      </g>
    `,
  },
  {
    title: 'Working logic',
    accent: c.green,
    delay: '-3s',
    diagram: `
      ${pathLine('M68 100h37q10 0 10-10V82m0 18v18q0 8 9 8h53', c.line, 2)}
      ${pathLine('M115 90q0-15 12-15h52', c.line, 2)}
      ${box(41, 87, 27, 26, c.paper, c.line, 6)}
      ${pathLine('m50 95-4 5 4 5m9-10 4 5-4 5', c.muted)}
      ${indicator(115, 100)}
      ${box(181, 62, 29, 26, c.paper, c.green, 6)}
      ${pathLine('m188 75 4 4 9-9', c.green)}
      ${box(181, 113, 29, 26, c.paper, c.line, 6)}
      ${pathLine('m188 126 4-4 5 5 5-5', c.muted)}
      <g class="focus-beat" fill="none" stroke="${c.green}" stroke-width="2">
        <path d="M69 100h36q10 0 10-10 0-15 12-15h53"/>
        <rect x="176" y="57" width="39" height="36" rx="9"/>
      </g>
    `,
  },
];

const starPoints = [[30,99,.9],[65,56,.8],[113,144,.8],[237,93,1.2],[270,54,1.3],[258,63,.75],[254,127,.9]];
const starfield = starPoints.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
const content = groups.map(({ title, accent, delay, diagram }, i) => `
  <g transform="translate(${i * 300} 0)" style="--beat-delay:${delay}">
    <ellipse cx="151" cy="100" rx="113" ry="37" transform="rotate(-13 151 100)" fill="none" stroke="${accent}" stroke-opacity=".25"/>
    <ellipse cx="151" cy="100" rx="124" ry="47" transform="rotate(-13 151 100)" fill="none" stroke="${c.line}" stroke-opacity=".7"/>
    <g fill="${accent}" opacity=".66">${starfield}<path d="M257 88h8m-4-4v8" fill="none" stroke="${accent}" stroke-width="1" stroke-linecap="round"/></g>
    <circle cx="37" cy="33" r="3" fill="${accent}"/>
    <text x="49" y="41" font-size="27" font-weight="650" fill="${c.ink}">${title}</text>
    ${diagram}
    <path class="focus-beat" d="M34 153h233" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
  </g>`).join('');

const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="168" viewBox="0 0 900 168" role="img" aria-labelledby="title description">
  <title id="title">What I pay attention to</title>
  <desc id="description">Three diagrams show visual hierarchy, clear actions, and the working logic behind an interface.</desc>
  <style>${motion}${focusMotion}</style>
  <defs>
    <linearGradient id="surface" x2="0%" y2="100%">
      <stop stop-color="${c.surface}"/>
      <stop offset="1" stop-color="${c.paper}"/>
    </linearGradient>
    <radialGradient id="about-nebula" cx=".54" cy=".74" r=".6">
      <stop stop-color="${c.accentSurface}"/>
      <stop offset=".56" stop-color="${c.accentSurface}" stop-opacity=".36"/>
      <stop offset="1" stop-color="${c.accentSurface}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="about-clip"><rect x="1" y="1" width="898" height="166" rx="14"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="899" height="167" rx="15" fill="url(#surface)" stroke="${c.line}"/>
  <rect x="1" y="1" width="898" height="166" fill="url(#about-nebula)" clip-path="url(#about-clip)"/>
  <path d="M300 22v124m300-124v124" stroke="${c.line}"/>
  ${content}
</svg>\n`;

fs.writeFileSync(path.join(__dirname, '..', 'assets', 'tamir-about-motion.svg'), adaptiveSvg(panel).replace(/[ \t]+$/gm, ''));
