import garmentChoreJacketImg from '../assets/images/garment_chore_jacket_1796246539795.jpg';
import garmentMerinoKnitImg from '../assets/images/garment_merino_knit_1796246539644.jpg';
import garmentPleatedTrouserImg from '../assets/images/garment_pleated_trouser_1796246539690.jpg';
import garmentPoplinOvershirtImg from '../assets/images/garment_poplin_overshirt_1796246539947.jpg';
import garmentShellParkaImg from '../assets/images/garment_shell_parka_1796246538958.jpg';
import garmentWoolOvercoatImg from '../assets/images/garment_wool_overcoat_1796246539509.jpg';
import realBoxyHoodieImg from '../assets/images/real_boxy_hoodie_1796247898902.jpg';
import realCottonTshirtImg from '../assets/images/real_cotton_tshirt_1796247898546.jpg';
import realFatiguePantsImg from '../assets/images/real_fatigue_pants_1796247897946.jpg';
import realSelvedgeJeansImg from '../assets/images/real_selvedge_jeans_1796247900434.jpg';
import realSneakerAdidasImg from '../assets/images/real_sneaker_adidas_1796250035856.jpg';
import realSneakerJordanImg from '../assets/images/real_sneaker_jordan_1796250035286.jpg';
import realSneakerLeatherImg from '../assets/images/real_sneaker_leather_1796247899784.jpg';
import realSneakerNikeImg from '../assets/images/real_sneaker_nike_1796250034761.jpg';
import realSneakerRunnerImg from '../assets/images/real_sneaker_runner_1796247900631.jpg';
import realSneakerTnImg from '../assets/images/real_sneaker_tn_1796250034170.jpg';

export type GarmentCategory =
  | 'Hoodies'
  | 'T-Shirts'
  | 'Sweatshirts'
  | 'Jackets'
  | 'Pants'
  | 'Sneakers';

export type GarmentBadge = 'New' | 'Core' | 'Limited' | null;

export interface GarmentColor {
  name: string;
  hex: string;
  image?: string;
  backImage?: string;
}

export interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  category: GarmentCategory;
  priceCents: number;
  description: string;
  frontImage: string;
  backImage: string;
  imageWidth: number;
  imageHeight: number;
  colors: GarmentColor[];
  sizes: string[];
  badge: GarmentBadge;
  position: number;
  isSeed?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export const GARMENT_CATEGORIES: Array<'All' | GarmentCategory> = [
  'All',
  'Hoodies',
  'T-Shirts',
  'Sweatshirts',
  'Jackets',
  'Pants',
  'Sneakers',
];

export interface SeedSpec {
  slug: string;
  name: string;
  category: GarmentCategory;
  priceCents: number;
  badge: GarmentBadge;
  description: string;
  sizes: string[];
  sourceKey:
    | 'hoodie'
    | 'tshirt'
    | 'knit'
    | 'overcoat'
    | 'parka'
    | 'chore'
    | 'overshirt'
    | 'fatigue'
    | 'denim'
    | 'pleated'
    | 'sneaker-leather'
    | 'sneaker-runner'
    | 'sneaker-nike'
    | 'sneaker-tn'
    | 'sneaker-jordan'
    | 'sneaker-adidas';
  /** Modulate/tint preset for primary photo */
  tone: string;
  colors: Array<{ name: string; hex: string; tone: string }>;
}

