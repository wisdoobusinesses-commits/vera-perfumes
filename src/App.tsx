import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from '@/components/Layout';
import { useLang } from '@/lib/useLang';
import { tr } from '@/lib/i18n';
import { BottleScene } from '@/three/BottleScene';
import { Link } from 'react-router-dom';
import { ArrowDown, Sparkles, Droplets, HandHeart, MessageCircle } from 'lucide-react';
import { wa } from '@/lib/contact';
import { useFragrances } from '@/lib/data';
import { familyLabel } from '@/lib/types';
import type { Lang } from '@/lib/types';

const Scents = lazy(() => import('@/pages/Scents'));
const Collection = lazy(() => import('@/pages/Collection'));
const Customize = lazy(() => import('@/pages/Customize'));
const How = lazy(() => import('@/pages/How'));
const About = lazy(() => import('@/pages/About'));
const Faq = lazy(() => import('@/pages/Faq'));
const Contact = lazy(() => import('@/pages/Contact'));
const Cart = lazy(() => import('@/pages/Cart'));
const Checkout = lazy(() => import('@/pages/Checkout'));
const Admin = lazy(() => import('@/pages/Admin'));

const dict = {
  nav: {
    home: { ar: 'الرئيسية', en: 'Home', fr: 'Accueil' },
    scents: { ar: 'اكتشف عطرك', en: 'Discover Your Scent', fr: 'Découvrez Votre Parfum' },
    collection: { ar: 'التشكيلة', en: 'Collection', fr: 'Collection' },
    about: { ar: 'عن فيرا', en: 'About VERA', fr: 'À Propos de VERA' },
  },
  hero: {
    eyebrow: { ar: 'دار عطور فاخرة', en: 'Luxury Fragrance House', fr: 'Maison de Parfum de Luxe' },
    title: { ar: 'عطرك، هويتك', en: 'Your Fragrance. Your Identity.', fr: 'Votre Parfum. Votre Identité.' },
    subtitle: {
      ar: 'اكتشف العطر الذي يروي حكايتك — عطور مستوحاة من أشهر الروائح العالمية في قنينة فيرا المميزة.',
      en: 'Discover the scent that tells your story — fragrances inspired by iconic scents in the signature VERA bottle.',
      fr: 'Découvrez le parfum qui raconte votre histoire — des fragrances iconiques dans le flacon signature VERA.',
    },
    cta1: { ar: 'اكتشف عطرك', en: 'Discover Your Scent', fr: 'Découvrez Votre Parfum' },
    cta2: { ar: 'استكشف فيرا', en: 'Explore VERA', fr: 'Explorer VERA' },
  },
  sectionAbout: {
    eyebrow: { ar: 'فلسفة فيرا', en: 'The VERA Philosophy', fr: 'La Philosophie VERA' },
    title: { ar: 'قنينة واحدة. حكايتك الخاصة.', en: 'One Bottle. Your Own Story.', fr: 'Un Flacon. Votre Propre Histoire.' },
    text: {
      ar: 'صممنا قنينة واحدة استثنائية من الزجاج المصنفر العاجي الدافئ بتاج خشبي طبيعي، ونملؤها بالعطر العالمي الذي تختاره أنت. فيرا لا تبيع لك علامة تجارية، بل تمنحك تجربة شخصية بحتة.',
      en: 'We crafted one exceptional bottle of warm frosted ivory glass crowned with a natural wooden sphere, and fill it with the inspired fragrance you choose. VERA does not sell you a brand — it gives you a purely personal experience.',
      fr: "Nous avons créé un flacon exceptionnel en verre givré ivoire chaleureux couronné d'une sphère de bois naturel, et le remplissons du parfum iconique de votre choix. VERA ne vous vend pas une marque — elle vous offre une expérience purement personnelle.",
    },
    cta: { ar: 'اكتشف المزيد', en: 'Discover More', fr: 'En Savoir Plus' },
  },
  featured: {
    eyebrow: { ar: 'مختارات فيرا', en: 'VERA Selections', fr: 'Sélections VERA' },
    title: { ar: 'عطور تلهم الحكايات', en: 'Fragrances That Inspire', fr: 'Des Parfums qui Inspirent' },
    viewAll: { ar: 'عرض التشكيلة كاملة', en: 'View Full Collection', fr: 'Voir Toute la Collection' },
  },
  steps: [
    { t: { ar: 'اختر عطرك', en: 'Choose Your Fragrance', fr: 'Choisissez Votre Parfum' } },
    { t: { ar: 'اختر حجمك', en: 'Select Your Size', fr: 'Choisissez Votre Taille' } },
    { t: { ar: 'نملأ قنينتك', en: 'We Fill Your Bottle', fr: 'Nous Remplissons' } },
    { t: { ar: 'اطلب عبر واتساب', en: 'Order via WhatsApp', fr: 'Commandez via WhatsApp' } },
  ],
  home: {
    howEyebrow: { ar: 'تجربة فيرا', en: 'The VERA Experience', fr: "L'Expérience VERA" },
    howTitle: { ar: 'كيف تعمل فيرا', en: 'How VERA Works', fr: 'Comment Fonctionne VERA' },
  },
};

