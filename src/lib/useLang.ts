import { useEffect } from 'react';
import { useLangStore } from '@/store/lang';
import type { Lang } from '@/lib/types';

export function useLang(): { lang: Lang; dir: 'rtl' | 'ltr'; setLang: (l: Lang) => void; isRTL: boolean } {
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return { lang, dir: lang === 'ar' ? 'rtl' : 'ltr', setLang, isRTL: lang === 'ar' };
}
