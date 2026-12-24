import { DISCLAIMER } from '@/lib/disclaimer';
import { Sparkles, Droplets, HandHeart, MessageCircle } from 'lucide-react';
import { useLang } from '@/lib/useLang';

const dict = {
  eyebrow: { ar: 'تجربة فيرا', en: 'The VERA Experience', fr: "L'Expérience VERA" },
  title: { ar: 'كيف تعمل فيرا', en: 'How VERA Works', fr: 'Comment Fonctionne VERA' },
  steps: [
    {
      t: { ar: 'اختر عطرك', en: 'Choose Your Fragrance', fr: 'Choisissez Votre Parfum' },
      d: { ar: 'تصفح عطورنا المستوحاة من روائح عالمية واختر ما يشبهك.', en: 'Browse our fragrances inspired by well-known scents and choose the one that is uniquely you.', fr: 'Parcourez nos parfums inspirés de senteurs connues et choisissez celle qui vous ressemble.' },
    },
    {
      t: { ar: 'اختر حجمك', en: 'Select Your Size', fr: 'Choisissez Votre Taille' },
      d: { ar: 'قنينة فيرا متوفرة بحجمين: ٥٠ مل و١٠٠ مل، بنفس التصميم الأنيق.', en: 'The VERA bottle comes in two sizes: 50 ml and 100 ml, with the same elegant design.', fr: 'Le flacon VERA est disponible en deux tailles : 50 ml et 100 ml, avec le même design élégant.' },
    },
    {
      t: { ar: 'نملأ قنينتك', en: 'We Fill Your Bottle', fr: 'Nous Remplissons Votre Flacon' },
      d: { ar: 'نملأ قنينة فيرا الفاخرة بعطرنا المستوحى من اختيارك بعناية فائقة.', en: 'We carefully fill your luxury VERA bottle with our fragrance inspired by your choice.', fr: 'Nous remplissons soigneusement votre flacon de luxe VERA avec notre parfum inspiré de votre choix.' },
    },
    {
      t: { ar: 'اطلب عبر واتساب', en: 'Order via WhatsApp', fr: 'Commandez via WhatsApp' },
      d: { ar: 'أرسل طلبك مباشرة عبر واتساب وسنهتم بالتوصيل حتى بابك.', en: 'Send your order directly via WhatsApp and we take care of delivery to your door.', fr: 'Envoyez votre commande directement via WhatsApp et nous nous occupons de la livraison.' },
    },
  ],
};

const icons = [Sparkles, Droplets, HandHeart, MessageCircle];

export default function How() {
  const { lang } = useLang();
  return (
    <div className="silk-bg section-pad pt-32">
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <span className="eyebrow">{tr(dict.eyebrow, lang)}</span>
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
        </header>
        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {dict.steps.map((s, i) => {
            const Icon = icons[i];
            return (
              <div key={i} className="card-lux flex gap-6 p-8 hover:-translate-y-1 transition-transform duration-500">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-burgundy text-ivory">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-burgundy-dark">{tr(s.t, lang)}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-wine/70">{tr(s.d, lang)}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-12 max-w-3xl border border-burgundy/20 p-5 text-center text-[13px] leading-relaxed text-wine/80">{tr(DISCLAIMER, lang)}</p>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
