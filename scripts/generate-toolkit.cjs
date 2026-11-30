const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');

const c = themes.light;
const groups = [
  {
    title: 'Frontend',
    tools: ['TypeScript · React · Next.js', 'Vite · Tailwind CSS'],
    icon: '<path d="m10 12-5 5 5 5m12-10 5 5-5 5m-4-14-4 18"/>',
  },
  {
    title: 'Design & motion',
    tools: ['Figma · Motion', 'shadcn/ui · Radix UI'],
    icon: '<path d="M4 24c6 0 8-15 15-15 3 0 5 2 7 5m-1-8 1 8-8-1"/><circle cx="5" cy="24" r="2.5" fill="var(--accentSurface)"/>',
  },
  {
    title: 'State & data',
    tools: ['Zustand · TanStack Query'],
    icon: '<path d="M9.5 16h13m-6.5-6.5v13"/><rect x="5" y="5" width="7" height="7" rx="2" fill="var(--accentSurface)"/><rect x="20" y="5" width="7" height="7" rx="2" fill="var(--accentSurface)"/><rect x="5" y="20" width="7" height="7" rx="2" fill="var(--accentSurface)"/><rect x="20" y="20" width="7" height="7" rx="2" fill="var(--accentSurface)"/>',
  },
  {
    title: 'Full stack with Zuno',
    tools: ['PostgreSQL · Drizzle ORM'],
    icon: '<ellipse cx="16" cy="8" rx="10" ry="4"/><path d="M6 8v16c0 2.2 4.5 4 10 4s10-1.8 10-4V8M6 16c0 2.2 4.5 4 10 4s10-1.8 10-4"/>',
  },
];

const escape = text => text.replaceAll('&', '&amp;');
const rail = 'M 80 96 H 402';
const cards = groups.map(({ title, tools, icon }, i) => {
  const x = 8 + (i % 2) * 450;
  const y = 8 + Math.floor(i / 2) * 116;
  const color = i === 3 ? c.green : c.accent;
  const toolLines = tools.map((label, row) =>
    `<text x="80" y="${62 + row * 21}" font-size="18" fill="${c.muted}">${escape(label)}</text>`).join('\n    ');

  return `<g transform="translate(${x} ${y})">
    <rect x=".5" y=".5" width="433" height="107" rx="12" fill="${c.surface}" stroke="${c.line}"/>
    <path d="M 13 1 H 421 Q 433 1 433 13 V 34 H 1 V 13 Q 1 1 13 1 Z" fill="url(#wash)"/>
    <rect x="15.5" y="24.5" width="49" height="49" rx="9" fill="${c.paper}" stroke="${c.line}"/>
    <g transform="translate(24 33)" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
      ${icon}
    </g>
    <text x="80" y="35" font-size="24" font-weight="650" fill="${c.ink}">${escape(title)}</text>
    ${toolLines}
    <circle cx="409" cy="25" r="3" fill="${color}"/>
    <path d="${rail}" fill="none" stroke="${c.line}"/>
    <path class="trace" d="${rail}" pathLength="1" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" style="--delay:-${1.65 * i}s"/>
  </g>`;
}).join('\n  ');

const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="240" viewBox="0 0 900 240" aria-hidden="true">
  <style>${motion}</style>
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="${c.accentSurface}" stop-opacity=".75"/>
      <stop offset="1" stop-color="${c.accentSurface}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  ${cards}
</svg>\n`;

fs.writeFileSync(path.join(__dirname, '..', 'assets', 'tamir-toolkit-panel.svg'), adaptiveSvg(panel));
