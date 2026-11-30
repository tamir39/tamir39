const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');
const { galaxyBackground } = require('./galaxy-background.cjs');

const c = themes.light;
const violet = 'var(--orbit-violet)';
const constellation = 'M61 75 126 48 225 66 351 86 450 49 554 84 675 66 779 87 839 60';
const milestones = [
  {
    x: 225,
    name: 'Twohearts Technology',
    detail: 'Dashboard & storefront UI',
    color: c.accent,
    icon: '<rect x="-17" y="-13" width="34" height="26" rx="4"/><path d="M-17-6h34M-7-6v19m5-13h13m-13 6h9"/>',
  },
  {
    x: 675,
    name: 'F&B Track winner',
    detail: 'Agentic AI Build Week 2026',
    color: c.green,
    icon: '<path d="M-10-13h20v8c0 6-4 10-10 10S-10 1-10-5v-8Zm0 3h-6v3a7 7 0 0 0 7 7m19-10h6v3a7 7 0 0 1-7 7M0 5v8m-8 0H8"/>',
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
  <title id="experience-title">Twohearts Technology and F&amp;B Track winner</title>
  <style>
    :root{--orbit-violet:#8250df}
    @media(prefers-color-scheme:dark){:root{--orbit-violet:#a371f7}}
    ${motion}
    .echo{opacity:0;transform-box:fill-box;transform-origin:center}
    @media(prefers-reduced-motion:no-preference){
      .echo{animation:experience-echo 7.2s ease-out infinite;animation-delay:var(--offset)}
      @keyframes experience-echo{0%{opacity:0;transform:scale(1)}7%{opacity:.68}32%,100%{opacity:0;transform:scale(1.46)}}
    }
  </style>
  <defs>
    <radialGradient id="experience-node" cx=".3" cy=".2" r=".9"><stop stop-color="${c.accentSurface}"/><stop offset="1" stop-color="${c.surface}"/></radialGradient>
  </defs>
  <rect x=".5" y=".5" width="899" height="189" rx="15" fill="${c.paper}"/>
  ${galaxyBackground({ width: 900, height: 190, seed: 27, strength: .8 })}
  <rect x=".5" y=".5" width="899" height="189" rx="15" fill="none" stroke="${c.line}"/>
  <path d="${constellation}" fill="none" stroke="${violet}" stroke-opacity=".46" stroke-width="1.25" stroke-linejoin="round"/>
  <path class="trace" d="${constellation}" pathLength="1" fill="none" stroke="${violet}" stroke-width="1.8" stroke-linecap="round" style="--delay:-2s"/>
  <path d="M450 120v42" fill="none" stroke="${c.line}" stroke-width="1.2"/>
  <g fill="${c.paper}" stroke="${violet}" stroke-width="1.2" stroke-opacity=".58"><circle cx="61" cy="75" r="3"/><circle cx="126" cy="48" r="3"/><circle cx="351" cy="86" r="3"/><circle cx="554" cy="84" r="3"/><circle cx="779" cy="87" r="3"/><circle cx="839" cy="60" r="3"/></g>
  <g transform="translate(450 49)" aria-hidden="true">
    <circle r="20" fill="${c.paper}" stroke="${violet}" stroke-opacity=".48"/>
    <path d="M-10 1h6a5 5 0 1 1 8 0h6m-20 5h20" fill="none" stroke="${violet}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${markers}
</svg>\n`;

fs.writeFileSync(path.join(__dirname, '..', 'assets', 'tamir-zodiac-experience.svg'), adaptiveSvg(art).replace(/[ \t]+$/gm, ''));
