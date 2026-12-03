import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { SEED_SPECS, type SeedSpec } from '../src/lib/seed-catalog.ts';

const execFileAsync = promisify(execFile);
const OUT_DIR = path.resolve(process.cwd(), 'public/images/garments');
const BASE_DIR = '/tmp/rail-base-cutouts';

interface CropRect {
  w: number;
  h: number;
  x: number;
  y: number;
}

interface SourceConfig {
  file: string;
  fuzz: string;
  crop?: CropRect;
  isSneaker?: boolean;
  isTrouser?: boolean;
  mode: 'floodfill' | 'gradient-matte';
  /** Sensitivity threshold for gradient-matte mode */
  colorDist?: number;
  /** Weight on wall illumination gradient compensation */
  edgeStop?: number;
}

const SOURCES: Record<SeedSpec['sourceKey'], SourceConfig> = {
  hoodie: {
    file: 'src/assets/images/real_boxy_hoodie_1796247898902.jpg',
    fuzz: '9%',
    mode: 'floodfill',
  },
  tshirt: {
    file: 'src/assets/images/real_cotton_tshirt_1796247898546.jpg',
    fuzz: '9%',
    mode: 'floodfill',
  },
  fatigue: {
    file: 'src/assets/images/real_fatigue_pants_1796247897946.jpg',
    fuzz: '9%',
    isTrouser: true,
    mode: 'floodfill',
  },
  denim: {
    file: 'src/assets/images/real_selvedge_jeans_1796247900434.jpg',
    fuzz: '9%',
    isTrouser: true,
    mode: 'floodfill',
  },
  'sneaker-leather': {
    file: 'src/assets/images/real_sneaker_leather_1796247899784.jpg',
    fuzz: '5.8%',
    isSneaker: true,
    mode: 'gradient-matte',
    colorDist: 16,
    edgeStop: 15,
  },
  'sneaker-runner': {
    file: 'src/assets/images/real_sneaker_runner_1796247900631.jpg',
    fuzz: '7%',
    isSneaker: true,
    mode: 'floodfill',
  },
  'sneaker-nike': {
    file: 'src/assets/images/real_sneaker_nike_1796250034761.jpg',
    fuzz: '7.5%',
    isSneaker: true,
    mode: 'floodfill',
  },
  'sneaker-tn': {
    file: 'src/assets/images/real_sneaker_tn_1796250034170.jpg',
    fuzz: '7.5%',
    isSneaker: true,
    mode: 'floodfill',
  },
  'sneaker-jordan': {
    file: 'src/assets/images/real_sneaker_jordan_1796250035286.jpg',
    fuzz: '7.5%',
    isSneaker: true,
    mode: 'floodfill',
  },
  'sneaker-adidas': {
    file: 'src/assets/images/real_sneaker_adidas_1796250035856.jpg',
    fuzz: '7.5%',
    isSneaker: true,
    mode: 'floodfill',
  },
  overcoat: {
    file: 'src/assets/images/garment_wool_overcoat_1796246539509.jpg',
    fuzz: '11%',
    crop: { w: 580, h: 600, x: 310, y: 200 },
    mode: 'floodfill',
  },
  parka: {
    file: 'src/assets/images/garment_shell_parka_1796246538958.jpg',
    fuzz: '11%',
    crop: { w: 740, h: 672, x: 230, y: 128 },
    mode: 'floodfill',
  },
  pleated: {
    file: 'src/assets/images/garment_pleated_trouser_1796246539690.jpg',
    fuzz: '14%',
    crop: { w: 500, h: 608, x: 350, y: 174 },
    isTrouser: true,
    mode: 'floodfill',
  },
  knit: {
    file: 'src/assets/images/garment_merino_knit_1796246539644.jpg',
    fuzz: '6%',
    crop: { w: 660, h: 615, x: 270, y: 196 },
    mode: 'gradient-matte',
    colorDist: 30,
    edgeStop: 8,
  },
  chore: {
    file: 'src/assets/images/garment_chore_jacket_1796246539795.jpg',
    fuzz: '6%',
    crop: { w: 740, h: 636, x: 230, y: 160 },
    mode: 'gradient-matte',
    colorDist: 14,
    edgeStop: 7.5,
  },
  overshirt: {
    file: 'src/assets/images/garment_chore_jacket_1796246539795.jpg',
    fuzz: '6%',
    crop: { w: 740, h: 636, x: 230, y: 160 },
    mode: 'gradient-matte',
    colorDist: 14,
    edgeStop: 7.5,
  },
};

