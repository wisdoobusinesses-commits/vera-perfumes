import { useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { useLang } from '@/lib/useLang';
import { useLangStore } from '@/store/lang';
import type { Lang } from '@/lib/types';

const langs: { code: Lang; label: string; native: string }[] = [
  { code: 'ar', label: 'AR', native: 'العربية' },
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'fr', label: 'FR', native: 'Français' },
];

export function LangSelector({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLang();
  const store = useLangStore();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Language"
        className={`flex items-center gap-1.5 px-3 py-2 text-[12px] uppercase tracking-luxe transition-colors ${
          light ? 'text-ivory hover:text-champagne' : 'text-burgundy hover:text-burgundy-dark'
        }`}
      >
        <Globe size={16} strokeWidth={1.5} />
        <span>{langs.find((l) => l.code === lang)?.label}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute end-0 top-full z-50 mt-2 min-w-[150px] border border-burgundy/15 bg-ivory shadow-[0_18px_45px_-18px_rgba(66,16,29,0.4)]">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => {
                  store.setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between px-4 py-3 text-[13px] transition-colors ${
                  lang === l.code ? 'bg-burgundy/5 text-burgundy' : 'text-wine hover:bg-burgundy/5'
                }`}
              >
                <span>{l.native}</span>
                {lang === l.code && <Check size={14} className="text-champagne-deep" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
