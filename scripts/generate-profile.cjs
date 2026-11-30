const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const width = 900;
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const write = (name, height, body) => {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
<style>${motion}</style>
<rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="15" fill="${c.paper}" stroke="${c.line}"/>
${body}
</svg>`;
  fs.writeFileSync(path.join(__dirname, '../assets', name), adaptiveSvg(art) + '\n');
};
const trace = (d, color, delay = '0s') => `<path class="trace" d="${d}" pathLength="1" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" style="--delay:${delay}"/>`;
const line = (d, color, width = 1.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const point = (x, y, r, color, fill = c.paper) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="1.5"/>`;

const brandMark = fs.readFileSync(path.join(__dirname, '../assets/logos/tamir-mark.png')).toString('base64');
const circuit = 'M496 153H557Q584 153 600 133L624 107M730 107H768Q787 107 800 94L831 63H881';
const returnPath = 'M501 185H593Q611 185 627 169L650 146M735 142H781Q803 142 817 156L846 185H880';
const ring = 'M688 47a66 66 0 1 1 0 132a66 66 0 1 1 0 -132';

write('tamir-identity-motion.svg', 234, `
<defs>
  <pattern id="dot-grid" width="15" height="15" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r=".8" fill="${c.line}"/>
  </pattern>
  <radialGradient id="blue-wash" cx=".56" cy=".38" r=".76">
    <stop stop-color="${c.accentSurface}"/>
    <stop offset="1" stop-color="${c.paper}"/>
  </radialGradient>
  <clipPath id="signal-area"><rect x="466" y="10" width="423" height="214" rx="11"/></clipPath>
  <mask id="brand" x="326" y="83" width="76" height="76" maskUnits="userSpaceOnUse" style="mask-type:alpha">
    <image href="data:image/png;base64,${brandMark}" x="326" y="83" width="76" height="76"/>
  </mask>
</defs>
<g clip-path="url(#signal-area)">
  <rect x="466" y="10" width="423" height="214" fill="url(#blue-wash)"/>
  <rect x="466" y="10" width="423" height="214" fill="url(#dot-grid)" opacity=".85"/>
  ${line('M486 46V31H501M853 31H869V46M486 190V204H501M853 204H869V190',c.line)}
  ${line('M520 65H636M755 65H840M572 208H811',c.line,1)}
  ${point(688,113,86,c.line,'none')}
  ${point(688,113,66,c.line,'none')}
  ${line(circuit,c.line,1.8)}${line(returnPath,c.line,1.8)}
  ${trace(circuit,c.accent,'-2.25s')}${trace(returnPath,c.green,'-5s')}
  ${trace(ring,c.accent)}
  ${point(506,153,4,c.accent)}${point(872,63,4,c.accent)}${point(872,185,4,c.green)}
  ${point(688,113,13,c.accent,c.accentSurface)}
  ${point(688,113,3,c.accent,c.accent)}
  <g class="pulse">${point(772,107,3,c.green,c.green)}</g>
</g>
<path d="M45 51H72" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
<text class="mono" x="83" y="57" font-size="18" font-weight="650" letter-spacing="2" fill="${c.accent}">@tamir39</text>
<text x="39" y="153" font-size="102" font-weight="760" letter-spacing="-6" fill="${c.ink}">Tamir<tspan fill="${c.accent}">.</tspan></text>
<rect x="329" y="87" width="70" height="70" rx="19" fill="${c.surface}" stroke="${c.line}"/>
<rect x="326" y="83" width="76" height="76" fill="${c.accent}" mask="url(#brand)"/>
<text x="46" y="193" font-size="24" font-weight="650" fill="${c.muted}">Frontend development &amp; UI/UX</text>`);

const steps = [
  { x: 151, text: 'Design', icon: 'M-8-8H8V8H-8ZM-8-2H8M-2-2V8', color: c.accent },
  { x: 450, text: 'Build', icon: 'm-5-6-6 6 6 6m10-12 6 6-6 6m-4-16-3 20', color: c.accent },
  { x: 749, text: 'Refine', icon: 'm-9 0 6 6 11-12', color: c.green },
];
const processRail = 'M41 43H859';
write('tamir-motion-process.svg', 130, `
  ${line(processRail,c.line,2)}
  ${trace(processRail,c.accent)}
  ${steps.map(({x,text,icon,color}) => `<g transform="translate(${x} 43)">
    ${point(0,0,20,color,c.surface)}
    ${line(icon,color,2)}
    <text y="58" font-size="28" font-weight="650" fill="${c.ink}" text-anchor="middle">${escape(text)}</text>
  </g>`).join('\n  ')}`);
