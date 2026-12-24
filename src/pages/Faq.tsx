import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLang } from '@/lib/useLang';

const dict = {
  eyebrow: { ar: 'أسئلة وأجوبة', en: 'Questions & Answers', fr: 'Questions & Réponses' },
  title: { ar: 'الأسئلة الشائعة', en: 'Frequently Asked Questions', fr: 'Foire Aux Questions' },
  items: [
    {
      q: { ar: 'هل أنا أشتري العطر الأصلي بعلامته؟', en: 'Am I buying the original branded perfume?', fr: "Est-ce que j'achète le parfum original de la marque ?" },
      a: { ar: 'لا. أنت تشتري قنينة فيرا المميزة، ونملؤها بالعطر العالمي الذي تختاره. القنينة نفسها تصميمنا الخاص بشعار فيرا.', en: 'No. You purchase the signature VERA bottle, which we fill with the international fragrance you select. The bottle itself is our own design bearing the VERA logo.', fr: "Non. Vous achetez le flacon signature VERA, que nous remplissons avec le parfum international de votre choix. Le flacon lui-même est notre propre design arborant le logo VERA." },
    },
    {
      q: { ar: 'ما الأحجام المتوفرة؟', en: 'What sizes are available?', fr: 'Quelles tailles sont disponibles ?' },
      a: { ar: 'قنينة فيرا متوفرة بحجمين: ٥٠ مل و١٠٠ مل، وكل العطور متاحة بالحجمين.', en: 'The VERA bottle is available in 50 ml and 100 ml, and every fragrance is offered in both sizes.', fr: 'Le flacon VERA est disponible en 50 ml et 100 ml, et chaque parfum est proposé dans les deux tailles.' },
    },
    {
      q: { ar: 'كيف أطلب؟', en: 'How do I order?', fr: 'Comment commander ?' },
      a: { ar: 'أضف مختاراتك إلى السلة، ثم اضغط زر واتساب لإرسال طلبك مباشرة. فريقنا سيؤكد التفاصيل ويرتب التوصيل.', en: 'Add your selections to the cart, then press the WhatsApp button to send your order directly. Our team will confirm details and arrange delivery.', fr: 'Ajoutez vos sélections au panier, puis appuyez sur le bouton WhatsApp pour envoyer votre commande directement. Notre équipe confirmera les détails et organisera la livraison.' },
    },
    {
      q: { ar: 'هل يمكنني طلب أكثر من عطر؟', en: 'Can I order more than one fragrance?', fr: 'Puis-je commander plusieurs parfums ?' },
      a: { ar: 'نعم بالتأكيد. يمكنك اختيار عطور مختلفة وأحجام وكميات متعددة في نفس الطلب.', en: 'Absolutely. You can choose different fragrances, sizes and quantities in a single order.', fr: 'Absolument. Vous pouvez choisir différents parfums, tailles et quantités en une seule commande.' },
    },
    {
      q: { ar: 'هل العطور أصلية؟', en: 'Are the fragrances authentic?', fr: 'Les parfums sont-ils authentiques ?' },
      a: { ar: 'نعتمد فقط على مصادر موثوقة لتعبئة قنينات فيرا، ونتخذ الجودة على محمل الجد.', en: 'We source exclusively from trusted suppliers to fill VERA bottles, and we take quality seriously.', fr: 'Nous nous fournissons exclusivement auprès de fournisseurs de confiance pour remplir les flacons VERA, et la qualité est pour nous une priorité.' },
    },
  ],
};

export default function Faq() {
  const { lang } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-10">
        <header className="text-center">
          <span className="eyebrow">{tr(dict.eyebrow, lang)}</span>
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
        </header>
        <div className="mt-12 space-y-3">
          {dict.items.map((item, i) => (
            <div key={i} className="border border-burgundy/15 bg-white/70">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
              >
                <span className="font-display text-lg font-semibold text-burgundy-dark">{tr(item.q, lang)}</span>
                <Plus size={18} className={`shrink-0 text-burgundy transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`} />
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-[14px] leading-relaxed text-wine/70">{tr(item.a, lang)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
