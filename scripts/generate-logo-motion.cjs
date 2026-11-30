const fs = require('node:fs');
const path = require('node:path');
const { adaptiveSvg, motion, themes } = require('./profile-theme.cjs');
const { galaxyBackground } = require('./galaxy-background.cjs');

const directory = path.join(__dirname, '..', 'assets', 'logos');
const light = themes.light;
const orbit = 'M5 40a35 24 0 1 1 70 0a35 24 0 1 1-70 0';
const space = `
:root{--violet:#8250df;--horizon:#726bc8;--rim:#7378c3;--terminator:#adb8ed;--glint:#7c5ac5}
@media(prefers-color-scheme:dark){:root{--violet:#a371f7;--horizon:#222557;--rim:#8d9aef;--terminator:#090b22;--glint:#d5acff}}
`;
const horizon = 'M383 137Q607 12 900 59';
const panorama = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="112" viewBox="0 0 900 112" aria-hidden="true">
  <style>${motion}${space}</style>
  <defs>
    <clipPath id="horizon-clip"><rect width="900" height="112" rx="12"/></clipPath>
    <linearGradient id="horizon-shadow" x2="0" y2="1">
      <stop stop-color="var(--horizon)"/><stop offset="1" stop-color="var(--terminator)"/>
    </linearGradient>
    <linearGradient id="horizon-edge">
      <stop stop-color="var(--rim)" stop-opacity="0"/><stop offset=".67" stop-color="var(--star)"/><stop offset="1" stop-color="var(--violet)"/>
    </linearGradient>
    <radialGradient id="distant-star">
      <stop stop-color="var(--glint)" stop-opacity=".46"/><stop offset="1" stop-color="var(--glint)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${galaxyBackground({ width: 900, height: 112, radius: 12, seed: 241 })}
  <g clip-path="url(#horizon-clip)">
    <path d="${horizon}V112H383Z" fill="url(#horizon-shadow)"/>
    <path d="${horizon}" fill="none" stroke="url(#horizon-edge)" stroke-opacity=".35" stroke-width="7"/>
    <path d="${horizon}" fill="none" stroke="url(#horizon-edge)" stroke-width="1.55"/>
    <path class="trace" d="${horizon}" pathLength="1" fill="none" stroke="var(--star)" stroke-width="1.2" stroke-linecap="round" style="--delay:-4s"/>
    <path d="M25 106Q291 98 522 6" fill="none" stroke="var(--violet)" stroke-opacity=".44" stroke-dasharray="2 7"/>
    <circle cx="315" cy="50" r="29" fill="url(#distant-star)"/>
    <path class="pulse" d="M304 50h22m-11-11v22" fill="none" stroke="var(--glint)" stroke-width="1.4" stroke-linecap="round" style="--delay:-1s"/>
    <circle cx="315" cy="50" r="2.15" fill="var(--glint)"/>
    <path d="M106 35h10m-5-5v10m582-9h8m-4-4v8" fill="none" stroke="var(--star)" stroke-linecap="round"/>
  </g>
  <rect x=".5" y=".5" width="899" height="111" rx="12" fill="none" stroke="${light.line}"/>
</svg>
`;
fs.writeFileSync(path.join(directory, '..', 'tamir-project-nebula.svg'), adaptiveSvg(panorama));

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

for (const [index, { file, label, size, tilt, delay }] of logos.entries()) {
  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80" role="img" aria-label="${label}">
  <style>${motion}${space}</style>
  ${galaxyBackground({ width: 80, height: 80, radius: 18, seed: 242 + index })}
  <rect x=".5" y=".5" width="79" height="79" rx="18" fill="none" stroke="${light.line}"/>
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
