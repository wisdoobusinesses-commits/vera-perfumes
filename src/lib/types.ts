export type Lang = 'ar' | 'en' | 'fr';

export interface Fragrance {
  id: string;
  name: string;
  brand: string;
  name_ar: string;
  brand_ar: string;
  name_fr: string;
  family: string; // enum key
  description_en: string;
  description_ar: string;
  description_fr: string;
  top_notes: string;
  heart_notes: string;
  base_notes: string;
  image_url: string | null;
  image_source: string | null;
  image_license: string | null;
  available: boolean;
  sort_order: number;
}

export interface PriceConfig {
  price_50: number;
  price_100: number;
}

export type BottleSize = '50' | '100';

export interface CartItem {
  key: string; // fragranceId + size
  fragranceId: string;
  name: string;
  brand: string;
  size: BottleSize;
  quantity: number;
  unitPrice: number;
}

export interface Settings {
  whatsapp_number: string;
  price_50: number;
  price_100: number;
}

export const FAMILIES = [
  'floral',
  'woody',
  'oriental',
  'fresh',
  'citrus',
  'amber',
  'musk',
  'gourmand',
] as const;

export const familyLabel = (f: string, lang: Lang): string => {
  const labels: Record<string, Record<Lang, string>> = {
    floral: { ar: 'زهري', en: 'Floral', fr: 'Floral' },
    woody: { ar: 'خشبي', en: 'Woody', fr: 'Boisé' },
    oriental: { ar: 'شرقي', en: 'Oriental', fr: 'Oriental' },
    fresh: { ar: 'منعش', en: 'Fresh', fr: 'Frais' },
    citrus: { ar: 'حمضي', en: 'Citrus', fr: 'Agrumes' },
    amber: { ar: 'عنبري', en: 'Amber', fr: 'Ambré' },
    musk: { ar: 'مسكي', en: 'Musk', fr: 'Musqué' },
    gourmand: { ar: 'فاخر حلو', en: 'Gourmand', fr: 'Gourmand' },
  };
  return labels[f]?.[lang] ?? f;
};
