const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');
const marks = require('../assets/toolkit-marks.json');

const c = themes.light;
const groups = [
  {
    title: 'Frontend',
    tools: [
      ['TypeScript', 'typescript', c.accent],
      ['React', 'react', 'var(--react-mark)'],
      ['Next.js', 'nextdotjs', c.ink],
      ['Vite', 'vite', 'var(--violet-mark)'],
      ['Tailwind CSS', 'tailwindcss', 'var(--react-mark)'],
    ],
  },
  {
    title: 'Design & motion',
    tools: [
      ['Figma', 'figma', 'var(--violet-mark)'],
      ['Motion', 'motion'],
      ['shadcn/ui', 'shadcnui', c.ink],
      ['Radix UI', 'radixui', c.ink],
    ],
  },
  {
    title: 'State & data',
    tools: [['Zustand', 'zustand'], ['TanStack Query', 'query']],
  },
  {
    title: 'Full stack with Zuno',
    tools: [['PostgreSQL', 'postgresql', c.accent], ['Drizzle ORM', 'drizzle', c.green]],
  },
];
const brandColors = `
:root{--react-mark:#087e8b;--violet-mark:#7045c2}
@media(prefers-color-scheme:dark){:root{--react-mark:#61dafb;--violet-mark:#bf9aff}}
`;

const escape = text => text.replaceAll('&', '&amp;');
const rowHeight = 37;
const iconSize = 24;
const cardHeight = ({ tools }) => 62 + rowHeight * Math.ceil(tools.length / 2);

function toolLabel([label, name, fill], x, y) {
  const mark = marks[name];
  const icon = mark.png
    ? `<image x="${x}" y="${y}" width="${iconSize}" height="${iconSize}" href="data:image/png;base64,${mark.png}"/>`
    : `<svg x="${x}" y="${y}" width="${iconSize}" height="${iconSize}" viewBox="${mark.viewBox}">${mark.path ? `<path d="${mark.path}" fill="${fill}"/>` : mark.svg}</svg>`;
  return `<g>${icon}<text x="${x + 33}" y="${y + 19}" font-size="22" font-weight="520" fill="${c.ink}">${label}</text></g>`;
}

function card({ title, tools }, index, x, y, width, height) {
  const accent = index === 3 ? c.green : c.accent;
  const edge = `M18 ${height - 10}H${width - 18}`;
  const labels = tools.map((tool, i) =>
    toolLabel(tool, 19 + (i % 2) * Math.floor((width - 26) / 2), 47 + Math.floor(i / 2) * rowHeight)).join('\n    ');
  return `<g transform="translate(${x} ${y})">
    <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="12" fill="${c.surface}" stroke="${c.line}"/>
    <path d="M13 1H${width - 13}Q${width - 1} 1 ${width - 1} 13V39H1V13Q1 1 13 1Z" fill="url(#wash)"/>
    <text x="18" y="32" font-size="25" font-weight="670" fill="${c.ink}">${escape(title)}</text>
    <circle cx="${width - 21}" cy="23" r="3.5" fill="${accent}"/>
    ${labels}
    <path d="${edge}" fill="none" stroke="${c.line}"/>
    <path class="trace" d="${edge}" pathLength="1" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" style="--delay:-${index * 1.6}s"/>
  </g>`;
}

function render(width, columns) {
  const gap = 12;
  const cardWidth = Math.floor((width - gap * (columns - 1)) / columns);
  let y = 0;
  const cards = [];
  for (let index = 0; index < groups.length; index += columns) {
    const row = groups.slice(index, index + columns);
    const height = Math.max(...row.map(cardHeight));
    row.forEach((group, column) => {
      cards.push(card(group, index + column, column * (cardWidth + gap), y, cardWidth, height));
    });
    y += height + gap;
  }
  const height = y - gap;
  const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">Toolkit by area</title>
  <style>${motion}${brandColors}</style>
  <defs>
    <linearGradient id="wash" x2="0%" y2="100%">
      <stop stop-color="${c.accentSurface}" stop-opacity=".7"/>
      <stop offset="1" stop-color="${c.surface}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  ${cards.join('\n  ')}
</svg>\n`;
  return adaptiveSvg(panel);
}

const dir = path.join(__dirname, '..', 'assets');
fs.writeFileSync(path.join(dir, 'tamir-toolkit-icons.svg'), render(900, 2));
fs.writeFileSync(path.join(dir, 'tamir-toolkit-icons-mobile.svg'), render(520, 1));
