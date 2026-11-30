const fs = require('node:fs');
const path = require('node:path');
const { adaptiveSvg, motion, themes } = require('./profile-theme.cjs');

const directory = path.join(__dirname, '..', 'assets', 'logos');
const light = themes.light;
const frame = 'M20 2h40a18 18 0 0 1 18 18v40a18 18 0 0 1-18 18H20A18 18 0 0 1 2 60V20A18 18 0 0 1 20 2Z';
const orbit = 'M5 40a35 24 0 1 1 70 0a35 24 0 1 1-70 0';
const space = `
:root{--nebula:#ebe4fc;--violet:#8250df;--star:#5178c2}
@media(prefers-color-scheme:dark){:root{--nebula:#2b224a;--violet:#a371f7;--star:#9ccaff}}
`;

const logos = [
  { file: 'interface-atlas.svg', label: 'Interface Atlas', size: 56, tilt: -24, delay: '-1.2s' },
  { file: '100b-studio.webp', label: '100b.studio', size: 46, tilt: 23, delay: '-3.5s' },
  { file: 'zuno.svg', label: 'Zuno', size: 42, tilt: -31, delay: '-5.8s' },
  { file: 'enstudy-hub.svg', label: 'EnStudy-Hub', size: 42, tilt: 29, delay: '-2.3s' },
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

for (const { file, label, size, tilt, delay } of logos) {
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" role="img" aria-label="${label}">
  <style>${motion}${space}</style>
  <defs>
    <radialGradient id="tile" cx=".67" cy=".3" r=".74">
      <stop stop-color="var(--nebula)"/>
      <stop offset="1" stop-color="${light.surface}"/>
    </radialGradient>
  </defs>
  <path d="${frame}" fill="url(#tile)" stroke="${light.line}" stroke-width="1.25"/>
  <g transform="rotate(${tilt} 40 40)">
    <ellipse cx="40" cy="40" rx="35" ry="24" fill="none" stroke="var(--violet)" stroke-opacity=".56" stroke-dasharray="1.8 3.4"/>
    <path class="trace" d="${orbit}" pathLength="1" fill="none" stroke="var(--star)" stroke-width="2.25" stroke-linecap="round" style="--delay:${delay}"/>
  </g>
  <g class="pulse" style="--delay:${delay}">
    <path d="M59 14h8m-4-4v8" stroke="var(--star)" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="17" cy="62" r="1.65" fill="var(--violet)"/>
  </g>
  <!--SOURCE_MARK-->
</svg>
`;

  // Apply GitHub colors to the frame before embedding the original brand colors.
  const artwork = adaptiveSvg(tile).replace('<!--SOURCE_MARK-->', () => insetMark(file, size));
  fs.writeFileSync(path.join(directory, file.replace(/\.[^.]+$/, '-motion.svg')), artwork);
}
