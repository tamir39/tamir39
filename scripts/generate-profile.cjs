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

const main = 'M488 119H532C574 119 578 190 626 190H840';
const branch = 'M510 119H548C584 119 595 62 646 62H845';
const merge = 'M629 190C677 190 685 122 734 122H862';

write('tamir-motion-header.svg', 234, `
<defs>
  <pattern id="dot-grid" width="19" height="19" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r=".8" fill="${c.line}"/>
  </pattern>
  <linearGradient id="blue-wash">
    <stop stop-color="${c.paper}"/>
    <stop offset="1" stop-color="${c.accentSurface}"/>
  </linearGradient>
  <clipPath id="signal-area"><rect x="470" y="1" width="429" height="232" rx="15"/></clipPath>
</defs>
<g clip-path="url(#signal-area)">
  <rect x="470" y="1" width="429" height="232" fill="url(#blue-wash)"/>
  <rect x="470" y="1" width="429" height="232" fill="url(#dot-grid)" opacity=".7"/>
  <g opacity=".65">
    ${point(669,119,77,c.line,'none')}
    ${point(669,119,103,c.line,'none')}
    ${line('M669 5V229M530 119H866',c.line,1)}
  </g>
  ${line(main,c.line,2)}${line(branch,c.line,2)}${line(merge,c.line,2)}
  ${trace(main,c.accent)}${trace(branch,c.accent,'-2.25s')}${trace(merge,c.green,'-4.5s')}
  ${point(512,119,4,c.accent)}${point(648,62,5,c.accent)}${point(843,62,5,c.accent)}
  ${point(629,190,5,c.accent)}${point(840,190,5,c.accent)}${point(860,122,5,c.green)}
  <g transform="rotate(-17 686 120)">
    <ellipse cx="686" cy="120" rx="89" ry="33" fill="none" stroke="${c.accent}" opacity=".7"/>
    <ellipse cx="686" cy="120" rx="65" ry="24" fill="none" stroke="${c.line}"/>
  </g>
  <g class="orbit" style="--center:686px 120px">${point(733,120,4,c.accent,c.accent)}</g>
  ${point(686,120,20,c.accent,c.accentSurface)}
  ${line('M676 120h20m-10-10v20',c.accent,1.6)}
  <g class="pulse">${point(803,122,3,c.green,c.green)}</g>
</g>
<path d="M44 43H70" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
<text class="mono" x="82" y="49" font-size="15" font-weight="650" letter-spacing="1.8" fill="${c.accent}">TAMIR39</text>
<text x="40" y="126" font-size="79" font-weight="750" letter-spacing="-5" fill="${c.ink}">Tamir<tspan fill="${c.accent}">.</tspan></text>
<text x="44" y="165" font-size="23" font-weight="650" fill="${c.ink}">Frontend developer &amp; UI/UX designer</text>
<text x="44" y="194" font-size="19" fill="${c.muted}">Phí Vương Tường Tâm</text>`);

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
