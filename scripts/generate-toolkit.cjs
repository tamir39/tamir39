const fs = require('node:fs');
const path = require('node:path');
const { themes, motion, adaptiveSvg } = require('./profile-theme.cjs');
const { galaxyBackground } = require('./galaxy-background.cjs');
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
const toolkitStyle = `
:root{--react-mark:#087e8b;--violet-mark:#7045c2;--starlight:#6844ba}
@media(prefers-color-scheme:dark){
  :root{--react-mark:#61dafb;--violet-mark:#bf9aff;--starlight:#ba9dff}
}
.orbital-glint{opacity:0}
@media(prefers-reduced-motion:no-preference){
  .orbital-glint{opacity:1;stroke-dasharray:.11 .89;animation:trace 8s linear infinite;animation-delay:var(--delay)}
}
`;

const escape = text => text.replaceAll('&', '&amp;');
const rowHeight = 37;
const iconSize = 24;
const corner = 12;
const cardHeight = ({ tools }) => 62 + rowHeight * Math.ceil(tools.length / 2);

function toolLabel([label, name, fill], x, y) {
  const mark = marks[name];
  const icon = mark.png
    ? `<image x="${x}" y="${y}" width="${iconSize}" height="${iconSize}" href="data:image/png;base64,${mark.png}"/>`
    : `<svg x="${x}" y="${y}" width="${iconSize}" height="${iconSize}" viewBox="${mark.viewBox}">${mark.path ? `<path d="${mark.path}" fill="${fill}"/>` : mark.svg}</svg>`;
  return `<g>${icon}<text x="${x + 33}" y="${y + 19}" font-size="22" font-weight="520" fill="${c.ink}">${label}</text></g>`;
}

const constellations = [
  {
    glyph: 'M-10-10C-9-4-3-6 0-2C3-6 9-4 10-10M6 4a6 6 0 1 1-12 0a6 6 0 1 1 12 0',
    stars: [[4, 28], [23, 21], [38, 24], [53, 12], [64, 8]],
  },
  {
    glyph: 'M-3 2a4 4 0 1 1-8 0a4 4 0 0 1 8 0c3-8 6-12 10-9 6 4-8 13-2 16 2 1 4 0 6-2',
    stars: [[5, 30], [19, 18], [36, 25], [48, 17], [48, 8], [36, 5]],
  },
  {
    glyph: 'M-10 8 9-11M0-11h9v9M-7-5 4 6',
    stars: [[7, 19], [15, 28], [38, 29], [47, 17], [38, 8], [25, 16], [47, 17], [60, 14]],
  },
  {
    glyph: 'M-11-2l4-4 4 4 4-4 4 4 4-4 4 4m-24 8 4-4 4 4 4-4 4 4 4-4 4 4',
    stars: [[5, 10], [20, 14], [27, 9], [36, 16], [47, 19], [56, 28], [63, 24]],
  },
];

function constellation(index, x, accent) {
  const { glyph, stars } = constellations[index];
  const outline = stars.map(([px, py]) => `${px},${py}`).join(' ');
  const nodes = stars.map(([px, py], i) =>
    `<circle cx="${px}" cy="${py}" r="${i === 1 ? 2 : 1.45}" fill="${accent}" opacity=".8"/>`).join('');
  return `<g transform="translate(${x} 8)" aria-hidden="true">
    <polyline points="${outline}" fill="none" stroke="${accent}" opacity=".43"/>
    <polyline class="trace" points="${outline}" pathLength="1" fill="none" stroke="${accent}" stroke-width="1.4" stroke-linecap="round" style="--delay:-${index * 1.6}s"/>
    ${nodes}
    <path transform="translate(84 18)" d="${glyph}" fill="none" stroke="${accent}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function card({ title, tools }, index, x, y, width, height) {
  const accent = index % 2 === 0 ? c.accent : 'var(--starlight)';
  const edge = `M18 ${height - 11}Q${width / 2} ${height - 5} ${width - 18} ${height - 11}`;
  const labels = tools.map((tool, i) =>
    toolLabel(tool, 19 + (i % 2) * Math.floor((width - 26) / 2), 47 + Math.floor(i / 2) * rowHeight)).join('\n    ');
  return `<g transform="translate(${x} ${y})">
    <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="${corner}" fill="none" stroke="${c.line}"/>
    <text x="18" y="32" font-size="25" font-weight="670" fill="${c.ink}">${escape(title)}</text>
    ${constellation(index, width - 107, accent)}
    ${labels}
    <path d="${edge}" fill="none" stroke="${c.line}"/>
    <path class="orbital-glint" d="${edge}" pathLength="1" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" style="--delay:-${index * 1.8}s"/>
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
      cards.push({ group, index: index + column, x: column * (cardWidth + gap), y, height });
    });
    y += height + gap;
  }
  const height = y - gap;
  const shapes = cards.map(({ x, y, height }) =>
    `<rect x="${x}" y="${y}" width="${cardWidth}" height="${height}" rx="${corner}"/>`).join('\n      ');
  const content = cards.map(({ group, index, x, y, height }) => card(group, index, x, y, cardWidth, height)).join('\n  ');
  const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title">
  <title id="title">Toolkit by area</title>
  <style>${motion}${toolkitStyle}</style>
  <defs>
    <clipPath id="toolkit-cards">
      ${shapes}
    </clipPath>
  </defs>
  <g clip-path="url(#toolkit-cards)">
    <rect width="${width}" height="${height}" fill="${c.paper}"/>
    ${galaxyBackground({ width, height, radius: 1, seed: 42, strength: .86 })}
  </g>
  ${content}
</svg>\n`;
  return adaptiveSvg(panel);
}

const dir = path.join(__dirname, '..', 'assets');
fs.writeFileSync(path.join(dir, 'tamir-zodiac-toolkit.svg'), render(900, 2));
fs.writeFileSync(path.join(dir, 'tamir-zodiac-toolkit-mobile.svg'), render(520, 1));
