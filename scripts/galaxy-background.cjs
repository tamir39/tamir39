const daylight = '--sky:#f2f5ff;--sky-edge:#fafbff;--cloud-violet:#c6b4ef;--cloud-blue:#accef9;--cloud-ice:#a8dbe7;--galaxy-star:#625da9;--galaxy-flare:#415f9f;--galaxy-star-opacity:.42';
const midnight = '--sky:#0b1126;--sky-edge:#080d1e;--cloud-violet:#492b75;--cloud-blue:#284c96;--cloud-ice:#105675;--galaxy-star:#a5c9f9;--galaxy-flare:#cde8ff;--galaxy-star-opacity:.8';

function galaxyBackground({ width, height, radius = 15, seed = 1, theme = 'adaptive', strength = 1, animated = true }) {
  const palette = theme === 'dark' ? midnight : daylight;
  const darkMode = theme === 'adaptive' ? `@media(prefers-color-scheme:dark){:root{${midnight}}}` : '';
  const animation = animated ? `
@media(prefers-reduced-motion:no-preference){
  .galaxy-twinkle{animation:galaxy-twinkle 8s ease-in-out infinite;animation-delay:var(--phase)}
  @keyframes galaxy-twinkle{0%,100%{opacity:.85}47%{opacity:.35}}
}` : '';
  let state = seed;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  const fixed = value => value.toFixed(1);
  const count = Math.min(240, Math.round(width * height / 1150));
  const stars = Array.from({ length: count }, () => {
    const x = random() * width;
    const y = random() * height;
    const radius = .42 + random() ** 2 * .95;
    return `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${fixed(radius)}" opacity="${(.2 + .65 * random()).toFixed(2)}"/>`;
  });
  const flares = Array.from({ length: Math.ceil(count / 24) }, (_, index) => {
    const x = fixed((.12 + random() * .78) * width);
    const y = fixed((.1 + random() * .8) * height);
    return `<g transform="translate(${x} ${y})" opacity=".8" class="galaxy-twinkle" style="--phase:-${(index * 1.7).toFixed(1)}s">
      <path d="M-3.5 0h7M0-3.5v7" fill="none" stroke="var(--galaxy-flare)" stroke-width=".85" stroke-opacity=".62"/>
      <circle r="1.2" fill="var(--galaxy-flare)"/>
    </g>`;
  });
  const cloud = (name, x, y, rx, ry, tilt, opacity) =>
    `<ellipse rx="${width * rx}" ry="${height * ry}" fill="url(#galaxy-${name})" opacity="${opacity}" transform="translate(${width * x} ${height * y}) rotate(${tilt})"/>`;
  const glow = name => `<radialGradient id="galaxy-${name}">
      <stop stop-color="var(--cloud-${name})"/><stop offset=".53" stop-color="var(--cloud-${name})" stop-opacity=".44"/>
      <stop offset="1" stop-color="var(--cloud-${name})" stop-opacity="0"/>
    </radialGradient>`;

  return `<g id="galaxy-background" aria-hidden="true" pointer-events="none">
  <style>:root{${palette}}${darkMode}${animation}</style>
  <defs>
    <clipPath id="galaxy-clip"><rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${radius - 1}"/></clipPath>
    <linearGradient id="galaxy-sky" x2="100%" y2="100%">
      <stop stop-color="var(--sky-edge)"/><stop offset=".46" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--sky-edge)"/>
    </linearGradient>
    ${['violet', 'blue', 'ice'].map(glow).join('\n    ')}
  </defs>
  <g clip-path="url(#galaxy-clip)" opacity="${strength}">
    <rect width="${width}" height="${height}" fill="url(#galaxy-sky)"/>
    ${cloud('blue', .16, .14, .55, .81, -11, .59)}
    ${cloud('violet', .74, .46, .55, .86, -19, .94)}
    ${cloud('ice', .44, 1, .47, .71, -10, .64)}
    ${cloud('violet', .04, .84, .21, .43, 8, .48)}
    <g style="fill:var(--galaxy-star);opacity:var(--galaxy-star-opacity)">
      ${stars.join('\n      ')}
      ${flares.join('\n      ')}
    </g>
  </g>
</g>`;
}

module.exports = { galaxyBackground };