const stepIcons = [Sparkles, Droplets, HandHeart, MessageCircle];

export default function App() {
  const { lang } = useLang();
  const { fragrances } = useFragrances();

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home lang={lang} fragrances={fragrances} />} />
            <Route path="/scents" element={<Suspense fallback={null}><Scents /></Suspense>} />
            <Route path="/collection" element={<Suspense fallback={null}><Collection /></Suspense>} />
            <Route path="/customize/:fragranceId" element={<Suspense fallback={null}><Customize /></Suspense>} />
            <Route path="/how" element={<Suspense fallback={null}><How /></Suspense>} />
            <Route path="/about" element={<Suspense fallback={null}><About /></Suspense>} />
            <Route path="/faq" element={<Suspense fallback={null}><Faq /></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={null}><Contact /></Suspense>} />
            <Route path="/cart" element={<Suspense fallback={null}><Cart /></Suspense>} />
            <Route path="/checkout" element={<Suspense fallback={null}><Checkout /></Suspense>} />
            <Route path="/admin" element={<Suspense fallback={null}><Admin /></Suspense>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

function NotFound() {
  const { lang } = useLang();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-ivory px-6 pt-24 text-center">
      <span className="font-display text-7xl text-burgundy/20">404</span>
      <h1 className="font-display text-3xl text-burgundy">{tr(dictPageNotFound.title, lang)}</h1>
      <Link to="/" className="btn-primary">{tr(dictPageNotFound.back, lang)}</Link>
    </div>
  );
}

const dictPageNotFound = {
  title: { ar: 'الصفحة غير موجودة', en: 'Page Not Found', fr: 'Page Introuvable' },
  back: { ar: 'العودة للرئيسية', en: 'Back to Home', fr: "Retour à l'Accueil" },
};

function RequestSection({ lang }: { lang: Lang }) {
  const t = {
    ar: ['لم تجد عطرك المفضل؟', 'أخبرنا باسم العطر الذي تبحث عنه وسنساعدك في طلبه', 'اطلب عطرك الآن', 'مرحباً VERA، أبحث عن عطر: '],
    en: ["Didn't find your favourite fragrance?", "Tell us its name and we'll help you order it.", 'Request your fragrance', "Hello VERA, I'm looking for this fragrance: "],
    fr: ['Vous ne trouvez pas votre parfum ?', 'Donnez-nous son nom et nous vous aiderons à le commander.', 'Demander mon parfum', 'Bonjour VERA, je cherche ce parfum : '],
  }[lang];
  return (
    <section className="section-pad bg-beige text-center">
      <h2 className="font-display text-4xl font-semibold text-burgundy-dark">{t[0]}</h2>
      <p className="mx-auto my-5 max-w-md text-wine/75">{t[1]}</p>
      <a href={wa(t[3])} target="_blank" rel="noreferrer" className="btn-primary">{t[2]}</a>
    </section>
  );
}

