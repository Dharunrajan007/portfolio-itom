/**
 * Repaints the Studio door: removes the Instagram/TikTok/YouTube stickers
 * baked into the template texture and draws trophy / certificate / briefcase
 * icons instead, matching the room's achievements content.
 *
 * Sources public/textures/corridor/doors/drzwisocial*.webp (kept untouched)
 * and writes drzwiachievements*.webp next to them.
 *
 * Run with: node scripts/gen_dharun_studio_door.js
 */
import sharp from 'sharp';
import path from 'path';

const DIR = 'public/textures/corridor/doors';
const PANEL_BG = { r: 250, g: 250, b: 246 };
const INK = '#1f1d1a';

// Interior of the two door panels in the 1024x2048 source, minus a couple of
// pixels so the drawn panel borders survive.
const PANELS = [
    { left: 160, top: 104, width: 688, height: 896 },   // upper panel
    { left: 168, top: 1270, width: 688, height: 548 },  // lower panel
];

const trophy = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M -52,-78 L 52,-78 L 46,-16 Q 36,26 0,32 Q -36,26 -46,-16 Z"/>
    <path d="M -52,-64 Q -92,-60 -88,-30 Q -84,-2 -50,-8"/>
    <path d="M 52,-64 Q 92,-60 88,-30 Q 84,-2 50,-8"/>
    <path d="M 0,32 L 0,62"/>
    <path d="M -30,62 L 30,62 L 36,84 L -36,84 Z"/>
    <path d="M -22,-52 L 22,-52" opacity="0.45"/>
  </g>`;

const certificate = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M -86,-64 L 86,-64 L 86,44 L -86,44 Z"/>
    <path d="M -60,-34 L 34,-34 M -60,-8 L 60,-8 M -60,18 L 12,18" opacity="0.5" stroke-width="6"/>
    <circle cx="56" cy="30" r="24"/>
    <path d="M 44,52 L 38,94 L 56,82 L 74,94 L 68,52"/>
  </g>`;

const briefcase = (cx, cy, s) => `
  <g transform="translate(${cx} ${cy}) scale(${s})" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M -96,-34 L 96,-34 L 96,66 L -96,66 Z"/>
    <path d="M -34,-34 L -34,-62 L 34,-62 L 34,-34"/>
    <path d="M -96,10 L 96,10" opacity="0.6"/>
    <path d="M -16,2 L 16,2 L 16,22 L -16,22 Z"/>
  </g>`;

function overlaySvg() {
    // Coordinates are in the 1024x2048 texture space.
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="2048" viewBox="0 0 1024 2048">
  ${trophy(504, 330, 1.9)}
  ${certificate(504, 730, 1.55)}
  ${briefcase(512, 1540, 1.5)}
</svg>`;
}

async function repaint(srcName, outName) {
    const src = sharp(path.join(DIR, srcName));
    const meta = await src.metadata();

    // Scale the panel boxes if the painted variant has different dimensions.
    const sx = meta.width / 1024;
    const sy = meta.height / 2048;

    const patches = PANELS.map((p) => ({
        input: {
            create: {
                width: Math.round(p.width * sx),
                height: Math.round(p.height * sy),
                channels: 3,
                background: PANEL_BG,
            },
        },
        left: Math.round(p.left * sx),
        top: Math.round(p.top * sy),
    }));

    const icons = await sharp(Buffer.from(overlaySvg()))
        .resize(meta.width, meta.height, { fit: 'fill' })
        .png()
        .toBuffer();

    await src
        .composite([...patches, { input: icons, left: 0, top: 0 }])
        .webp({ quality: 92 })
        .toFile(path.join(DIR, outName));
    console.log('  ', outName, `${meta.width}x${meta.height}`);
}

const run = async () => {
    console.log('studio door:');
    await repaint('drzwisocial.webp', 'drzwiachievements.webp');
    await repaint('drzwisocial_painted.webp', 'drzwiachievements_painted.webp');
};

run().catch((e) => { console.error(e); process.exit(1); });
