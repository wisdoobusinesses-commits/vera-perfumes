import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/store/cart';
import { useLang } from '@/lib/useLang';
import { wa } from '@/lib/contact';
import { DISCLAIMER } from '@/lib/disclaimer';

const T = {
  ar: { title: 'طلبك', empty: 'لم تختر أي عطر بعد.', browse: 'تصفح العطور', send: 'أرسل الطلب عبر واتساب', hello: 'مرحباً VERA، أريد طلب:', like: 'مستوحى من', clear: 'إفراغ القائمة' },
  en: { title: 'Your order', empty: 'You have not chosen a fragrance yet.', browse: 'Browse fragrances', send: 'Send order on WhatsApp', hello: 'Hello VERA, I would like to order:', like: 'inspired by', clear: 'Clear list' },
  fr: { title: 'Votre commande', empty: "Vous n'avez pas encore choisi de parfum.", browse: 'Voir les parfums', send: 'Envoyer via WhatsApp', hello: 'Bonjour VERA, je voudrais commander :', like: 'inspiré de', clear: 'Vider la liste' },
};

export default function Cart() {
  const { lang } = useLang();
  const { items, updateQuantity, removeItem, clear } = useCart();
  const t = T[lang];
  const message = [t.hello, ...items.map((i) => `- ${t.like} ${i.name} (${i.brand}), ${i.size} ml × ${i.quantity}`)].join('\n');

  return (
    <div className="min-h-[80vh] bg-ivory px-5 pb-24 pt-32">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-semibold text-burgundy-dark">{t.title}</h1>
        {items.length === 0 ? (
          <div className="mt-10">
            <p className="mb-6 text-wine/70">{t.empty}</p>
            <Link to="/collection" className="btn-primary">{t.browse}</Link>
          </div>
        ) : (
          <>
            <div className="mt-10 space-y-3">
              {items.map((i) => (
                <div key={i.key} className="card-lux flex flex-wrap items-center justify-between gap-3 p-4 text-start">
                  <div>
                    <p className="font-display text-xl text-burgundy-dark">{i.name}</p>
                    <p className="text-[12px] text-wine/60">{t.like} {i.brand} · {i.size} ml</p>
                  </div>
                  <div className="flex items-center gap-3 text-burgundy">
                    <button onClick={() => updateQuantity(i.key, i.quantity - 1)} aria-label="minus" className="p-2"><Minus size={16} /></button>
                    <span>{i.quantity}</span>
                    <button onClick={() => updateQuantity(i.key, i.quantity + 1)} aria-label="plus" className="p-2"><Plus size={16} /></button>
                    <button onClick={() => removeItem(i.key)} aria-label="remove" className="p-2"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
            <a href={wa(message)} target="_blank" rel="noreferrer" className="btn-primary mt-8">{t.send}</a>
            <button onClick={clear} className="mt-4 block w-full text-[13px] text-burgundy/60 underline">{t.clear}</button>
          </>
        )}
        <p className="mt-10 text-[12px] leading-relaxed text-wine/60">{DISCLAIMER[lang]}</p>
      </div>
    </div>
  );
}