export const SEED_SPECS: SeedSpec[] = [
  // === TOPS & OUTERWEAR (HOODIES, T-SHIRTS, SWEATSHIRTS, JACKETS) — 24 ITEMS ===
  {
    slug: 'oatmeal-boxy-hoodie',
    name: 'Heavyweight Boxy Hoodie',
    category: 'Hoodies',
    priceCents: 18500,
    badge: 'Core',
    description:
      '480 GSM dry-hand loopback cotton hoodie with a structured self-lined hood, tonal drawcords with metal tips, and deep kangaroo pocket.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'hoodie',
    tone: 'natural',
    colors: [
      { name: 'Heather Oatmeal', hex: '#d5cbb8', tone: 'natural' },
      { name: 'Washed Ink', hex: '#2e2c2a', tone: 'charcoal' },
      { name: 'Sage Moss', hex: '#5c6658', tone: 'olive' },
    ],
  },
  {
    slug: 'washed-charcoal-tee',
    name: '280 GSM Washed Atelier Tee',
    category: 'T-Shirts',
    priceCents: 7800,
    badge: 'Core',
    description:
      'Enzyme-washed heavyweight organic cotton jersey tee with a dense 1-inch ribbed collar and boxy architectural shoulder line.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'tshirt',
    tone: 'natural',
    colors: [
      { name: 'Washed Charcoal', hex: '#4a4a49', tone: 'natural' },
      { name: 'Bone Chalk', hex: '#e5ddd0', tone: 'bone' },
      { name: 'Deep Olive', hex: '#4e5645', tone: 'olive' },
    ],
  },
  {
    slug: 'archive-wool-overcoat',
    name: 'Double-Faced Wool Overcoat',
    category: 'Jackets',
    priceCents: 46000,
    badge: 'Core',
    description:
      'Unlined 420 GSM Italian virgin wool overcoat cut with a clean concealed fly placket, dropped shoulder, and blind-stitched seams.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'overcoat',
    tone: 'natural',
    colors: [
      { name: 'Charcoal', hex: '#383738', tone: 'natural' },
      { name: 'Espresso', hex: '#4b3b30', tone: 'espresso' },
      { name: 'Deep Navy', hex: '#242e3b', tone: 'navy' },
    ],
  },
  {
    slug: 'merino-rib-crewneck',
    name: 'Heavyweight Merino Rib Knit',
    category: 'Sweatshirts',
    priceCents: 22000,
    badge: 'Core',
    description:
      '7-gauge extra-fine merino wool crewneck knitted with saddle shoulders, lofty full-cardigan rib structure, and tubular trims.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'knit',
    tone: 'natural',
    colors: [
      { name: 'Heather Oat', hex: '#cabda7', tone: 'natural' },
      { name: 'Ink Black', hex: '#292827', tone: 'charcoal' },
      { name: 'Forest', hex: '#3d4b3f', tone: 'olive' },
    ],
  },
  {
    slug: 'kurashiki-chore-jacket',
    name: 'Kurashiki Canvas Chore Coat',
    category: 'Jackets',
    priceCents: 29500,
    badge: 'New',
    description:
      'Shuttle-loomed 380 GSM unbleached cotton bull denim chore coat featuring mitered patch pockets and matte corozo nut buttons.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'chore',
    tone: 'natural',
    colors: [
      { name: 'Raw Ecru', hex: '#e5dccb', tone: 'natural' },
      { name: 'Tobacco', hex: '#8b6343', tone: 'tobacco' },
      { name: 'Slate', hex: '#525658', tone: 'charcoal' },
    ],
  },
  {
    slug: 'storm-shell-parka',
    name: '3-Layer Technical Field Parka',
    category: 'Jackets',
    priceCents: 39000,
    badge: 'Limited',
    description:
      'Waterproof breathable 3-layer matte nylon shell parka engineered with micro-taped seams, storm flap, and articulated raglan sleeves.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'parka',
    tone: 'natural',
    colors: [
      { name: 'Sage Slate', hex: '#6a736b', tone: 'natural' },
      { name: 'Obsidian', hex: '#252627', tone: 'charcoal' },
      { name: 'Navy', hex: '#273240', tone: 'navy' },
    ],
  },
  {
    slug: 'poplin-atelier-overshirt',
    name: 'Boxy Organic Poplin Shirt',
    category: 'T-Shirts',
    priceCents: 16500,
    badge: 'New',
    description:
      'Crisp two-fold organic cotton poplin overshirt with concealed front placket, single-needle stitching, and straight layering hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'overshirt',
    tone: 'natural',
    colors: [
      { name: 'Bone White', hex: '#ede7dc', tone: 'natural' },
      { name: 'Chalk Blue', hex: '#9aaab8', tone: 'navy' },
      { name: 'Putty', hex: '#c8beae', tone: 'tobacco' },
    ],
  },
  {
    slug: 'ink-loopback-hoodie',
    name: 'Garment-Dyed Ink Hoodie',
    category: 'Hoodies',
    priceCents: 19000,
    badge: 'New',
    description:
      'Pigment-dyed 500 GSM French terry hoodie washed for subtle seam highs and lows with structured double-layer hood.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'hoodie',
    tone: 'charcoal',
    colors: [
      { name: 'Washed Ink', hex: '#2f2d2b', tone: 'charcoal' },
      { name: 'Heather Oatmeal', hex: '#d5cbb8', tone: 'natural' },
      { name: 'Rust Clay', hex: '#8e513e', tone: 'rust' },
    ],
  },
  {
    slug: 'moss-studio-hoodie',
    name: 'Pigment Moss Fleece Hoodie',
    category: 'Hoodies',
    priceCents: 19500,
    badge: null,
    description:
      'Relaxed drop-shoulder studio hoodie in muted botanical olive fleece with wide rib cuffs and antique silver eyelets.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'hoodie',
    tone: 'olive',
    colors: [
      { name: 'Botanical Moss', hex: '#5f685a', tone: 'olive' },
      { name: 'Deep Navy', hex: '#2b3646', tone: 'navy' },
      { name: 'Heather Oatmeal', hex: '#d5cbb8', tone: 'natural' },
    ],
  },
  {
    slug: 'navy-french-terry-crew',
    name: 'Deep Navy Merino Crewneck',
    category: 'Sweatshirts',
    priceCents: 21000,
    badge: 'New',
    description:
      'Dense 7-gauge merino wool sweater dyed in deep midnight navy with clean saddle shoulder seams and resilient rib cuffs.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'knit',
    tone: 'navy',
    colors: [
      { name: 'Midnight Navy', hex: '#283342', tone: 'navy' },
      { name: 'Heather Oat', hex: '#cabda7', tone: 'natural' },
      { name: 'Espresso', hex: '#4b3b30', tone: 'espresso' },
    ],
  },
  {
    slug: 'rust-heavyweight-hoodie',
    name: 'Terracotta Loopback Hoodie',
    category: 'Hoodies',
    priceCents: 18800,
    badge: 'Limited',
    description:
      'Earth-toned brushed fleece pullover hoodie cut with boxy chest proportions and double-needle straddle-stitched seams.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'hoodie',
    tone: 'rust',
    colors: [
      { name: 'Terracotta', hex: '#945644', tone: 'rust' },
      { name: 'Washed Ink', hex: '#2e2c2a', tone: 'charcoal' },
      { name: 'Heather Oatmeal', hex: '#d5cbb8', tone: 'natural' },
    ],
  },
  {
    slug: 'navy-atelier-tee',
    name: 'Indigo Dyed Heavy Tee',
    category: 'T-Shirts',
    priceCents: 8200,
    badge: null,
    description:
      'Substantial 280 GSM ring-spun cotton tee garment-dyed in indigo slate with reinforced taped collar and blind-stitched hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'tshirt',
    tone: 'navy',
    colors: [
      { name: 'Faded Indigo', hex: '#3e4d60', tone: 'navy' },
      { name: 'Washed Charcoal', hex: '#4a4a49', tone: 'natural' },
      { name: 'Rust Clay', hex: '#8f5240', tone: 'rust' },
    ],
  },
  {
    slug: 'charcoal-merino-crew',
    name: 'Charcoal Saddle Crewneck',
    category: 'Sweatshirts',
    priceCents: 21500,
    badge: 'Core',
    description:
      'Architectural ribbed sweater in charcoal wool yarn offering warm structured drape and breathable year-round regulation.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'knit',
    tone: 'charcoal',
    colors: [
      { name: 'Charcoal', hex: '#373533', tone: 'charcoal' },
      { name: 'Heather Oat', hex: '#cabda7', tone: 'natural' },
      { name: 'Sage Olive', hex: '#5e6658', tone: 'olive' },
    ],
  },
  {
    slug: 'tobacco-chore-coat',
    name: 'Tobacco Duck Chore Jacket',
    category: 'Jackets',
    priceCents: 30500,
    badge: 'New',
    description:
      'Heavy brushed cotton duck work coat in warm tobacco brown with triple-stitched seams and reinforced pocket corners.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'chore',
    tone: 'tobacco',
    colors: [
      { name: 'Tobacco', hex: '#875f40', tone: 'tobacco' },
      { name: 'Raw Ecru', hex: '#e5dccb', tone: 'natural' },
      { name: 'Obsidian', hex: '#2a2928', tone: 'charcoal' },
    ],
  },
  {
    slug: 'olive-heavy-tee',
    name: 'Olive Jersey Studio Tee',
    category: 'T-Shirts',
    priceCents: 7600,
    badge: null,
    description:
      'Dry-touch combed cotton t-shirt with relaxed sleeves, thick collar rib, and soft enzyme finish.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'tshirt',
    tone: 'olive',
    colors: [
      { name: 'Olive Drab', hex: '#555d4c', tone: 'olive' },
      { name: 'Washed Charcoal', hex: '#4a4a49', tone: 'natural' },
      { name: 'Bone', hex: '#e5ddd0', tone: 'bone' },
    ],
  },
  {
    slug: 'espresso-wool-overcoat',
    name: 'Espresso Melton Overcoat',
    category: 'Jackets',
    priceCents: 47000,
    badge: 'Limited',
    description:
      'Full-length tailored melton wool coat in rich espresso brown with horn buttons and deep welt pockets.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'overcoat',
    tone: 'espresso',
    colors: [
      { name: 'Espresso', hex: '#4b3b30', tone: 'espresso' },
      { name: 'Charcoal', hex: '#383738', tone: 'natural' },
      { name: 'Deep Navy', hex: '#242e3b', tone: 'navy' },
    ],
  },
  {
    slug: 'navy-shell-hoodie',
    name: 'Midnight Fleece Pullover',
    category: 'Hoodies',
    priceCents: 18500,
    badge: null,
    description:
      'Deep navy loopback cotton hoodie finished with tonal drawcords, brushed interior, and structured collar opening.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'hoodie',
    tone: 'navy',
    colors: [
      { name: 'Deep Navy', hex: '#2b3646', tone: 'navy' },
      { name: 'Heather Oatmeal', hex: '#d5cbb8', tone: 'natural' },
      { name: 'Washed Ink', hex: '#2e2c2a', tone: 'charcoal' },
    ],
  },
  {
    slug: 'olive-knit-sweatshirt',
    name: 'Forest Moss Rib Crewneck',
    category: 'Sweatshirts',
    priceCents: 20500,
    badge: null,
    description:
      'Midweight ribbed knit sweatshirt dyed in muted forest moss with seamless shoulder linking and double-rib hem.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'knit',
    tone: 'olive',
    colors: [
      { name: 'Forest Moss', hex: '#566050', tone: 'olive' },
      { name: 'Heather Oat', hex: '#cabda7', tone: 'natural' },
      { name: 'Rust', hex: '#8b4e3c', tone: 'rust' },
    ],
  },
  {
    slug: 'rust-jersey-tee',
    name: 'Clay Washed Cotton Tee',
    category: 'T-Shirts',
    priceCents: 7800,
    badge: 'New',
    description:
      'Sun-washed 280 GSM cotton tee in warm terracotta clay with vintage ribbed neckline and boxy drape.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    sourceKey: 'tshirt',
    tone: 'rust',
    colors: [
      { name: 'Clay Rust', hex: '#8f5240', tone: 'rust' },
      { name: 'Washed Charcoal', hex: '#4a4a49', tone: 'natural' },
      { name: 'Faded Indigo', hex: '#3e4d60', tone: 'navy' },
    ],
  },
  {
    slug: 'obsidian-storm-parka',
    name: 'Obsidian 3L Storm Parka',
    category: 'Jackets',
    priceCents: 39500,
    badge: 'Core',
    description:
      'Stealth matte obsidian waterproof shell parka featuring concealed AquaGuard chest zip and adjustable storm cuffs.',
    sizes: ['S', 'M', 'L', 'XL'],
    sourceKey: 'parka',
    tone: 'charcoal',
    colors: [
      { name: 'Obsidian', hex: '#262728', tone: 'charcoal' },
      { name: 'Sage Slate', hex: '#6a736b', tone: 'natural' },
      { name: 'Deep Navy', hex: '#273240', tone: 'navy' },
    ],
  },

  // === PANTS RAIL ("dyal srawl") — 8 ITEMS ===
  {
    slug: 'olive-fatigue-trouser',
    name: 'Wide Fatigue Twill Pant',
    category: 'Pants',
    priceCents: 21500,
    badge: 'Core',
    description:
      'Straight-wide military fatigue trouser in enzyme-washed olive cotton twill with utility patch pockets and rear buttoned flaps.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'fatigue',
    tone: 'natural',
    colors: [
      { name: 'Olive Drab', hex: '#565c43', tone: 'natural' },
      { name: 'Charcoal', hex: '#393734', tone: 'charcoal' },
      { name: 'Tobacco Khaki', hex: '#9c8363', tone: 'tobacco' },
    ],
  },
  {
    slug: 'raw-selvedge-denim',
    name: '13.5oz Straight Selvedge Jean',
    category: 'Pants',
    priceCents: 23500,
    badge: 'Core',
    description:
      'Mid-rise straight-leg Japanese selvedge denim jeans with contrast tobacco stitching, copper rivets, and chain-stitched hem.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'denim',
    tone: 'natural',
    colors: [
      { name: 'Raw Indigo', hex: '#2c394d', tone: 'natural' },
      { name: 'Washed Charcoal', hex: '#434344', tone: 'charcoal' },
      { name: 'Rinsed Black', hex: '#262628', tone: 'espresso' },
    ],
  },
  {
    slug: 'pleated-cavalry-trouser',
    name: 'Double-Pleated Wool Trouser',
    category: 'Pants',
    priceCents: 25500,
    badge: 'Core',
    description:
      'High-rise wide-leg tailored trouser cut from 290 GSM cavalry wool twill with deep forward pleats and crisp permanent press.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'pleated',
    tone: 'natural',
    colors: [
      { name: 'Obsidian', hex: '#232324', tone: 'natural' },
      { name: 'Warm Slate', hex: '#525254', tone: 'charcoal' },
      { name: 'Umber', hex: '#4d3e33', tone: 'espresso' },
    ],
  },
  {
    slug: 'khaki-fatigue-pant',
    name: 'Tobacco Twill Work Pant',
    category: 'Pants',
    priceCents: 21000,
    badge: 'New',
    description:
      'Relaxed workwear trouser crafted from brushed cotton twill in warm khaki tobacco with reinforced front patch pockets.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'fatigue',
    tone: 'tobacco',
    colors: [
      { name: 'Tobacco Khaki', hex: '#8f7253', tone: 'tobacco' },
      { name: 'Olive Drab', hex: '#565c43', tone: 'natural' },
      { name: 'Navy Slate', hex: '#34404e', tone: 'navy' },
    ],
  },
  {
    slug: 'charcoal-selvedge-jean',
    name: 'Washed Black Selvedge Jean',
    category: 'Pants',
    priceCents: 24000,
    badge: 'New',
    description:
      'Rope-dyed black selvedge denim gently stone-washed to reveal subtle vertical slub character and matte hardware.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'denim',
    tone: 'charcoal',
    colors: [
      { name: 'Washed Black', hex: '#38383a', tone: 'charcoal' },
      { name: 'Raw Indigo', hex: '#2c394d', tone: 'natural' },
      { name: 'Deep Olive', hex: '#4a5244', tone: 'olive' },
    ],
  },
  {
    slug: 'navy-fatigue-trouser',
    name: 'Ink Navy Fatigue Trouser',
    category: 'Pants',
    priceCents: 22000,
    badge: null,
    description:
      'Wide-cut cotton sateen utility pant dyed in deep navy ink with waist adjuster tabs and deep square front pockets.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'fatigue',
    tone: 'navy',
    colors: [
      { name: 'Ink Navy', hex: '#313d4d', tone: 'navy' },
      { name: 'Olive Drab', hex: '#565c43', tone: 'natural' },
      { name: 'Charcoal', hex: '#393734', tone: 'charcoal' },
    ],
  },
  {
    slug: 'charcoal-fatigue-pant',
    name: 'Slate Twill Field Pant',
    category: 'Pants',
    priceCents: 21500,
    badge: 'Limited',
    description:
      'Heavyweight slate charcoal twill trouser combining military utility pocketing with an easy full-length straight silhouette.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'fatigue',
    tone: 'charcoal',
    colors: [
      { name: 'Slate Charcoal', hex: '#434240', tone: 'charcoal' },
      { name: 'Olive Drab', hex: '#565c43', tone: 'natural' },
      { name: 'Tobacco', hex: '#8f7253', tone: 'tobacco' },
    ],
  },
  {
    slug: 'espresso-pleated-trouser',
    name: 'Umber Wool Dress Trouser',
    category: 'Pants',
    priceCents: 26500,
    badge: null,
    description:
      'Double-pleated tailored wool trouser in warm umber brown with cupro half-lining and extended tab closure.',
    sizes: ['28', '30', '32', '34', '36'],
    sourceKey: 'pleated',
    tone: 'espresso',
    colors: [
      { name: 'Umber Brown', hex: '#4d3e33', tone: 'espresso' },
      { name: 'Obsidian', hex: '#232324', tone: 'natural' },
      { name: 'Slate', hex: '#525254', tone: 'charcoal' },
    ],
  },

  // === SNEAKERS RAIL ("ltht spadri" — NIKE, TN, JORDAN, ADIDAS) — 10 ITEMS ===
  {
    slug: 'nike-dunk-low-obsidian',
    name: 'Nike Dunk Low Retro',
    category: 'Sneakers',
    priceCents: 13500,
    badge: 'Core',
    description:
      'Iconic Nike Dunk Low cut from full-grain tumbled obsidian and slate leather with perforated toebox, padded tongue, and grippy cupsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-nike',
    tone: 'natural',
    colors: [
      { name: 'Obsidian / Slate', hex: '#3e4246', tone: 'natural' },
      { name: 'Midnight Navy', hex: '#283649', tone: 'navy' },
      { name: 'Olive Grey', hex: '#586051', tone: 'olive' },
    ],
  },
  {
    slug: 'nike-air-max-plus-tn',
    name: 'Nike Air Max Plus TN',
    category: 'Sneakers',
    priceCents: 19500,
    badge: 'New',
    description:
      'Signature Nike TN silhouette featuring breathable mesh upper, glossy wave-molded TPU cage overlays, reflective heel tab, and visible Tuned Air pods.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-tn',
    tone: 'natural',
    colors: [
      { name: 'Graphite / Silver', hex: '#2b2c2e', tone: 'natural' },
      { name: 'Midnight Navy', hex: '#233144', tone: 'navy' },
      { name: 'Crimson Dusk', hex: '#6c3832', tone: 'rust' },
    ],
  },
  {
    slug: 'air-jordan-4-retro-slate',
    name: 'Air Jordan 4 Retro',
    category: 'Sneakers',
    priceCents: 24500,
    badge: 'Limited',
    description:
      'Heritage Air Jordan 4 crafted in matte slate nubuck and leather with signature molded wing eyelets, breathable netting panels, and visible heel Air.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-jordan',
    tone: 'natural',
    colors: [
      { name: 'Slate / Crimson', hex: '#4f5155', tone: 'natural' },
      { name: 'Charcoal Black', hex: '#28292b', tone: 'charcoal' },
      { name: 'Deep Navy', hex: '#2d394b', tone: 'navy' },
    ],
  },
  {
    slug: 'adidas-samba-classic-gum',
    name: 'Adidas Samba Classic',
    category: 'Sneakers',
    priceCents: 12000,
    badge: 'Core',
    description:
      'Timeless Adidas Samba terrace trainer with soft charcoal suede & full-grain leather upper, cream serrated three stripes, and natural gum rubber outsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-adidas',
    tone: 'natural',
    colors: [
      { name: 'Charcoal / Gum', hex: '#24272b', tone: 'natural' },
      { name: 'Forest Olive / Gum', hex: '#4a5543', tone: 'olive' },
      { name: 'Espresso / Gum', hex: '#4a382d', tone: 'espresso' },
    ],
  },
  {
    slug: 'nike-tn-midnight-navy',
    name: 'Nike Air Max Plus TN Navy',
    category: 'Sneakers',
    priceCents: 19800,
    badge: 'New',
    description:
      'Deep midnight navy edition of the Nike TN with gradient wave ribs, chrome mini-swoosh, and dual-chamber Tuned Air cushioning.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-tn',
    tone: 'navy',
    colors: [
      { name: 'Midnight Navy', hex: '#233144', tone: 'navy' },
      { name: 'Graphite / Silver', hex: '#2b2c2e', tone: 'natural' },
      { name: 'Deep Olive', hex: '#4e5645', tone: 'olive' },
    ],
  },
  {
    slug: 'air-jordan-4-obsidian',
    name: 'Air Jordan 4 Obsidian',
    category: 'Sneakers',
    priceCents: 25000,
    badge: 'Limited',
    description:
      'Stealth charcoal obsidian take on the Air Jordan 4 featuring tonal matte TPU wings, heritage Jumpman flight tongue patch, and sculpted polyurethane sole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-jordan',
    tone: 'charcoal',
    colors: [
      { name: 'Obsidian Black', hex: '#262729', tone: 'charcoal' },
      { name: 'Slate / Crimson', hex: '#4f5155', tone: 'natural' },
      { name: 'Umber Earth', hex: '#524034', tone: 'espresso' },
    ],
  },
  {
    slug: 'adidas-samba-olive-suede',
    name: 'Adidas Samba Suede Olive',
    category: 'Sneakers',
    priceCents: 12500,
    badge: 'New',
    description:
      'Botanical olive suede edition of the Adidas Samba accented with off-white serrated leather stripes, gold side branding, and gum cupsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-adidas',
    tone: 'olive',
    colors: [
      { name: 'Olive / Cream', hex: '#505a48', tone: 'olive' },
      { name: 'Charcoal / Gum', hex: '#24272b', tone: 'natural' },
      { name: 'Deep Navy', hex: '#2d3b4d', tone: 'navy' },
    ],
  },
  {
    slug: 'nike-dunk-low-navy',
    name: 'Nike Dunk Low Midnight',
    category: 'Sneakers',
    priceCents: 14000,
    badge: null,
    description:
      'College-inspired Nike Dunk Low finished in deep navy tumbled leather over crisp tonal panels and low-profile pivot-circle outsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-nike',
    tone: 'navy',
    colors: [
      { name: 'Midnight Navy', hex: '#29374a', tone: 'navy' },
      { name: 'Obsidian / Slate', hex: '#3e4246', tone: 'natural' },
      { name: 'Tobacco Tan', hex: '#8b6343', tone: 'tobacco' },
    ],
  },
  {
    slug: 'court-leather-gum-sneaker',
    name: 'Court Leather & Gum Trainer',
    category: 'Sneakers',
    priceCents: 21000,
    badge: 'Core',
    description:
      'Full-grain tumbled calfskin low-top court sneaker trimmed with beige split-suede overlays on a natural honey gum cupsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-leather',
    tone: 'natural',
    colors: [
      { name: 'Cream / Gum', hex: '#e6dfd1', tone: 'natural' },
      { name: 'Chalk / Olive', hex: '#6c7361', tone: 'olive' },
      { name: 'Slate / Gum', hex: '#4d5257', tone: 'charcoal' },
    ],
  },
  {
    slug: 'suede-mesh-runner',
    name: 'Archive Suede & Mesh Runner',
    category: 'Sneakers',
    priceCents: 23500,
    badge: 'Core',
    description:
      'Retro technical runner crafted from rough-out charcoal pigskin suede, breathable ivory open mesh, and dual-density EVA midsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-runner',
    tone: 'natural',
    colors: [
      { name: 'Charcoal / Cream', hex: '#545351', tone: 'natural' },
      { name: 'Navy / Stone', hex: '#2d394b', tone: 'navy' },
      { name: 'Olive / Oat', hex: '#5d6552', tone: 'olive' },
    ],
  },
  {
    slug: 'navy-suede-runner',
    name: 'Indigo Suede Trail Runner',
    category: 'Sneakers',
    priceCents: 24000,
    badge: 'New',
    description:
      'Deep indigo-dyed suede and off-white mesh runner with reinforced heel stabilizer and high-traction lugged outsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-runner',
    tone: 'navy',
    colors: [
      { name: 'Indigo / Cream', hex: '#2e3c50', tone: 'navy' },
      { name: 'Charcoal / Cream', hex: '#545351', tone: 'natural' },
      { name: 'Rust / Sand', hex: '#8b5140', tone: 'rust' },
    ],
  },
  {
    slug: 'sand-court-trainer',
    name: 'Warm Sand Indoor Trainer',
    category: 'Sneakers',
    priceCents: 21500,
    badge: 'New',
    description:
      'Minimalist indoor terrace trainer in warm sandstone suede and calf leather lining with waxed flat cotton laces.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-leather',
    tone: 'tobacco',
    colors: [
      { name: 'Warm Sand / Gum', hex: '#c8b496', tone: 'tobacco' },
      { name: 'Cream / Gum', hex: '#e6dfd1', tone: 'natural' },
      { name: 'Espresso / Gum', hex: '#4f3e32', tone: 'espresso' },
    ],
  },
  {
    slug: 'olive-mesh-runner',
    name: 'Sage Suede Studio Runner',
    category: 'Sneakers',
    priceCents: 23500,
    badge: 'Limited',
    description:
      'Botanical sage suede runner paired with tonal woven laces, cushioned OrthoLite footbed, and sculpted vintage midsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-runner',
    tone: 'olive',
    colors: [
      { name: 'Sage / Ivory', hex: '#5f6755', tone: 'olive' },
      { name: 'Charcoal / Cream', hex: '#545351', tone: 'natural' },
      { name: 'Navy / Stone', hex: '#2d394b', tone: 'navy' },
    ],
  },
  {
    slug: 'espresso-gum-court',
    name: 'Espresso Leather Low Sneaker',
    category: 'Sneakers',
    priceCents: 22500,
    badge: null,
    description:
      'Rich espresso-toned leather court shoe with stitched cupsole construction and supple unbleached leather heel tab.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-leather',
    tone: 'espresso',
    colors: [
      { name: 'Espresso / Gum', hex: '#534135', tone: 'espresso' },
      { name: 'Cream / Gum', hex: '#e6dfd1', tone: 'natural' },
      { name: 'Slate', hex: '#4d5257', tone: 'charcoal' },
    ],
  },
  {
    slug: 'rust-suede-runner',
    name: 'Terracotta Suede Runner',
    category: 'Sneakers',
    priceCents: 24500,
    badge: 'Limited',
    description:
      'Sun-baked terracotta suede runner accented with cream mesh panels and durable carbon-rubber waffle tread.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-runner',
    tone: 'rust',
    colors: [
      { name: 'Terracotta / Cream', hex: '#8f5240', tone: 'rust' },
      { name: 'Charcoal / Cream', hex: '#545351', tone: 'natural' },
      { name: 'Olive / Oat', hex: '#5d6552', tone: 'olive' },
    ],
  },
  {
    slug: 'slate-court-sneaker',
    name: 'Slate Leather Gum Trainer',
    category: 'Sneakers',
    priceCents: 21500,
    badge: null,
    description:
      'Understated slate-grey grained leather sneaker balanced by a low-profile vintage gum outsole.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    sourceKey: 'sneaker-leather',
    tone: 'charcoal',
    colors: [
      { name: 'Slate / Gum', hex: '#555759', tone: 'charcoal' },
      { name: 'Cream / Gum', hex: '#e6dfd1', tone: 'natural' },
      { name: 'Warm Sand', hex: '#c8b496', tone: 'tobacco' },
    ],
  },
];

