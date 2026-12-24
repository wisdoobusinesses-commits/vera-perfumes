import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Pencil } from 'lucide-react';
import { useCart } from '@/store/cart';
import { useLang } from '@/lib/useLang';

const dict = {
  title: { ar: 'سلة التسوق', en: 'Shopping Cart', fr: 'Panier' },
  empty: { ar: 'سلتك فارغة حالياً.', en: 'Your cart is currently empty.', fr: 'Votre panier est actuellement vide.' },
  browse: { ar: 'تصفح العطور', en: 'Browse Fragrances', fr: 'Parcourir les Parfums' },
  size: { ar: 'الحجم', en: 'Size', fr: 'Taille' },
  qty: { ar: 'الكمية', en: 'Qty', fr: 'Qté' },
  unit: { ar: 'السعر', en: 'Unit Price', fr: 'Prix Unitaire' },
  lineTotal: { ar: 'المجموع', en: 'Total', fr: 'Total' },
  remove: { ar: 'إزالة', en: 'Remove', fr: 'Retirer' },
  subtotal: { ar: 'المجموع الفرعي', en: 'Subtotal', fr: 'Sous-total' },
  checkout: { ar: 'إتمام الطلب عبر واتساب', en: 'Checkout via WhatsApp', fr: 'Commander via WhatsApp' },
  continue: { ar: 'متابعة التسوق', en: 'Continue Shopping', fr: 'Continuer les Achats' },
  clear: { ar: 'إفراغ السلة', en: 'Clear Cart', fr: 'Vider le Panier' },
  items: { ar: 'منتج', en: 'items', fr: 'articles' },
  currency: { ar: 'د.م.', en: 'MAD', fr: 'MAD' },
};

export default function Cart() {
  const { lang } = useLang();
  const { items, updateQuantity, removeItem, clear } = useCart();
  const total = items.reduce((a, i) => a + i.quantity * i.unitPrice, 0);
  const count = items.reduce((a, i) => a + i.quantity, 0);
  const cur = tr(dict.currency, lang);

  if (items.length === 0)
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-7 bg-ivory px-6 pt-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-burgundy/5 text-burgundy/40">
          <ShoppingBag size={30} strokeWidth={1.5} />
        </div>
        <p className="text-[15px] text-wine/60">{tr(dict.empty, lang)}</p>
        <Link to="/scents" className="btn-primary">{tr(dict.browse, lang)}</Link>
      </div>
    );

  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-10">
        <header className="text-center">
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <p className="mt-3 text-[12px] uppercase tracking-luxe text-champagne-deep">
            {count} {tr(dict.items, lang)}
          </p>
          <div className="gold-line mt-5" />
        </header>

        <div className="mt-12 space-y-4">
          {items.map((item) => (
            <div key={item.key} className="card-lux flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-luxe text-champagne-deep">{item.brand}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-burgundy-dark">{item.name}</h3>
                <p className="mt-1 text-[12px] text-wine/55">
                  {tr(dict.size, lang)}: {item.size} ml
                </p>
                <p className="mt-1 text-[13px] text-wine/70">
                  {tr(dict.unit, lang)}: {item.unitPrice.toFixed(2)} {cur}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-burgundy/25">
                  <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="px-3 py-2.5 text-burgundy hover:bg-burgundy/5" aria-label="minus">
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center font-semibold text-burgundy-dark">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="px-3 py-2.5 text-burgundy hover:bg-burgundy/5" aria-label="plus">
                    <Plus size={14} />
                  </button>
                </div>
                <span className="min-w-[90px] text-end font-display text-xl font-semibold text-burgundy">
                  {(item.unitPrice * item.quantity).toFixed(2)} {cur}
                </span>
                <div className="flex gap-1">
                  <Link to={`/customize/${item.fragranceId}`} className="p-2.5 text-burgundy/50 transition-colors hover:text-burgundy" aria-label="edit">
                    <Pencil size={16} />
                  </Link>
                  <button onClick={() => removeItem(item.key)} className="p-2.5 text-burgundy/50 transition-colors hover:text-burgundy" aria-label="remove">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t border-burgundy/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <button onClick={clear} className="text-[12px] uppercase tracking-luxe text-burgundy/50 underline-offset-4 hover:text-burgundy hover:underline">
            {tr(dict.clear, lang)}
          </button>
          <div className="text-end">
            <p className="text-[12px] uppercase tracking-luxe text-wine/60">{tr(dict.subtotal, lang)}</p>
            <p className="mt-1 font-display text-4xl font-semibold text-burgundy-dark">
              {total.toFixed(2)} {cur}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link to="/checkout" className="btn-primary">{tr(dict.checkout, lang)}</Link>
          <Link to="/scents" className="btn-outline">{tr(dict.continue, lang)}</Link>
        </div>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
