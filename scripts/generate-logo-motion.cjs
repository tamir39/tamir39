const fs = require('node:fs');
const path = require('node:path');
const { adaptiveSvg, motion, themes } = require('./profile-theme.cjs');

const directory = path.join(__dirname, '..', 'assets', 'logos');
const light = themes.light;
const frame = 'M20 2h40a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18H20A18 18 0 0 1 2 60V20A18 18 0 0 1 20 2Z';

const logos = [
  { file: 'interface-atlas.svg', label: 'Interface Atlas', size: 58, delay: '-1.2s' },
  { file: '100b-studio.webp', label: '100b.studio', size: 48, delay: '-3.5s' },
  { file: 'zuno.svg', label: 'Zuno', size: 44, delay: '-5.8s' },
  { file: 'enstudy-hub.svg', label: 'EnStudy-Hub', size: 44, delay: '-2.3s' },
];

function insetMark(file, size) {
  const image = fs.readFileSync(path.join(directory, file));
  const inset = (80 - size) / 2;
  const bounds = `x="${inset}" y="${inset}" width="${size}" height="${size}"`;

  if (file.endsWith('.webp')) {
    return `<image ${bounds} href="data:image/webp;base64,${image.toString('base64')}"/>`;
  }

  return image.toString('utf8').trim().replace(/<svg\b([^>]+)>/, (_, attributes) => {
    const original = attributes.replace(/\s+(?:width|height)="[^"]+"/g, '');
    return `<svg${original} ${bounds}>`;
  });
}

for (const { file, label, size, delay } of logos) {
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" role="img" aria-label="${label}">
  <style>${motion}</style>
  <defs>
    <linearGradient id="tile" x2="0" y2="100%">
      <stop stop-color="${light.paper}"/>
      <stop offset="1" stop-color="${light.surface}"/>
    </linearGradient>
  </defs>
  <path d="${frame}" fill="url(#tile)" stroke="${light.line}" stroke-width="1.25"/>
  <path class="trace" d="${frame}" pathLength="1" fill="none" stroke="${light.accent}" stroke-width="1.8" stroke-linecap="round" style="--delay:${delay}"/>
  <!--SOURCE_MARK-->
</svg>
`;

  // Apply GitHub colors to the frame before embedding the original brand colors.
  const artwork = adaptiveSvg(tile).replace('<!--SOURCE_MARK-->', () => insetMark(file, size));
  fs.writeFileSync(path.join(directory, file.replace(/\.[^.]+$/, '-motion.svg')), artwork);
}