function getToneArgs(tone: string): string[] {
  switch (tone) {
    case 'charcoal':
      return ['-modulate', '52,18,100', '-brightness-contrast', '-4x8'];
    case 'navy':
      return [
        '-modulate',
        '62,45,100',
        '-fill',
        '#1f324d',
        '-tint',
        '82',
        '-brightness-contrast',
        '-4x8',
      ];
    case 'olive':
      return ['-modulate', '72,55,100', '-fill', '#566146', '-tint', '85'];
    case 'espresso':
      return ['-modulate', '56,48,100', '-fill', '#4c3629', '-tint', '88'];
    case 'tobacco':
      return ['-modulate', '76,65,100', '-fill', '#8c623d', '-tint', '82'];
    case 'rust':
      return ['-modulate', '68,72,100', '-fill', '#914c3a', '-tint', '88'];
    case 'bone':
      return ['-modulate', '142,22,100', '-brightness-contrast', '12x-6'];
    case 'natural':
    default:
      return [];
  }
}

function parsePpm(buf: Buffer): { w: number; h: number; data: Uint8Array } {
  let pos = 0;
  const nextToken = (): string => {
    while (pos < buf.length) {
      const ch = buf[pos];
      if (ch === 35) {
        while (pos < buf.length && buf[pos] !== 10) pos++;
        continue;
      }
      if (ch === 32 || ch === 10 || ch === 13 || ch === 9) {
        pos++;
        continue;
      }
      break;
    }
    const start = pos;
    while (pos < buf.length) {
      const ch = buf[pos];
      if (ch === 32 || ch === 10 || ch === 13 || ch === 9) break;
      pos++;
    }
    return buf.subarray(start, pos).toString('ascii');
  };

  const magic = nextToken();
  if (magic !== 'P6') throw new Error(`Expected P6 PPM, got ${magic}`);
  const w = Number(nextToken());
  const h = Number(nextToken());
  const maxVal = Number(nextToken());
  if (maxVal !== 255) throw new Error(`Expected 255 maxval, got ${maxVal}`);
  pos++; // skip single whitespace byte
  const data = new Uint8Array(buf.buffer, buf.byteOffset + pos, w * h * 3);
  return { w, h, data };
}

/**
 * Gradient-aware + edge-guarded perimeter floodfill in raw RGB.
 * Handles directional studio gradients (e.g. left-to-right lit paper backdrops)
 * and keeps delicate cream leather / wool knit silhouettes intact without
 * leaking through seam edges.
 */
