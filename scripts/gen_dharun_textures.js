/**
 * Generates hand-drawn style placeholder textures for the gallery cards,
 * the studio "achievements" monitors and the tech-stack chips.
 *
 * Run once with: node scripts/gen_dharun_textures.js
 * Replace the generated gallery fronts with real screenshots when available.
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const GALLERY_DIR = 'public/textures/gallery';
const STUDIO_DIR = 'public/textures/studio';

const PAPER = '#f4f1e9';
const INK = '#1f1d1a';
const MUTED = '#6b655c';
const SKETCH_FONT = "'Comic Sans MS','Segoe Print','Bradley Hand',cursive,sans-serif";

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Greedy word wrap into at most `maxLines` lines of `maxChars`. */
function wrap(text, maxChars, maxLines) {
    const words = text.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
        if (!cur) { cur = w; continue; }
        if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
        else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
        lines.length = maxLines;
        lines[maxLines - 1] = lines[maxLines - 1].replace(/.{2}$/, '…');
    }
    return lines;
}

/** A slightly wobbly rectangle so borders don't read as machine-drawn. */
function sketchRect(x, y, w, h, wobble = 6) {
    const r = (n) => (Math.random() - 0.5) * wobble * 2 + n;
    return `M ${r(x)},${r(y)} L ${r(x + w)},${r(y)} L ${r(x + w)},${r(y + h)} L ${r(x)},${r(y + h)} Z`;
}

async function writeVariants(svg, baseName, dir, size) {
    const base = sharp(Buffer.from(svg)).resize(size.w, size.h, { fit: 'fill' });
    await base.clone().webp({ quality: 88 }).toFile(path.join(dir, `${baseName}.webp`));
    // "painted" variant: warmer, softer — matches the watercolour pass used on desktop
    await base
        .clone()
        .modulate({ saturation: 1.25, brightness: 1.03 })
        .tint('#fff4e2')
        .blur(1.2)
        .webp({ quality: 88 })
        .toFile(path.join(dir, `${baseName}_painted.webp`));
    console.log('  ', baseName);
}

// ───────────────────────────── Gallery cards (1024x2048) ─────────────────────

function galleryCardSvg({ title, subtitle, blurb, tags }) {
    const W = 1024, H = 2048;
    const titleLines = wrap(title, 13, 3);
    const blurbLines = wrap(blurb, 34, 6);
    const titleY = 320;

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <path d="${sketchRect(48, 48, W - 96, H - 96, 7)}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" opacity="0.85"/>
  <path d="${sketchRect(72, 72, W - 144, H - 144, 5)}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round" opacity="0.35"/>

  <text x="${W / 2}" y="190" font-family="${SKETCH_FONT}" font-size="46" fill="${MUTED}" text-anchor="middle">${esc(subtitle)}</text>
  <path d="M 300,225 Q ${W / 2},245 724,225" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>

  ${titleLines.map((l, i) => `<text x="${W / 2}" y="${titleY + i * 110}" font-family="${SKETCH_FONT}" font-size="96" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(l)}</text>`).join('\n  ')}

  <!-- sketchy browser window -->
  <g transform="translate(150, ${titleY + titleLines.length * 110 + 90})">
    <path d="${sketchRect(0, 0, 724, 520, 5)}" fill="#ffffff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" opacity="0.95"/>
    <path d="M 4,70 L 720,70" stroke="${INK}" stroke-width="4" opacity="0.6"/>
    <circle cx="48" cy="36" r="14" fill="none" stroke="${INK}" stroke-width="4"/>
    <circle cx="96" cy="36" r="14" fill="none" stroke="${INK}" stroke-width="4"/>
    <circle cx="144" cy="36" r="14" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M 60,140 L 500,146" stroke="${MUTED}" stroke-width="10" stroke-linecap="round" opacity="0.5"/>
    <path d="M 60,200 L 640,206" stroke="${MUTED}" stroke-width="10" stroke-linecap="round" opacity="0.35"/>
    <path d="M 60,250 L 420,256" stroke="${MUTED}" stroke-width="10" stroke-linecap="round" opacity="0.35"/>
    <path d="${sketchRect(60, 320, 260, 150, 4)}" fill="none" stroke="${INK}" stroke-width="4" opacity="0.55"/>
    <path d="${sketchRect(360, 320, 260, 150, 4)}" fill="none" stroke="${INK}" stroke-width="4" opacity="0.55"/>
    <path d="M 70,460 L 310,335" stroke="${INK}" stroke-width="3" opacity="0.4"/>
    <path d="M 370,460 L 610,335" stroke="${INK}" stroke-width="3" opacity="0.4"/>
  </g>

  ${blurbLines.map((l, i) => `<text x="${W / 2}" y="${titleY + titleLines.length * 110 + 700 + i * 60}" font-family="${SKETCH_FONT}" font-size="44" fill="${MUTED}" text-anchor="middle">${esc(l)}</text>`).join('\n  ')}

  ${tags.map((t, i) => {
        const cw = 60 + t.length * 24;
        const x = W / 2 - cw / 2;
        const y = 1700 + i * 100;
        return `<g><path d="${sketchRect(x, y, cw, 74, 4)}" fill="none" stroke="${INK}" stroke-width="4" opacity="0.7"/><text x="${W / 2}" y="${y + 50}" font-family="${SKETCH_FONT}" font-size="42" fill="${INK}" text-anchor="middle">${esc(t)}</text></g>`;
    }).join('\n  ')}
</svg>`;
}

const GALLERY_CARDS = [
    {
        file: 'cargotrade_front',
        title: 'CARGO & TRADE',
        subtitle: 'freelance — 2026',
        blurb: 'Business website and digital brand for a global sourcing, procurement and logistics company.',
        tags: ['responsive ui', 'seo + content'],
    },
    {
        file: 'signlanguage_front',
        title: 'SIGN LANGUAGE',
        subtitle: 'ai project',
        blurb: 'Real-time sign language translator with custom sign registration support.',
        tags: ['mediapipe', 'tensorflow + flask'],
    },
    {
        file: 'screensnap_front',
        title: 'SCREEN SNAP',
        subtitle: 'progressive web app',
        blurb: 'Organises screenshots automatically using share-sheet context and OCR keyword ranking.',
        tags: ['pwa', 'ocr'],
    },
    {
        file: 'dairytracker_front',
        title: 'DAIRY TRACKER',
        subtitle: 'data + dashboard',
        blurb: 'Daily dairy tracker with a decision-support dashboard, built from a real farm internship.',
        tags: ['javascript', 'dashboards'],
    },
    {
        file: 'ecosystem_front',
        title: 'ECOSYSTEM MODEL',
        subtitle: 'computational modeling',
        blurb: 'Platform for modelling ecosystem degradation scenarios and visualising the results.',
        tags: ['javascript', 'simulation'],
    },
    {
        file: 'multimedia_front',
        title: 'MULTIMEDIA LAB',
        subtitle: 'modeling platform',
        blurb: 'TypeScript platform for multimedia modelling experiments and interactive previews.',
        tags: ['typescript', 'web app'],
    },
];

// ───────────────────────── Studio achievement monitors (1024x512) ────────────

function monitorSvg({ kicker, title, meta }) {
    const W = 1024, H = 512;
    const titleLines = wrap(title, 26, 2);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <path d="${sketchRect(28, 28, W - 56, H - 56, 5)}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" opacity="0.8"/>
  <text x="${W / 2}" y="120" font-family="${SKETCH_FONT}" font-size="40" fill="${MUTED}" text-anchor="middle">${esc(kicker)}</text>
  ${titleLines.map((l, i) => `<text x="${W / 2}" y="${215 + i * 78}" font-family="${SKETCH_FONT}" font-size="60" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(l)}</text>`).join('\n  ')}
  <path d="M 220,${230 + titleLines.length * 78} Q ${W / 2},${248 + titleLines.length * 78} 804,${230 + titleLines.length * 78}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity="0.45"/>
  <text x="${W / 2}" y="${300 + titleLines.length * 78}" font-family="${SKETCH_FONT}" font-size="38" fill="${MUTED}" text-anchor="middle">${esc(meta)}</text>
</svg>`;
}

