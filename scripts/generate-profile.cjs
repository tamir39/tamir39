const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const width = 940;
const height = 340;

const shell = 'M573 131 707 88 870 146 733 191Z';
const flow = 'M557 173H581L627 191V214L733 253 867 210H896';
const delivery = 'M544 225H579L621 208 733 214 854 171H896';
const outlined = (d, color, weight = 1.5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`;
const signal = (d, color, delay = '0s') =>
  `<path class="trace" d="${d}" pathLength="1" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" style="--delay:${delay}"/>`;
const node = (x, y, color) => `<circle cx="${x}" cy="${y}" r="4" fill="${c.paper}" stroke="${color}" stroke-width="1.5"/>`;

const hero = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-labelledby="title description" role="img">
<title id="title">Tamir — Design the flow. Build the system.</title>
<desc id="description">Phí Vương Tường Tâm, frontend developer and UI/UX designer. A three-layer diagram represents the interface, its interactions, and application logic.</desc>
<style>${motion}</style>
<defs>
  <radialGradient id="light" cx="76%" cy="33%" r="80%">
    <stop stop-color="${c.accentSurface}"/>
    <stop offset="1" stop-color="${c.paper}"/>
  </radialGradient>
  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r="1" fill="${c.line}"/>
  </pattern>
  <clipPath id="art"><rect x="513" y="21" width="405" height="298" rx="12"/></clipPath>
</defs>
<rect x=".5" y=".5" width="939" height="339" rx="18" fill="${c.paper}" stroke="${c.line}"/>
<g clip-path="url(#art)">
  <rect x="513" y="21" width="405" height="298" fill="url(#light)"/>
  <rect x="513" y="21" width="405" height="298" fill="url(#dots)" opacity=".72"/>
  ${outlined('M532 56V42H546M885 42H899V56M532 282v14h14m339 0h14v-14', c.line)}
  ${outlined('M733 81V272M544 252H892M547 102H895', c.line, 1)}
  ${outlined('M576 144V217M707 100V173M869 154V227M733 191V264', c.line, 1)}
  <g transform="translate(0 82)">
    <path d="${shell}" fill="${c.surface}" stroke="${c.line}" stroke-width="1.5"/>
    ${outlined('M602 132 733 179 837 146M647 122 733 151 795 131', c.muted, 1.1)}
    ${node(647,122,c.green)}${node(733,151,c.green)}${node(795,131,c.green)}
  </g>
  <g transform="translate(0 41)">
    <path d="${shell}" fill="${c.accentSurface}" stroke="${c.line}" stroke-width="1.5"/>
    ${outlined('M604 130 659 113 701 129 748 113 834 145M680 155 728 140 780 159', c.accent, 1.3)}
    ${node(659,113,c.accent)}${node(701,129,c.accent)}${node(748,113,c.accent)}${node(780,159,c.accent)}
  </g>
  <path d="${shell}" fill="${c.paper}" stroke="${c.accent}" stroke-width="1.7" stroke-linejoin="round"/>
  <path d="m590 126 118-38 161 58-24 8-145-53-90 29Z" fill="${c.accentSurface}"/>
  ${outlined('M591 137 726 94M632 146l32-10 48 17m-71-2 32-10 20 7m-43 8 29-9', c.muted, 1.3)}
  <path d="m696 128 50-16 75 27-50 16Z" fill="${c.surface}" stroke="${c.line}"/>
  ${outlined('m736 128-8 3 11 4m39-15 10 4-9 3m-19-5-6 11', c.accent, 1.5)}
  <path d="m710 157 35-11 34 12-35 11Z" fill="${c.accentSurface}"/>
  ${outlined('M720 157l23 8m-14-11 16 6', c.accent, 1.3)}
  ${outlined(flow,c.accent,1.15)}
  ${outlined(delivery,c.green,1.15)}
  ${signal(flow,c.accent)}
  ${signal(delivery,c.green,'-3.5s')}
  ${node(557,173,c.accent)}${node(896,210,c.accent)}${node(544,225,c.green)}${node(896,171,c.green)}
  <g class="pulse"><circle cx="868" cy="70" r="8" fill="${c.paper}" stroke="${c.line}"/>
  ${outlined('M865 70h6m-3-3v6',c.accent)}</g>
</g>
<path d="M514 33V307" stroke="${c.line}"/>
<text class="mono" x="41" y="58" font-size="17" font-weight="650" letter-spacing="3" fill="${c.accent}">TAMIR</text>
<text x="37" y="136" font-size="56" font-weight="750" letter-spacing="-2.7" fill="${c.ink}">Design the flow.</text>
<text x="37" y="200" font-size="56" font-weight="750" letter-spacing="-2.7" fill="${c.accent}">Build the system.</text>
<path d="M41 227H465" stroke="${c.line}"/>
<text x="41" y="265" font-size="23" font-weight="650" fill="${c.ink}">Frontend developer &amp; UI/UX designer</text>
<text x="41" y="294" font-size="19" fill="${c.muted}">Phí Vương Tường Tâm</text>
</svg>`;

fs.writeFileSync(path.join(__dirname, '../assets/tamir-workbench-banner.svg'), adaptiveSvg(hero) + '\n');
