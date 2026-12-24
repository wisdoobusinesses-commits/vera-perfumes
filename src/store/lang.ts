import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lang } from '@/lib/types';

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: 'ar',
      setLang: (lang) => set({ lang }),
    }),
    { name: 'vera-lang' }
  )
);
