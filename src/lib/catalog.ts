import bottle from '../assets/vera-bottle.jpg';
import type { Fragrance } from './types';
export type Gender = 'w' | 'm' | 'u';
const rows = `Coco Mademoiselle|Chanel|w|amber
Libre|Yves Saint Laurent|w|floral
Poison|Dior|w|oriental
Good Girl|Carolina Herrera|w|oriental
La Vie Est Belle|Lancôme|w|gourmand
Flora|Gucci|w|floral
My Way|Armani|w|floral
Her|Burberry|w|gourmand
J'adore|Dior|w|floral
Paradoxe|Prada|w|floral
Sauvage|Dior|m|fresh
Bleu de Chanel|Chanel|m|woody
Aventus|Creed|m|fresh
Oud Wood|Tom Ford|u|woody
Eros|Versace|m|fresh
Baccarat Rouge 540|Maison Francis Kurkdjian|u|amber
Oud Satin Mood|Maison Francis Kurkdjian|u|oriental
Santal 33|Le Labo|u|woody
Tobacco Vanille|Tom Ford|u|gourmand
Chance Eau Tendre|Chanel|w|floral
Chanel N°5|Chanel|w|floral
Hypnotic Poison|Dior|w|gourmand
Mon Paris|Yves Saint Laurent|w|floral
Idôle|Lancôme|w|floral
Bright Crystal|Versace|w|fresh
Bloom|Gucci|w|floral
Scandal|Jean Paul Gaultier|w|gourmand
Olympéa|Paco Rabanne|w|amber
Light Blue|Dolce & Gabbana|w|fresh
1 Million|Paco Rabanne|m|amber
Invictus|Paco Rabanne|m|fresh
Le Male|Jean Paul Gaultier|m|amber
The One|Dolce & Gabbana|m|woody
Boss Bottled|Hugo Boss|m|woody
Dior Homme|Dior|m|woody
Allure Homme Sport|Chanel|m|fresh
Spicebomb|Viktor&Rolf|m|oriental
Lost Cherry|Tom Ford|u|gourmand
Ombré Leather|Tom Ford|u|woody
Black Orchid|Tom Ford|u|oriental
Another 13|Le Labo|u|woody
Gypsy Water|Byredo|u|woody
Wood Sage & Sea Salt|Jo Malone|u|fresh`.split('\n').map((r) => r.split('|'));
export const genderOf = (name: string): Gender => (rows.find((r) => r[0] === name)?.[2] as Gender) ?? (['Miss Dior', 'Black Opium', 'Si', 'Angel', 'Delina'].includes(name) ? 'w' : ["L'Homme", 'Acqua di Giò', "Terre d'Hermès", 'Gentleman', 'Y'].includes(name) ? 'm' : 'u');
export const POPULAR = ['Coco Mademoiselle', 'Good Girl', 'La Vie Est Belle', 'Sauvage', 'Bleu de Chanel', 'Baccarat Rouge 540'];
const UNITS = ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-sept', 'Dix-huit', 'Dix-neuf'];
function french(n: number): string {
  if (n < 20) return UNITS[n];
  if (n >= 70) return `N° ${n}`;
  const tens = ['', '', 'Vingt', 'Trente', 'Quarante', 'Cinquante', 'Soixante'][Math.floor(n / 10)];
  const u = n % 10;
  return u === 0 ? tens : u === 1 ? `${tens} et un` : `${tens}-${UNITS[u].toLowerCase()}`;
}
export function withCatalog(db: Fragrance[]): Fragrance[] {
  const extra = rows.filter((r) => !db.some((f) => f.name === r[0])).map(([name, brand, , family], i) => ({
    id: 'c-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, brand, name_ar: name, brand_ar: brand, name_fr: name, family,
    top_notes: '', heart_notes: '', base_notes: '', image_source: null, image_license: null, available: true, sort_order: 100 + i,
  } as unknown as Fragrance));
  return [...db, ...extra].map((f, n) => ({
    ...f,
    orig: f.name,
    vera: french(n + 1),
    image_url: bottle,
    description_ar: `عطر من تركيبتنا مستوحى من رائحة ${f.name}. ليس المنتج الأصلي.`,
    description_en: `Our own fragrance inspired by the scent of ${f.name}. Not the original product.`,
    description_fr: `Notre parfum inspiré de l'odeur de ${f.name}. Ce n'est pas le produit original.`,
  }));
}
