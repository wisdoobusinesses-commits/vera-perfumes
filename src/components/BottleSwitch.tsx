import { useState } from 'react';

// Shows the VERA bottle, with an optional switch to a photo you are allowed to use:
// public/originals/<perfume-name>.jpg
export function BottleSwitch({ orig, bottle, lang }: { orig: string; bottle: string; lang: 'ar' | 'en' | 'fr' }) {
  const [has, setHas] = useState(false);
  const [on, setOn] = useState(false);
  const photo = `/originals/${orig.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;
  return (
    <>
      <img src={on ? photo : bottle} alt={on ? orig : 'VERA'} loading="lazy" className="h-full w-full object-cover" />
      <img src={photo} alt="" className="hidden" onLoad={() => setHas(true)} />
      {has && (
        <button onClick={(e) => { e.preventDefault(); setOn(!on); }} className="absolute bottom-2 start-2 bg-ivory/90 px-3 py-1 text-[11px] text-burgundy">
          {on ? 'VERA' : { ar: 'العطر الأصلي', en: 'Original', fr: 'Original' }[lang]}
        </button>
      )}
    </>
  );
}
