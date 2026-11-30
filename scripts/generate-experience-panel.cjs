const fs = require('node:fs');
const path = require('node:path');
const { themes, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const violet = 'var(--orbit-violet)';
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
    <circle cx="0" cy="0" r="47" fill="none" stroke="${color}" stroke-opacity=".24" stroke-dasharray="3 4"/>
    <circle cx="0" cy="0" r="39" fill="url(#experience-node)" stroke="${c.line}"/>
    <circle class="echo" r="39" fill="none" stroke="${color}" stroke-width="1.8" style="--offset:-${index * 2.4}s"/>
    <circle cx="0" cy="0" r="29" fill="${c.paper}" stroke="${color}" stroke-opacity=".48"/>
    <g stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${icon}</g>
    <text y="72" text-anchor="middle" font-size="25" font-weight="650" fill="${c.ink}">${escape(name)}</text>
    <text y="99" text-anchor="middle" font-size="19" fill="${c.muted}">${escape(detail)}</text>
  </g>`).join('\n');

const art = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="190" viewBox="0 0 900 190" role="img" aria-labelledby="experience-title">
  <title id="experience-title">Twohearts Technology, F&amp;B Track winner, and Panic Hub</title>
  <style>
    :root{--orbit-violet:#8250df}
    @media(prefers-color-scheme:dark){:root{--orbit-violet:#a371f7}}
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
    .echo{opacity:0;transform-box:fill-box;transform-origin:center}
    @media(prefers-reduced-motion:no-preference){
      .echo{animation:experience-echo 7.2s ease-out infinite;animation-delay:var(--offset)}
      @keyframes experience-echo{0%{opacity:0;transform:scale(1)}7%{opacity:.68}32%,100%{opacity:0;transform:scale(1.46)}}
    }
  </style>
  <defs>
    <radialGradient id="experience-wash" cy=".25" r=".62"><stop stop-color="${c.accentSurface}"/><stop offset="1" stop-color="${c.accentSurface}" stop-opacity="0"/></radialGradient>
    <radialGradient id="experience-node" cx=".3" cy=".2" r=".9"><stop stop-color="${c.accentSurface}"/><stop offset="1" stop-color="${c.surface}"/></radialGradient>
    <pattern id="experience-stars" width="263" height="108" patternUnits="userSpaceOnUse">
      <path d="M22 24h7m-3.5-3.5v7m174.5-13h5m-2.5-2.5v5" fill="none" stroke="${c.accent}" stroke-opacity=".38" stroke-linecap="round"/>
      <g fill="${violet}" opacity=".42"><circle cx="71" cy="35" r="1.2"/><circle cx="179" cy="43" r=".7"/><circle cx="241" cy="76" r="1"/><circle cx="110" cy="84" r=".8"/></g>
    </pattern>
    <clipPath id="experience-clip"><rect x="1" y="1" width="898" height="188" rx="14"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="899" height="189" rx="15" fill="${c.paper}" stroke="${c.line}"/>
  <g clip-path="url(#experience-clip)">
    <rect width="900" height="139" fill="url(#experience-wash)"/>
    <rect width="900" height="114" fill="url(#experience-stars)"/>
  </g>
  <path d="M61 72 106 54 150 66 268 88 331 49 450 66 553 88 623 46 750 66 815 84 848 62" fill="none" stroke="${violet}" stroke-opacity=".46" stroke-width="1.25" stroke-linejoin="round"/>
  <path d="M300 120v42m300-42v42" fill="none" stroke="${c.line}" stroke-width="1.2"/>
  <g fill="${c.paper}" stroke="${violet}" stroke-width="1.2" stroke-opacity=".58"><circle cx="61" cy="72" r="3"/><circle cx="268" cy="88" r="3"/><circle cx="331" cy="49" r="3"/><circle cx="553" cy="88" r="3"/><circle cx="623" cy="46" r="3"/><circle cx="815" cy="84" r="3"/><circle cx="848" cy="62" r="3"/></g>
  ${markers}
</svg>\n`;

fs.writeFileSync(path.join(__dirname, '..', 'assets', 'tamir-experience-motion.svg'), adaptiveSvg(art).replace(/[ \t]+$/gm, ''));
