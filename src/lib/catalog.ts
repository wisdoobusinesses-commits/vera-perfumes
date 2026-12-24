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
Tobacco Vanille|Tom Ford|u|gourmand`.split('\n').map((r) => r.split('|'));
export const genderOf = (name: string): Gender => (rows.find((r) => r[0] === name)?.[2] as Gender) ?? (['Miss Dior', 'Black Opium', 'Si', 'Angel', 'Delina'].includes(name) ? 'w' : ["L'Homme", 'Acqua di Giò', "Terre d'Hermès", 'Gentleman', 'Y'].includes(name) ? 'm' : 'u');
export const POPULAR = ['Coco Mademoiselle', 'Good Girl', 'La Vie Est Belle', 'Sauvage', 'Bleu de Chanel', 'Baccarat Rouge 540'];
export function withCatalog(db: Fragrance[]): Fragrance[] {
  const extra = rows.filter((r) => !db.some((f) => f.name === r[0])).map(([name, brand, , family], i) => ({
    id: 'c-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, brand, name_ar: name, brand_ar: brand, name_fr: name, family,
    description_en: `${name} by ${brand}, in the VERA bottle.`, description_ar: `عطر ${name} من ${brand} في قنينة فيرا.`, description_fr: `${name} de ${brand}, dans le flacon VERA.`,
    top_notes: '', heart_notes: '', base_notes: '', image_url: null, image_source: null, image_license: null, available: true, sort_order: 100 + i,
  }));
  return [...db, ...extra];
}
