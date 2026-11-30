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
  [[5, 30], [30, 17], [58, 27], [87, 12]],
  [[5, 16], [28, 28], [59, 13], [87, 23]],
  [[5, 29], [28, 12], [59, 21], [87, 15]],
  [[5, 14], [32, 29], [59, 19], [87, 26]],
];

function constellation(index, x, accent) {
  const points = constellations[index];
  const outline = points.map(([px, py]) => `${px},${py}`).join(' ');
  const stars = points.map(([px, py], i) => i === 2
    ? `<path class="pulse" d="M${px} ${py - 4}v8M${px - 4} ${py}h8" fill="none" stroke="${accent}" stroke-width="1.3" stroke-linecap="round" style="--delay:-${index * .65}s"/>`
    : `<circle cx="${px}" cy="${py}" r="${i === 1 ? 1.7 : 1.25}" fill="${accent}" opacity=".73"/>`).join('');
  return `<g transform="translate(${x} 2)"><polyline points="${outline}" fill="none" stroke="${accent}" opacity=".21"/>${stars}<circle cx="20" cy="7" r=".8" fill="${accent}" opacity=".48"/><circle cx="74" cy="34" r=".9" fill="${accent}" opacity=".55"/></g>`;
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
fs.writeFileSync(path.join(dir, 'tamir-toolkit-icons.svg'), render(900, 2));
fs.writeFileSync(path.join(dir, 'tamir-toolkit-icons-mobile.svg'), render(520, 1));
