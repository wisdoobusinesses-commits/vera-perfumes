import { Link } from 'react-router-dom';
import { Gem, HeartHandshake, Feather } from 'lucide-react';
import { useLang } from '@/lib/useLang';

const dict = {
  eyebrow: { ar: 'حكايتنا', en: 'Our Story', fr: 'Notre Histoire' },
  title: { ar: 'عن فيرا', en: 'About VERA', fr: 'À Propos de VERA' },
  p1: {
    ar: 'وُلدت فيرا من إيمان بسيط: العطر ليس منتجاً، بل توقيع شخصي. بدلاً من أن تملي عليك العلامات التجارية قنينتها، منحناك أنت القرار.',
    en: 'VERA was born from a simple belief: fragrance is not a product, it is a personal signature. Rather than letting brands dictate their bottle to you, we gave the decision back to you.',
    fr: "VERA est née d'une conviction simple : le parfum n'est pas un produit, c'est une signature personnelle. Plutôt que de laisser les marques imposer leur flacon, nous vous rendons la décision.",
  },
  p2: {
    ar: 'قنينتنا المميزة — زجاج مصنفر عاجي دافئ بتاج خشبي طبيعي — لوحة فارغة تحمل العطر الذي تختاره. أنت تختار الحكاية، ونحن نمنحها شكلاً يليق بها.',
    en: 'Our signature bottle — warm frosted ivory glass crowned with a natural wooden sphere — is a canvas for the fragrance you choose. You choose the story; we give it a form worthy of it.',
    fr: "Notre flacon signature — verre givré ivoire chaleureux couronné d'une sphère de bois naturel — est une toile pour le parfum que vous choisissez. Vous choisissez l'histoire ; nous lui donnons une forme digne d'elle.",
  },
  values: [
    { t: { ar: 'الأصالة', en: 'Authenticity', fr: 'Authenticité' }, d: { ar: 'نوضح لك أن عطورنا مستوحاة وليست أصلية.', en: 'We state clearly that our scents are inspired, not originals.', fr: 'Nos parfums sont inspirés, pas originaux.' } },
    { t: { ar: 'الجمال', en: 'Beauty', fr: 'Beauté' }, d: { ar: 'تصميم يليق بمكانتك وعطرك.', en: 'A design worthy of you and your scent.', fr: 'Un design digne de vous et de votre parfum.' } },
    { t: { ar: 'البساطة', en: 'Simplicity', fr: 'Simplicité' }, d: { ar: 'تجربة شراء سلسة من الاختيار إلى الطلب.', en: 'A seamless journey from selection to order.', fr: 'Un parcours fluide, de la sélection à la commande.' } },
  ],
  cta: { ar: 'اكتشف عطرك', en: 'Discover Your Scent', fr: 'Découvrez Votre Parfum' },
};

const icons = [Gem, HeartHandshake, Feather];

export default function About() {
  const { lang } = useLang();
  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <header className="text-center">
          <span className="eyebrow">{tr(dict.eyebrow, lang)}</span>
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
        </header>
        <div className="mt-10 space-y-6 text-center">
          <p className="text-[15px] leading-loose text-wine/75">{tr(dict.p1, lang)}</p>
          <p className="text-[15px] leading-loose text-wine/75">{tr(dict.p2, lang)}</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {dict.values.map((v, i) => {
            const Icon = icons[i];
            return (
              <div key={i} className="card-lux p-8 text-center hover:-translate-y-1 transition-transform duration-500">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-burgundy/5 text-burgundy">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-semibold text-burgundy-dark">{tr(v.t, lang)}</h3>
                <p className="mt-2 text-[13px] text-wine/65">{tr(v.d, lang)}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-14 text-center">
          <Link to="/scents" className="btn-primary">{tr(dict.cta, lang)}</Link>
        </div>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
