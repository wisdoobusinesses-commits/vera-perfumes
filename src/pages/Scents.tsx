import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { useLang } from '@/lib/useLang';
import { tr } from '@/lib/i18n';
import { useFragrances } from '@/lib/data';
import { FAMILIES, familyLabel } from '@/lib/types';
import type { Fragrance } from '@/lib/types';

const dict = {
  title: { ar: 'ابحث عن عطرك المميز', en: 'Find Your Signature Scent', fr: 'Trouvez Votre Parfum Signature' },
  sub: { ar: 'من بين عطور مستوحاة من أشهر الروائح العالمية، اختر ما يشبهك.', en: "Among the fragrances inspired by iconic scents, choose the one that is you.", fr: 'Parmi les parfums les plus iconiques au monde, choisissez celui qui vous ressemble.' },
  search: { ar: 'ابحث باسم العطر أو العلامة...', en: 'Search by fragrance or brand...', fr: 'Rechercher par parfum ou marque...' },
  all: { ar: 'كل العائلات', en: 'All Families', fr: 'Toutes les Familles' },
  noResults: { ar: 'لا توجد عطور مطابقة لبحثك.', en: 'No fragrances match your search.', fr: 'Aucun parfum ne correspond à votre recherche.' },
  select: { ar: 'اختر العطر', en: 'Select Fragrance', fr: 'Choisir le Parfum' },
  disclaimer: {
    ar: 'أسماء العطور والعلامات التجارية تُستخدم للتعريف والمرجعية العطرية فقط. فيرا ليست تابعة لأي من هذه العلامات، والمنتج المُباع هو قنينة فيرا المملوءة بالعطر المختار.',
    en: 'Fragrance names and brands are used for identification and scent reference only. VERA is not affiliated with any of these brands; the product sold is the VERA bottle filled with your chosen fragrance.',
    fr: "Les noms de parfums et de marques sont utilisés uniquement à titre d'identification et de référence olfactive. VERA n'est affilié à aucune de ces marques ; le produit vendu est le flacon VERA rempli avec le parfum choisi.",
  },
  notesTop: { ar: 'المقدمة', en: 'Top', fr: 'Tête' },
  notesHeart: { ar: 'القلب', en: 'Heart', fr: 'Cœur' },
  notesBase: { ar: 'القاعدة', en: 'Base', fr: 'Fond' },
};

export default function Scents() {
  const { lang } = useLang();
  const { fragrances, loading } = useFragrances();
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('all');
  const [selected, setSelected] = useState<Fragrance | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fragrances.filter((f) => {
      if (family !== 'all' && f.family !== family) return false;
      if (!q) return true;
      return [f.name, f.brand, f.name_ar, f.name_fr, f.brand_ar].some((v) => v?.toLowerCase().includes(q));
    });
  }, [fragrances, query, family]);

  const fname = (f: Fragrance) => (lang === 'ar' ? f.name_ar : lang === 'fr' ? f.name_fr : f.name);
  const fbrand = (f: Fragrance) => (lang === 'ar' ? f.brand_ar : f.brand);
  const fdesc = (f: Fragrance) => (lang === 'ar' ? f.description_ar : lang === 'fr' ? f.description_fr : f.description_en);

  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <header className="text-center">
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
          <p className="mx-auto mt-4 max-w-xl text-[15px] text-wine/65">{tr(dict.sub, lang)}</p>
        </header>

        {/* Search & filter */}
        <div className="mt-10 flex flex-col items-center gap-4 md:flex-row md:justify-center">
          <div className="relative w-full max-w-md">
            <Search size={17} className="absolute top-1/2 start-4 -translate-y-1/2 text-burgundy/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr(dict.search, lang)}
              className="input-lux ps-11"
            />
          </div>
          <div className="relative w-full max-w-xs">
            <select value={family} onChange={(e) => setFamily(e.target.value)} className="input-lux appearance-none pe-10">
              <option value="all">{tr(dict.all, lang)}</option>
              {FAMILIES.map((f) => (
                <option key={f} value={f}>{familyLabel(f, lang)}</option>
              ))}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute top-1/2 end-4 -translate-y-1/2 text-burgundy/50" />
          </div>
        </div>

        {loading ? (
          <p className="py-24 text-center text-wine/50">{tr({ ar: 'جارٍ التحميل...', en: 'Loading...', fr: 'Chargement...' }, lang)}</p>
        ) : filtered.length === 0 ? (
          <p className="py-24 text-center text-wine/50">{tr(dict.noResults, lang)}</p>
        ) : (
          <>
            <p className="mt-6 text-center text-[12px] uppercase tracking-luxe text-champagne-deep">
              {filtered.length} {tr({ ar: 'نتيجة', en: 'results', fr: 'résultats' }, lang)}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-7 lg:grid-cols-4">
              {filtered.map((f, i) => (
                <button
                  key={f.id}
                  onClick={() => setSelected(f)}
                  className="group card-lux overflow-hidden text-start hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(101,22,41,0.4)]"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-beige/40">
                    {f.image_url ? (
                      <img src={f.image_url} alt={f.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="font-display text-4xl text-burgundy/20">VERA</span>
                      </div>
                    )}
                    {!f.available && (
                      <span className="absolute top-3 start-3 bg-burgundy px-2 py-1 text-[10px] uppercase tracking-luxe text-ivory">
                        {tr({ ar: 'غير متوفر', en: 'Unavailable', fr: 'Indisponible' }, lang)}
                      </span>
                    )}
                  </div>
                  <div className="p-4 text-center sm:p-5">
                    <p className="text-[10px] uppercase tracking-luxe text-champagne-deep">{fbrand(f)}</p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-burgundy-dark">{fname(f)}</h3>
                    <p className="mt-1 text-[11px] text-wine/50">{familyLabel(f.family, lang)}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        <p className="mx-auto mt-16 max-w-2xl border border-burgundy/15 bg-white/60 p-5 text-center text-[12px] leading-relaxed text-wine/60">
          {tr(dict.disclaimer, lang)}
        </p>
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-burgundy-dark/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setSelected(null)}>
          <div className="max-h-[88vh] w-full max-w-3xl overflow-y-auto bg-ivory shadow-2xl sm:rounded-sm" onClick={(e) => e.stopPropagation()}>
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="relative aspect-[3/4] bg-beige/50 sm:aspect-auto sm:min-h-[460px]">
                {selected.image_url ? (
                  <img src={selected.image_url} alt={selected.name} className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-display text-6xl text-burgundy/20">VERA</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="text-[11px] uppercase tracking-luxe text-champagne-deep">{fbrand(selected)}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-burgundy-dark">{fname(selected)}</h2>
                <p className="mt-1 text-[12px] uppercase tracking-luxe text-wine/50">{familyLabel(selected.family, lang)}</p>
                <p className="mt-5 text-[14px] leading-relaxed text-wine/75">{fdesc(selected)}</p>
                <dl className="mt-6 space-y-3 text-[13px]">
                  {([
                    [dict.notesTop, selected.top_notes],
                    [dict.notesHeart, selected.heart_notes],
                    [dict.notesBase, selected.base_notes],
                  ] as [{ ar: string; en: string; fr: string }, string][]).map(([label, value], i) =>
                    value ? (
                      <div key={i} className="flex gap-3">
                        <dt className="min-w-[80px] text-burgundy/60">{tr(label, lang)}</dt>
                        <dd className="text-wine/85">{value}</dd>
                      </div>
                    ) : null
                  )}
                </dl>
                <Link to={`/customize/${selected.id}`} className="btn-primary mt-8" onClick={() => setSelected(null)}>
                  {tr(dict.select, lang)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
