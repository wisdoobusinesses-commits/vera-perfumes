import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Check, ArrowLeft } from 'lucide-react';
import { BottleScene } from '@/three/BottleScene';
import { useLang } from '@/lib/useLang';
import { tr } from '@/lib/i18n';
import { useFragrances, useSettings } from '@/lib/data';
import { useCart } from '@/store/cart';
import { familyLabel } from '@/lib/types';
import type { BottleSize } from '@/lib/types';

const dict = {
  title: { ar: 'خصّص قنينتك', en: 'Customize Your Bottle', fr: 'Personnalisez Votre Flacon' },
  rotate: { ar: 'اسحب لتدوير القنينة', en: 'Drag to rotate the bottle', fr: 'Glissez pour tourner le flacon' },
  size: { ar: 'الحجم', en: 'Size', fr: 'Taille' },
  qty: { ar: 'الكمية', en: 'Quantity', fr: 'Quantité' },
  unitPrice: { ar: 'سعر الوحدة', en: 'Unit Price', fr: 'Prix Unitaire' },
  subtotal: { ar: 'المجموع الفرعي', en: 'Subtotal', fr: 'Sous-total' },
  add: { ar: 'أضف إلى السلة', en: 'Add to Cart', fr: 'Ajouter au Panier' },
  added: { ar: 'تمت الإضافة إلى السلة', en: 'Added to cart', fr: 'Ajouté au panier' },
  samplePrices: {
    ar: 'أسعار مؤقتة للعرض فقط — ستُضبط الأسعار النهائية من لوحة الإدارة.',
    en: 'Temporary sample prices — final prices will be set from the admin panel.',
    fr: "Prix provisoires à titre de démonstration — les prix finaux seront définis depuis le panneau d'administration.",
  },
  notFound: { ar: 'العطر غير موجود.', en: 'Fragrance not found.', fr: 'Parfum introuvable.' },
  goBack: { ar: 'رجوع إلى العطور', en: 'Back to Fragrances', fr: 'Retour aux Parfums' },
};

export default function Customize() {
  const { fragranceId } = useParams();
  const { lang } = useLang();
  const { fragrances, loading } = useFragrances();
  const { settings } = useSettings();
  const [size, setSize] = useState<BottleSize>('100');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCart((s) => s.addItem);

  const f = fragrances.find((x) => x.id === fragranceId);

  if (loading) return <div className="min-h-screen bg-ivory pt-32 text-center text-wine/50">{tr({ ar: 'جارٍ التحميل...', en: 'Loading...', fr: 'Chargement...' }, lang)}</div>;

  if (!f)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ivory px-6 pt-24 text-center">
        <p className="text-wine/60">{tr(dict.notFound, lang)}</p>
        <Link to="/scents" className="btn-outline">{tr(dict.goBack, lang)}</Link>
      </div>
    );

  const fname = lang === 'ar' ? f.name_ar : lang === 'fr' ? f.name_fr : f.name;
  const fbrand = lang === 'ar' ? f.brand_ar : f.brand;
  const unitPrice = size === '50' ? settings.price_50 : settings.price_100;
  const subtotal = unitPrice * qty;

  const handleAdd = () => {
    addItem({ fragranceId: f.id, name: fname, brand: fbrand, size, quantity: qty, unitPrice });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="bg-ivory pb-24 pt-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative arch-bg rounded-sm">
            <BottleScene className="h-[52vh] min-h-[360px] w-full" size={size} fragranceLabel={fname} interactive={false} />
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-luxe text-burgundy/40">
              {tr(dict.rotate, lang)}
            </p>
          </div>

          <div>
            <Link to="/scents" className="mb-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-luxe text-burgundy/60 hover:text-burgundy">
              <ArrowLeft size={15} className="rtl:rotate-180" />
              {tr(dict.goBack, lang)}
            </Link>
            <p className="text-[11px] uppercase tracking-luxe text-champagne-deep">{fbrand}</p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{fname}</h1>
            <p className="mt-2 text-[12px] uppercase tracking-luxe text-wine/50">{familyLabel(f.family, lang)}</p>
            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-wine/70">
              {lang === 'ar' ? f.description_ar : lang === 'fr' ? f.description_fr : f.description_en}
            </p>

            <div className="mt-8">
              <p className="label-lux">{tr(dict.size, lang)}</p>
              <div className="flex gap-3">
                {(['50', '100'] as BottleSize[]).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`flex-1 border px-6 py-4 text-center transition-all duration-300 ${
                      size === s ? 'border-burgundy bg-burgundy text-ivory' : 'border-burgundy/25 text-burgundy hover:border-burgundy/60'
                    }`}
                  >
                    <span className="block font-display text-xl font-semibold">{s} ml</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-end gap-8">
              <div>
                <p className="label-lux">{tr(dict.qty, lang)}</p>
                <div className="flex items-center border border-burgundy/25">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 text-burgundy transition-colors hover:bg-burgundy/5" aria-label="minus">
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-display text-xl font-semibold text-burgundy-dark">{qty}</span>
                  <button onClick={() => setQty(Math.min(99, qty + 1))} className="px-4 py-3 text-burgundy transition-colors hover:bg-burgundy/5" aria-label="plus">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div>
                <p className="label-lux">{tr(dict.unitPrice, lang)}</p>
                <p className="font-display text-2xl font-semibold text-burgundy">
                  {unitPrice.toFixed(2)} {tr({ ar: 'د.م.', en: 'MAD', fr: 'MAD' }, lang)}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-burgundy/15 pt-5">
              <span className="text-[12px] uppercase tracking-luxe text-wine/60">{tr(dict.subtotal, lang)}</span>
              <span className="font-display text-3xl font-semibold text-burgundy-dark">
                {subtotal.toFixed(2)} {tr({ ar: 'د.م.', en: 'MAD', fr: 'MAD' }, lang)}
              </span>
            </div>

            <button onClick={handleAdd} disabled={unitPrice <= 0 || !f.available} className="btn-primary mt-7 w-full sm:w-auto">
              {added ? <Check size={17} /> : <ShoppingBag size={17} />}
              {added ? tr(dict.added, lang) : tr(dict.add, lang)}
            </button>
            {unitPrice <= 0 && (
              <p className="mt-3 text-[12px] text-burgundy/50">{tr(dict.samplePrices, lang)}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