export const SOURCE_IMAGE_MAP: Record<SeedSpec['sourceKey'], string> = {
  hoodie: realBoxyHoodieImg,
  tshirt: realCottonTshirtImg,
  knit: garmentMerinoKnitImg,
  overcoat: garmentWoolOvercoatImg,
  chore: garmentChoreJacketImg,
  parka: garmentShellParkaImg,
  overshirt: garmentPoplinOvershirtImg,
  fatigue: realFatiguePantsImg,
  denim: realSelvedgeJeansImg,
  pleated: garmentPleatedTrouserImg,
  'sneaker-adidas': realSneakerAdidasImg,
  'sneaker-jordan': realSneakerJordanImg,
  'sneaker-leather': realSneakerLeatherImg,
  'sneaker-nike': realSneakerNikeImg,
  'sneaker-runner': realSneakerRunnerImg,
  'sneaker-tn': realSneakerTnImg,
};

export const FALLBACK_PRODUCT_IMAGE = realBoxyHoodieImg;

export const SEED_PRODUCTS: ProductRecord[] = SEED_SPECS.map((spec, idx) => {
  const isSneaker = spec.category === 'Sneakers';
  const mappedImage = SOURCE_IMAGE_MAP[spec.sourceKey] || FALLBACK_PRODUCT_IMAGE;
  return {
    id: `seed-${spec.slug}`,
    slug: spec.slug,
    name: spec.name,
    category: spec.category,
    priceCents: spec.priceCents,
    description: spec.description,
    frontImage: mappedImage,
    backImage: mappedImage,
    imageWidth: 560,
    imageHeight: isSneaker ? 420 : 680,
    colors: spec.colors.map((c) => ({
      name: c.name,
      hex: c.hex,
      image: mappedImage,
      backImage: mappedImage,
    })),
    sizes: spec.sizes,
    badge: spec.badge,
    position: idx + 1,
    isSeed: true,
  };
});

export function handleProductImageError(event: {
  currentTarget: HTMLImageElement;
}): void {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.src = FALLBACK_PRODUCT_IMAGE;
}

export function formatUsd(priceCents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceCents / 100);
}
