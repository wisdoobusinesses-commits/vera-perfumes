import { Link } from 'react-router-dom';
import { useLang } from '@/lib/useLang';
import { useFragrances } from '@/lib/data';
import { useState } from 'react';
import { genderOf, POPULAR } from '@/lib/catalog';
import { wa, orderMsg } from '@/lib/contact';
import { familyLabel } from '@/lib/types';

const dict = {
  title: { ar: 'تشكيلة فيرا', en: 'The VERA Collection', fr: 'La Collection VERA' },
  sub: {
    ar: 'كل عطر عالمي شهير، في قنينة فيرا المميزة.',
    en: 'Fragrances inspired by iconic scents, in the signature VERA bottle.',
    fr: 'Chaque parfum iconique, dans le flacon signature VERA.',
  },
  select: { ar: 'اختر العطر', en: 'Select', fr: 'Choisir' },
  loading: { ar: 'جارٍ التحميل...', en: 'Loading...', fr: 'Chargement...' },
};

export default function Collection() {
  const { lang } = useLang();
  const { fragrances, loading } = useFragrances();
  const [tab, setTab] = useState(0);
  const tabs = { ar: ['جميع العطور', 'نسائية', 'رجالية', 'مشتركة', 'الأكثر شهرة', 'أحدث الإضافات'], en: ['All', 'Women', 'Men', 'Unisex', 'Most popular', 'New arrivals'], fr: ['Tous', 'Femme', 'Homme', 'Mixte', 'Populaires', 'Nouveautés'] }[lang];
  const shown = tab === 5 ? [...fragrances].sort((a, b) => b.sort_order - a.sort_order).slice(0, 8)
    : fragrances.filter((f) => tab === 0 || (tab === 4 ? POPULAR.includes(f.name) : genderOf(f.name) === 'wmu'[tab - 1]));

  const fname = (f: any) => (lang === 'ar' ? f.name_ar : lang === 'fr' ? f.name_fr : f.name);
  const fbrand = (f: any) => (lang === 'ar' ? f.brand_ar : f.brand);

  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <header className="text-center">
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr2(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-wine/65">{tr2(dict.sub, lang)}</p>
        </header>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tabs.map((t, i) => <button key={t} onClick={() => setTab(i)} className={`border border-burgundy/30 px-4 py-2 text-[13px] ${tab === i ? 'bg-burgundy text-ivory' : 'text-burgundy'}`}>{t}</button>)}
        </div>
        {loading ? (
          <p className="py-24 text-center text-wine/50">{tr2(dict.loading, lang)}</p>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-7 md:grid-cols-3 lg:grid-cols-4">
            {shown.map((f) => (
              <div key={f.id} className="flex flex-col">
              <Link to={`/customize/${f.id}`} className="group card-lux overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(101,22,41,0.4)]">
                <div className="relative aspect-[3/4] overflow-hidden bg-beige/40">
                  {f.image_url ? (
                    <img src={f.image_url} alt={f.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-display text-4xl text-burgundy/20">VERA</span>
                    </div>
                  )}
                </div>
                <div className="p-4 text-center sm:p-5">
                  <p className="text-[10px] uppercase tracking-luxe text-champagne-deep">{fbrand(f)}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-burgundy-dark">{fname(f)}</h3>
                  <p className="mt-1 text-[11px] text-wine/50">{familyLabel(f.family, lang)}</p>
                  <p className="mt-2 text-[12px] text-wine/70">{lang === 'ar' ? f.description_ar : lang === 'fr' ? f.description_fr : f.description_en}</p>
                </div>
              </Link>
              <a href={wa(orderMsg[lang](`${f.brand} ${f.name}`))} target="_blank" rel="noreferrer" className="btn-primary mt-2 text-center">{lang === 'ar' ? 'اطلب عبر واتساب' : lang === 'fr' ? 'Commander' : 'Order on WhatsApp'}</a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function tr2(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