function Home({ lang, fragrances }: { lang: Lang; fragrances: import('@/lib/types').Fragrance[] }) {
  const [size, setSize] = useState<'50' | '100'>('100');
  return (
    <>
      {/* HERO */}
      <section className="arch-bg grain relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-champagne/30 blur-3xl" />
          <div className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-burgundy/10 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-16 pt-28 sm:px-10 lg:grid-cols-2 lg:pt-24">
          <div className="order-2 text-center lg:order-1 lg:text-start">
            <span className="eyebrow animate-fade-up" style={{ animationDelay: '0.1s' }}>{tr(dict.hero.eyebrow, lang)}</span>
            <h1 className="animate-fade-up font-display text-5xl font-semibold leading-[1.1] text-burgundy-dark sm:text-6xl lg:text-7xl" style={{ animationDelay: '0.25s' }}>
              {tr(dict.hero.title, lang)}
            </h1>
            <p className="mx-auto mt-6 max-w-md animate-fade-up text-[15px] leading-relaxed text-wine/70 lg:mx-0" style={{ animationDelay: '0.4s' }}>
              {tr(dict.hero.subtitle, lang)}
            </p>
            <div className="mt-9 flex animate-fade-up flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start" style={{ animationDelay: '0.55s' }}>
              <Link to="/scents" className="btn-primary w-full sm:w-auto">{tr(dict.hero.cta1, lang)}</Link>
              <a href="#philosophy" className="btn-outline w-full sm:w-auto">{tr(dict.hero.cta2, lang)}</a>
            </div>
          </div>
          <div className="order-1 h-[46vh] min-h-[320px] lg:order-2 lg:h-[75vh]">
            <BottleScene className="h-[calc(100%-3rem)] w-full" size={size} />
            <div className="flex justify-center gap-2" dir="ltr">
              {(['50', '100'] as const).map((s) => <button key={s} onClick={() => setSize(s)} className={`border border-burgundy px-5 py-2 text-sm ${size === s ? 'bg-burgundy text-ivory' : 'text-burgundy'}`}>{s} ml</button>)}
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-burgundy/50">
          <ArrowDown size={20} className="animate-bounce" />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" className="section-pad bg-ivory">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{tr(dict.sectionAbout.eyebrow, lang)}</span>
          <h2 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.sectionAbout.title, lang)}</h2>
          <div className="gold-line mt-6" />
          <p className="mt-6 text-[15px] leading-loose text-wine/75">{tr(dict.sectionAbout.text, lang)}</p>
          <Link to="/about" className="btn-outline mt-8">{tr(dict.sectionAbout.cta, lang)}</Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad silk-bg">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="eyebrow">{tr(dict.home.howEyebrow, lang)}</span>
            <h2 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.home.howTitle, lang)}</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <div key={i} className="card-lux group p-8 text-center hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(101,22,41,0.4)]">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-burgundy/5 text-burgundy transition-all duration-500 group-hover:bg-burgundy group-hover:text-ivory">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-burgundy-dark">{tr(s.t, lang)}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      {fragrances.length > 0 && (
        <section className="section-pad bg-ivory">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="eyebrow">{tr(dict.featured.eyebrow, lang)}</span>
              <h2 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.featured.title, lang)}</h2>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
              {fragrances.slice(0, 4).map((f) => (
                <Link key={f.id} to={`/customize/${f.id}`} className="group card-lux overflow-hidden">
                  <div className="relative aspect-[3/4] overflow-hidden bg-beige/40">
                    {f.image_url ? (
                      <img src={f.image_url} alt={f.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="font-display text-5xl text-burgundy/20">VERA</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 text-center sm:p-5">
                    <p className="text-[10px] uppercase tracking-luxe text-champagne-deep">{lang === 'ar' ? f.brand_ar : lang === 'fr' ? f.brand : f.brand}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-burgundy-dark">{lang === 'ar' ? f.name_ar : lang === 'fr' ? f.name_fr : f.name}</h3>
                    <p className="mt-1 text-[11px] text-wine/50">{familyLabel(f.family, lang)}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link to="/collection" className="btn-primary">{tr(dict.featured.viewAll, lang)}</Link>
            </div>
          </div>
        </section>
      )}
      <RequestSection lang={lang} />
    </>
  );
}