async function buildGradientMatteMask(
  croppedPath: string,
  maskOutPath: string,
  colorDistThreshold: number,
  edgeStopThreshold: number
): Promise<void> {
  const { stdout } = await execFileAsync('convert', [croppedPath, '-depth', '8', 'ppm:-'], {
    encoding: 'buffer',
    maxBuffer: 32 * 1024 * 1024,
  });
  const { w, h, data } = parsePpm(stdout);

  // Sample average RGB across top/left/right border bands for bilinear lighting model
  const samplePatch = (x0: number, y0: number, x1: number, y1: number) => {
    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = (y * w + x) * 3;
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        n++;
      }
    }
    return [r / n, g / n, b / n];
  };

  const tl = samplePatch(2, 2, 16, 16);
  const tr = samplePatch(w - 17, 2, w - 3, 16);
  const bl = samplePatch(2, h - 17, 16, h - 3);
  const br = samplePatch(w - 17, h - 17, w - 3, h - 3);

  // Compute local gradient magnitude (simple 4-neighbor difference) to detect crisp edges
  const grad = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = (y * w + x) * 3;
      const idxL = idx - 3;
      const idxR = idx + 3;
      const idxU = idx - w * 3;
      const idxD = idx + w * 3;
      const gx =
        Math.abs(data[idxR] - data[idxL]) +
        Math.abs(data[idxR + 1] - data[idxL + 1]) +
        Math.abs(data[idxR + 2] - data[idxL + 2]);
      const gy =
        Math.abs(data[idxD] - data[idxU]) +
        Math.abs(data[idxD + 1] - data[idxU + 1]) +
        Math.abs(data[idxD + 2] - data[idxU + 2]);
      grad[y * w + x] = (gx + gy) / 6;
    }
  }

  const isBg = new Uint8Array(w * h);
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgPixel = (x: number, y: number, refIdx: number): boolean => {
    const p = y * w + x;
    const i = p * 3;
    const u = x / (w - 1);
    const v = y / (h - 1);
    const bgR =
      tl[0] * (1 - u) * (1 - v) +
      tr[0] * u * (1 - v) +
      bl[0] * (1 - u) * v +
      br[0] * u * v;
    const bgG =
      tl[1] * (1 - u) * (1 - v) +
      tr[1] * u * (1 - v) +
      bl[1] * (1 - u) * v +
      br[1] * u * v;
    const bgB =
      tl[2] * (1 - u) * (1 - v) +
      tr[2] * u * (1 - v) +
      bl[2] * (1 - u) * v +
      br[2] * u * v;

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const distPlane = Math.hypot(r - bgR, g - bgG, b - bgB);
    const refI = refIdx * 3;
    const distNeighbor = Math.hypot(
      r - data[refI],
      g - data[refI + 1],
      b - data[refI + 2]
    );

    if (grad[p] > edgeStopThreshold && distPlane > colorDistThreshold * 0.55) {
      return false;
    }
    return distPlane <= colorDistThreshold && distNeighbor <= 16;
  };

  // Seed along all outer perimeter edges (skip bottom-center for trousers handled separately)
  for (let x = 0; x < w; x++) {
    for (const y of [0, 1, h - 2, h - 1]) {
      const p = y * w + x;
      if (!visited[p]) {
        visited[p] = 1;
        isBg[p] = 1;
        queue[tail++] = p;
      }
    }
  }
  for (let y = 0; y < h; y++) {
    for (const x of [0, 1, w - 2, w - 1]) {
      const p = y * w + x;
      if (!visited[p]) {
        visited[p] = 1;
        isBg[p] = 1;
        queue[tail++] = p;
      }
    }
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;
    const neighbors = [
      x > 0 ? p - 1 : -1,
      x < w - 1 ? p + 1 : -1,
      y > 0 ? p - w : -1,
      y < h - 1 ? p + w : -1,
    ];
    for (const np of neighbors) {
      if (np < 0 || visited[np]) continue;
      visited[np] = 1;
      const nx = np % w;
      const ny = (np - nx) / w;
      if (isBgPixel(nx, ny, p)) {
        isBg[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  // Build foreground mask (255 = garment, 0 = background)
  const mask = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) {
    mask[p] = isBg[p] ? 0 : 255;
  }

  const header = Buffer.from(`P5\n${w} ${h}\n255\n`, 'ascii');
  fs.writeFileSync(maskOutPath, Buffer.concat([header, Buffer.from(mask)]));
}

async function buildBaseCutout(key: SeedSpec['sourceKey']): Promise<string> {
  const cfg = SOURCES[key];
  const croppedPass = path.join(BASE_DIR, `${key}-cropped.png`);
  const rawPass = path.join(BASE_DIR, `${key}-raw.png`);
  const maskPass = path.join(BASE_DIR, `${key}-mask.png`);
  const outPath = path.join(BASE_DIR, `${key}.png`);
  const box = cfg.isSneaker ? '560x420' : '560x680';

  if (cfg.crop) {
    const { w, h, x, y } = cfg.crop;
    await execFileAsync('convert', [
      cfg.file,
      '-crop',
      `${w}x${h}+${x}+${y}`,
      '+repage',
      croppedPass,
    ]);
  } else {
    fs.copyFileSync(cfg.file, croppedPass);
  }

  const { stdout: dimOut } = await execFileAsync('identify', [
    '-format',
    '%w %h',
    croppedPass,
  ]);
  const [cw, ch] = dimOut.trim().split(' ').map(Number);

  if (cfg.mode === 'gradient-matte') {
    const rawPgm = path.join(BASE_DIR, `${key}-rawmask.pgm`);
    await buildGradientMatteMask(
      croppedPass,
      rawPgm,
      cfg.colorDist ?? 18,
      cfg.edgeStop ?? 12
    );
    await execFileAsync('convert', [
      rawPgm,
      '-define',
      'connected-components:area-threshold=1200',
      '-define',
      'connected-components:mean-color=true',
      '-connected-components',
      '4',
      '-threshold',
      '50%',
      '-blur',
      '0x0.7',
      '-level',
      '20%,90%',
      maskPass,
    ]);
    await execFileAsync('convert', [
      croppedPass,
      '(',
      maskPass,
      '-colorspace',
      'sRGB',
      '-alpha',
      'off',
      ')',
      '-compose',
      'CopyOpacity',
      '-composite',
      '-compose',
      'Over',
      '-trim',
      '+repage',
      '-resize',
      box,
      '-gravity',
      'center',
      '-background',
      'none',
      '-extent',
      box,
      '-type',
      'TrueColorAlpha',
      '-define',
      'png:color-type=6',
      outPath,
    ]);
    return outPath;
  }

  // Standard clean ImageMagick corner-floodfill mode
  const floodArgs = [
    croppedPass,
    '-alpha',
    'set',
    '-fuzz',
    cfg.fuzz,
    '-fill',
    'none',
    '-draw',
    'color 2,2 floodfill',
    '-draw',
    `color ${cw - 3},2 floodfill`,
    '-draw',
    `color 2,${ch - 3} floodfill`,
    '-draw',
    `color ${cw - 3},${ch - 3} floodfill`,
  ];

  // Clear interior V-gap between pant legs on trousers
  if (cfg.isTrouser) {
    floodArgs.push(
      '-draw',
      `color ${Math.floor(cw / 2)},${ch - 3} floodfill`,
      '-draw',
      `color ${Math.floor(cw / 2)},${Math.floor(ch * 0.75)} floodfill`
    );
  }

  floodArgs.push(rawPass);
  await execFileAsync('convert', floodArgs);

  await execFileAsync('convert', [
    rawPass,
    '-alpha',
    'extract',
    '-threshold',
    '30%',
    '-define',
    'connected-components:area-threshold=1200',
    '-define',
    'connected-components:mean-color=true',
    '-connected-components',
    '4',
    '-threshold',
    '20%',
    '-blur',
    '0x0.6',
    '-level',
    '18%,92%',
    maskPass,
  ]);

  await execFileAsync('convert', [
    rawPass,
    '(',
    maskPass,
    '-colorspace',
    'sRGB',
    '-alpha',
    'off',
    ')',
    '-compose',
    'CopyOpacity',
    '-composite',
    '-compose',
    'Over',
    '-trim',
    '+repage',
    '-resize',
    box,
    '-gravity',
    'center',
    '-background',
    'none',
    '-extent',
    box,
    '-type',
    'TrueColorAlpha',
    '-define',
    'png:color-type=6',
    outPath,
  ]);

  return outPath;
}

async function generateVariant(
  basePng: string,
  outPng: string,
  tone: string,
  view: 'front' | 'back'
): Promise<void> {
  const toneArgs = getToneArgs(tone);
  const args: string[] = [basePng];

  if (toneArgs.length > 0) {
    args.push('-channel', 'RGB', ...toneArgs, '+channel');
  }

  if (view === 'back') {
    args.push(
      '-flop',
      '-channel',
      'RGB',
      '-brightness-contrast',
      '-5x4',
      '+channel'
    );
  }

  args.push('-define', 'png:color-type=6', outPng);
  await execFileAsync('convert', args);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(BASE_DIR, { recursive: true });

  for (const file of fs.readdirSync(OUT_DIR)) {
    if (file.endsWith('.png')) {
      fs.unlinkSync(path.join(OUT_DIR, file));
    }
  }

  const baseKeys = Object.keys(SOURCES) as Array<SeedSpec['sourceKey']>;
  const baseMap = new Map<SeedSpec['sourceKey'], string>();
  await Promise.all(
    baseKeys.map(async (key) => {
      const png = await buildBaseCutout(key);
      baseMap.set(key, png);
    })
  );

  const jobs: Array<() => Promise<void>> = [];
  for (const spec of SEED_SPECS) {
    const basePng = baseMap.get(spec.sourceKey)!;
    for (let cIdx = 0; cIdx < spec.colors.length; cIdx++) {
      const color = spec.colors[cIdx];
      const suffix = cIdx === 0 ? '' : `-c${cIdx + 1}`;
      for (const view of ['front', 'back'] as const) {
        const outPng = path.join(OUT_DIR, `${spec.slug}${suffix}-${view}.png`);
        jobs.push(() => generateVariant(basePng, outPng, color.tone, view));
      }
    }
  }

  const CONCURRENCY = 12;
  for (let i = 0; i < jobs.length; i += CONCURRENCY) {
    await Promise.all(jobs.slice(i, i + CONCURRENCY).map((fn) => fn()));
  }

  fs.rmSync(BASE_DIR, { recursive: true, force: true });
  console.log(`Generated ${jobs.length} clean photorealistic transparent PNGs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
