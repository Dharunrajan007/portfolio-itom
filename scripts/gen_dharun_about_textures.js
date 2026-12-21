/**
 * Generates the hand-drawn About-room textures: skill balloons, journey
 * islands and award certificates.
 *
 * Run with: node scripts/gen_dharun_about_textures.js
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const DIR = 'public/textures/about';
const INK = '#1f1d1a';
const SKETCH_FONT = "'Comic Sans MS','Segoe Print','Bradley Hand',cursive,sans-serif";

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function emit(svg, name, w, h) {
    const img = sharp(Buffer.from(svg)).resize(w, h, { fit: 'fill' });
    await img.clone().webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(DIR, `${name}.webp`));
    await img
        .clone()
        .modulate({ saturation: 1.2, brightness: 1.02 })
        .tint('#fff3df')
        .blur(0.8)
        .webp({ quality: 90, alphaQuality: 100 })
        .toFile(path.join(DIR, `${name}_painted.webp`));
    console.log('  ', name);
}

// ───────────────────────────── Balloons (512x1024) ───────────────────────────

function balloonSvg(label) {
    const W = 512, H = 1024;
    const cx = 256, cy = 300, rx = 200, ry = 250;
    // split a two-word label onto two lines so it fits the balloon face
    const parts = label.includes(' ') ? label.split(' ') : [label];
    const size = Math.min(78, Math.floor(620 / Math.max(...parts.map((p) => p.length))));
    const startY = cy - (parts.length - 1) * (size * 0.65);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <!-- balloon body -->
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="9"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx - 22}" ry="${ry - 22}" fill="none" stroke="${INK}" stroke-width="3" opacity="0.3"/>
  <!-- highlight -->
  <path d="M ${cx - 120},${cy - 130} Q ${cx - 150},${cy - 40} ${cx - 118},${cy + 40}" fill="none" stroke="${INK}" stroke-width="5" opacity="0.35" stroke-linecap="round"/>
  <!-- knot -->
  <path d="M ${cx - 26},${cy + ry - 4} L ${cx - 14},${cy + ry + 42} L ${cx + 14},${cy + ry + 42} L ${cx + 26},${cy + ry - 4}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
  <!-- curly string -->
  <path d="M ${cx},${cy + ry + 42} C ${cx + 90},${cy + ry + 150} ${cx - 110},${cy + ry + 250} ${cx + 30},${cy + ry + 360} C ${cx + 140},${cy + ry + 450} ${cx - 60},${cy + ry + 500} ${cx + 60},${cy + ry + 600}"
        fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <!-- label -->
  ${parts.map((p, i) => `<text x="${cx}" y="${startY + i * size * 1.3 + size / 3}" font-family="${SKETCH_FONT}" font-size="${size}" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(p)}</text>`).join('\n  ')}
</svg>`;
}

const BALLOONS = [
    ['python', 'Python'],
    ['sql', 'SQL'],
    ['powerbi', 'Power BI'],
    ['excel', 'Excel'],
    ['vite', 'Vite'],
    ['aitools', 'AI Tools'],
];

// ───────────────────────────── Islands (1372x686) ────────────────────────────

function islandSvg(word) {
    const W = 1372, H = 686;
    const size = word.length > 8 ? 78 : word.length > 5 ? 96 : 120;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <!-- word sitting on the island -->
  <text x="${W / 2}" y="130" font-family="${SKETCH_FONT}" font-size="${size}" font-weight="bold" fill="none" stroke="${INK}" stroke-width="7" text-anchor="middle" paint-order="stroke">${esc(word)}</text>

  <!-- grassy top -->
  <path d="M 300,232 Q 420,196 686,192 Q 960,196 1075,234 Q 1090,252 1050,258 L 322,258 Q 286,250 300,232 Z"
        fill="#ffffff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  ${Array.from({ length: 13 }, (_, i) => {
        const x = 330 + i * 58;
        const lean = i % 2 ? 1 : -1;
        return `<path d="M ${x},214 q ${6 * lean},-24 ${16 * lean},-40 M ${x + 22},218 q ${-5 * lean},-20 ${-12 * lean},-34" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    }).join('\n  ')}

  <!-- rock underside -->
  <path d="M 322,258 L 1050,258 Q 1010,352 908,398 Q 800,446 740,512 Q 700,556 686,610 Q 668,552 626,506 Q 560,438 456,392 Q 358,348 322,258 Z"
        fill="#ffffff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M 440,320 Q 520,366 486,424" fill="none" stroke="${INK}" stroke-width="4" opacity="0.45"/>
  <path d="M 860,318 Q 916,364 872,420" fill="none" stroke="${INK}" stroke-width="4" opacity="0.45"/>
  <path d="M 660,300 Q 700,352 664,404" fill="none" stroke="${INK}" stroke-width="4" opacity="0.35"/>

  <!-- hanging sign board (the 3D scene prints the date onto it) -->
  <path d="M 520,262 L 508,318 M 852,262 L 864,318" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M 476,318 L 896,312 L 900,406 L 480,412 Z" fill="#ffffff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>

  <!-- floating debris -->
  <path d="M 560,600 l 34,16 l -14,30 l -32,-14 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M 790,590 l 28,12 l -12,26 l -26,-12 Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M 686,646 l 22,10 l -10,20 l -20,-10 Z" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
</svg>`;
}

const ISLANDS = [
    ['studyisland', 'B.TECH'],
    ['workisland', 'WORK'],
];

// ───────────────────────── Award certificates (2048x1024) ────────────────────

function certificateSvg({ kicker, title, meta }) {
    const W = 2048, H = 1024;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="40" y="40" width="${W - 80}" height="${H - 80}" fill="#fbf9f4" stroke="${INK}" stroke-width="10" rx="18"/>
  <rect x="86" y="86" width="${W - 172}" height="${H - 172}" fill="none" stroke="${INK}" stroke-width="4" opacity="0.4" rx="12"/>
  <text x="${W / 2}" y="270" font-family="${SKETCH_FONT}" font-size="66" fill="#6b655c" text-anchor="middle">${esc(kicker)}</text>
  <text x="${W / 2}" y="460" font-family="${SKETCH_FONT}" font-size="104" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(title)}</text>
  <path d="M 500,530 Q ${W / 2},560 1548,530" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity="0.5"/>
  <text x="${W / 2}" y="660" font-family="${SKETCH_FONT}" font-size="60" fill="#6b655c" text-anchor="middle">${esc(meta)}</text>
  <!-- laurel -->
  <path d="M ${W / 2 - 240},790 Q ${W / 2},900 ${W / 2 + 240},790" fill="none" stroke="${INK}" stroke-width="6"/>
  ${Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        const x = W / 2 - 240 + t * 480;
        const y = 790 + Math.sin(Math.PI * t) * 96;
        return `<ellipse cx="${x}" cy="${y}" rx="22" ry="11" fill="none" stroke="${INK}" stroke-width="4" transform="rotate(${(t - 0.5) * 60} ${x} ${y})"/>`;
    }).join('\n  ')}
</svg>`;
}

const CERTS = [
    { file: 'cert_psgnexus', kicker: 'first place', title: 'Technical Quiz — PSG NEXUS', meta: 'PSG NEXUS Symposium' },
    { file: 'cert_hackathon', kicker: 'participant', title: '24-Hour Technical Hackathons', meta: '3+ events' },
    { file: 'cert_blank', kicker: 'certificate', title: 'Dharun Rajan M', meta: 'AI & Data Science' },
];

// ───────────────────────────── run ───────────────────────────────────────────

const run = async () => {
    fs.mkdirSync(DIR, { recursive: true });

    console.log('balloons:');
    for (const [file, label] of BALLOONS) await emit(balloonSvg(label), `${file}balon`, 512, 1024);

    console.log('islands:');
    for (const [file, word] of ISLANDS) await emit(islandSvg(word), file, 1372, 686);

    console.log('certificates:');
    for (const c of CERTS) await emit(certificateSvg(c), c.file, 2048, 1024);
};

run().catch((e) => { console.error(e); process.exit(1); });