const MONITORS = [
    { file: 'monitorfront_powermove', kicker: 'internship', title: 'Power Move Solution', meta: 'Data Analyst & Web Dev • Bengaluru' },
    { file: 'monitorfront_kwontum', kicker: 'internship', title: 'Kwontum', meta: 'Application Developer • Bengaluru' },
    { file: 'monitorfront_greendrive', kicker: 'internship', title: 'Green Drive Mobility', meta: 'Data Analyst • Bengaluru' },
    { file: 'monitorfront_btech', kicker: 'education', title: 'B.Tech AI & Data Science', meta: 'Mahendra Institutions • GPA 8.49' },
    { file: 'monitorfront_hsc', kicker: 'education', title: 'Higher Secondary (12th)', meta: 'Thaai Matric Higher Sec. School' },
    { file: 'monitorfront_hackerrank', kicker: 'challenge', title: '25 Days of Python', meta: 'HackerRank • completed' },
    { file: 'monitorfront_cargobrand', kicker: 'freelance', title: 'Cargo & Trade — Brand & Site', meta: 'Website, content, lead generation' },
    { file: 'monitorfront_cargosocial', kicker: 'freelance', title: 'Cargo & Trade — Social', meta: 'LinkedIn, Instagram, Facebook • B2B' },
];

// ───────────────────────── Tech chips (128x128) ──────────────────────────────

function chipSvg(label) {
    const S = 128;
    const size = label.length > 6 ? 22 : label.length > 4 ? 28 : 34;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
  <path d="${sketchRect(8, 8, S - 16, S - 16, 2)}" fill="${PAPER}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <text x="${S / 2}" y="${S / 2 + size / 3}" font-family="${SKETCH_FONT}" font-size="${size}" font-weight="bold" fill="${INK}" text-anchor="middle">${esc(label)}</text>
</svg>`;
}

const CHIPS = ['python', 'flask', 'tf', 'ts', 'vite', 'sql', 'powerbi', 'excel', 'pwa', 'ocr'];

// ───────────────────────── run ───────────────────────────────────────────────

const run = async () => {
    for (const d of [GALLERY_DIR, STUDIO_DIR]) fs.mkdirSync(d, { recursive: true });

    console.log('gallery cards:');
    for (const c of GALLERY_CARDS) {
        await writeVariants(galleryCardSvg(c), c.file, GALLERY_DIR, { w: 1024, h: 2048 });
    }

    console.log('studio monitors:');
    for (const m of MONITORS) {
        await writeVariants(monitorSvg(m), m.file, STUDIO_DIR, { w: 1024, h: 512 });
    }

    console.log('tech chips:');
    for (const c of CHIPS) {
        await writeVariants(chipSvg(c), `${c}logo`, GALLERY_DIR, { w: 128, h: 128 });
    }
};

run().catch((e) => { console.error(e); process.exit(1); });
