const fs = require('node:fs');
const path = require('node:path');
const { themes, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const milestones = [
  {
    x: 150,
    name: 'Twohearts Technology',
    detail: 'Dashboard & storefront UI',
    color: c.accent,
    icon: '<rect x="-17" y="-13" width="34" height="26" rx="4"/><path d="M-17-6h34M-7-6v19m5-13h13m-13 6h9"/>',
  },
  {
    x: 450,
    name: 'F&B Track winner',
    detail: 'Agentic AI Build Week 2026',
    color: c.green,
    icon: '<path d="M-10-13h20v8c0 6-4 10-10 10S-10 1-10-5v-8Zm0 3h-6v3a7 7 0 0 0 7 7m19-10h6v3a7 7 0 0 1-7 7M0 5v8m-8 0H8"/>',
  },
  {
    x: 750,
    name: 'Panic Hub',
    detail: 'Godot simulator interface',
    color: c.accent,
    icon: '<rect x="-17" y="-13" width="34" height="26" rx="4"/><path d="M-17-6h34M-10 8v-4m7 4V0m7 8V3m7 5V-2"/>',
  },
];

const escape = text => text.replaceAll('&', '&amp;');
const markers = milestones.map(({ x, name, detail, color, icon }, index) => `
  <g transform="translate(${x} 66)">
    <circle cx="0" cy="0" r="39" fill="${c.surface}" stroke="${c.line}"/>
    <circle class="echo" r="39" fill="none" stroke="${color}" stroke-width="1.8" style="--offset:-${index * 2.4}s"/>
    <circle cx="0" cy="0" r="29" fill="${c.paper}" stroke="${color}" stroke-opacity=".48"/>
    <g stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${icon}</g>
    <text y="72" text-anchor="middle" font-size="25" font-weight="650" fill="${c.ink}">${escape(name)}</text>
    <text y="99" text-anchor="middle" font-size="19" fill="${c.muted}">${escape(detail)}</text>
  </g>`).join('\n');

const art = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="190" viewBox="0 0 900 190" role="img" aria-labelledby="experience-title">
  <title id="experience-title">Twohearts Technology, F&amp;B Track winner, and Panic Hub</title>
  <style>
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
    .echo{opacity:0;transform-box:fill-box;transform-origin:center}
    @media(prefers-reduced-motion:no-preference){
      .echo{animation:experience-echo 7.2s ease-out infinite;animation-delay:var(--offset)}
      @keyframes experience-echo{0%{opacity:0;transform:scale(1)}7%{opacity:.68}32%,100%{opacity:0;transform:scale(1.46)}}
    }
  </style>
  <defs>
    <pattern id="experience-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="${c.line}"/></pattern>
    <linearGradient id="experience-wash" x2="0" y2="1"><stop stop-color="${c.accentSurface}" stop-opacity=".56"/><stop offset="1" stop-color="${c.paper}" stop-opacity="0"/></linearGradient>
    <clipPath id="experience-clip"><rect x="1" y="1" width="898" height="188" rx="14"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="899" height="189" rx="15" fill="${c.paper}" stroke="${c.line}"/>
  <g clip-path="url(#experience-clip)">
    <rect width="900" height="112" fill="url(#experience-wash)"/>
    <rect width="900" height="106" fill="url(#experience-grid)" opacity=".76"/>
  </g>
  <path d="M75 66H825M300 120v42m300-42v42" fill="none" stroke="${c.line}" stroke-width="1.2"/>
  <g fill="${c.paper}" stroke="${c.line}" stroke-width="1.2"><circle cx="75" cy="66" r="3"/><circle cx="300" cy="66" r="3"/><circle cx="600" cy="66" r="3"/><circle cx="825" cy="66" r="3"/></g>
  ${markers}
</svg>\n`;

fs.writeFileSync(path.join(__dirname, '..', 'assets', 'tamir-experience-motion.svg'), adaptiveSvg(art).replace(/[ \t]+$/gm, ''));
