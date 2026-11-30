const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const width = 900;
const height = 286;
const branch = 'M512 211H553Q571 211 571 193V144Q571 126 589 126H622';
const review = 'M741 122H772Q791 122 791 141V196Q791 214 809 214H855';

const hero = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
<title id="title">Tamir — Frontend developer and UI/UX designer</title>
<style>${motion}</style>
<defs>
  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${c.line}"/></pattern>
  <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
    <stop stop-color="${c.accentSurface}"/>
    <stop offset="1" stop-color="${c.paper}"/>
  </linearGradient>
  <clipPath id="board"><rect x="495" y="20" width="385" height="246" rx="17"/></clipPath>
</defs>
<rect x=".5" y=".5" width="899" height="285" rx="21" fill="${c.paper}" stroke="${c.line}"/>
<g clip-path="url(#board)">
  <rect x="495" y="20" width="385" height="246" fill="url(#wash)"/>
  <rect x="495" y="20" width="385" height="246" fill="url(#grid)" opacity=".8"/>
  <path d="${branch} ${review}" fill="none" stroke="${c.line}" stroke-width="3"/>
  <path class="trace" d="${branch}" pathLength="1" fill="none" stroke="${c.accent}" stroke-width="3" stroke-linecap="round"/>
  <path class="trace" style="--delay:-3.8s" d="${review}" pathLength="1" fill="none" stroke="${c.green}" stroke-width="3" stroke-linecap="round"/>

  <rect x="617" y="77" width="148" height="117" rx="10" fill="${c.accentSurface}" stroke="${c.line}"/>
  <rect x="608" y="68" width="148" height="117" rx="10" fill="${c.surface}" stroke="${c.line}"/>
  <rect x="599" y="59" width="148" height="117" rx="10" fill="${c.paper}" stroke="${c.accent}" stroke-width="1.5"/>
  <path d="M599 84H747" stroke="${c.line}"/>
  <circle cx="612" cy="72" r="2" fill="${c.muted}"/>
  <circle cx="621" cy="72" r="2" fill="${c.muted}"/>
  <circle cx="630" cy="72" r="2" fill="${c.muted}"/>
  <rect x="611" y="96" width="34" height="67" rx="4" fill="${c.surface}" stroke="${c.line}"/>
  <path d="M620 108h15m-15 10h11m-11 10h15" stroke="${c.muted}" stroke-width="2" stroke-linecap="round"/>
  <rect x="655" y="96" width="79" height="29" rx="4" fill="${c.accentSurface}"/>
  <path d="M679 104l-6 6 6 6m30-12 6 6-6 6m-12-14-6 17" fill="none" stroke="${c.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="655" y="133" width="36" height="30" rx="4" fill="${c.surface}" stroke="${c.line}"/>
  <rect x="698" y="133" width="36" height="30" rx="4" fill="${c.surface}" stroke="${c.line}"/>
  <path d="M663 143h12m-12 6h19m24-6h12m-12 6h19" stroke="${c.muted}" opacity=".55" stroke-width="2" stroke-linecap="round"/>

  <circle cx="541" cy="211" r="14" fill="${c.paper}" stroke="${c.accent}"/>
  <path d="M535 207h12m-12 4h8m-8 4h12" stroke="${c.accent}" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="827" cy="214" r="14" fill="${c.paper}" stroke="${c.green}"/>
  <path d="m822 214 3 3 7-7" stroke="${c.green}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="pulse"><circle cx="814" cy="60" r="12" fill="${c.paper}" stroke="${c.line}"/><path d="M814 55v10m-5-5h10" stroke="${c.accent}" stroke-width="1.5" stroke-linecap="round"/></g>
  <path d="M510 44v-9h9m337 0h9v9m-9 207h9v-9m-355 0v9h9" fill="none" stroke="${c.accent}" stroke-width="1" opacity=".6"/>
</g>

<rect x="42" y="42" width="23" height="3" rx="1.5" fill="${c.accent}"/>
<text x="75" y="48" class="mono" font-size="14" font-weight="600" letter-spacing="2" fill="${c.accent}">TAMIR39 / GITHUB</text>
<text x="37" y="128" font-size="82" font-weight="750" letter-spacing="-5" fill="${c.ink}">Tamir<tspan fill="${c.accent}">.</tspan></text>
<text x="42" y="161" font-size="21" fill="${c.muted}">Phí Vương Tường Tâm</text>
<path d="M42 184H449" stroke="${c.line}"/>
<text x="42" y="218" font-size="27" font-weight="650" fill="${c.ink}">Frontend developer</text>
<text x="42" y="249" font-size="27" font-weight="650" fill="${c.accent}">UI/UX designer</text>
</svg>`;

fs.writeFileSync(path.join(__dirname, '../assets/tamir-profile-banner.svg'), adaptiveSvg(hero) + '\n');
