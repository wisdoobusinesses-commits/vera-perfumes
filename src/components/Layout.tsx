import { DISCLAIMER } from '@/lib/disclaimer';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, Instagram, Facebook, Mail, ShieldCheck, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { LangSelector } from './LangSelector';
import { useLang } from '@/lib/useLang';
import { tr } from '@/lib/i18n';
import { INSTAGRAM, FACEBOOK, EMAIL, wa, orderMsg } from '@/lib/contact';
import { useCart } from '@/store/cart';

const navItems = [
  { to: '/', key: 'home' },
  { to: '/scents', key: 'scents' },
  { to: '/collection', key: 'collection' },
  { to: '/how', key: 'how' },
  { to: '/about', key: 'about' },
  { to: '/faq', key: 'faq' },
  { to: '/contact', key: 'contact' },
] as const;

export function Header() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const count = useCart((s) => s.items.reduce((a, i) => a + i.quantity, 0));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-beige/95 text-burgundy-dark backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-10">
          <Link to="/" className="shrink-0" onClick={() => setOpen(false)}><img src="/logo.png" alt="VERA PARFUMS" className="h-11 w-auto" /></Link>
          <nav className="hidden items-center gap-7 xl:flex">
            {navItems.map((n) => (
              <NavLink
                key={n.key}
                to={n.to}
                className={({ isActive }) =>
                  `text-[12px] uppercase tracking-luxe transition-colors ${
                    isActive ? 'text-burgundy font-semibold' : 'text-burgundy-dark/80 hover:text-burgundy'
                  }`
                }
              >
                {tr(dictNav[n.key], lang)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <LangSelector />
            <Link to="/cart" className="relative px-3 py-2 text-burgundy-dark transition-colors hover:text-burgundy" aria-label="Cart">
              <ShoppingBag size={19} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-0.5 end-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-champagne px-1 text-[10px] font-semibold text-burgundy-dark">
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setOpen(!open)} className="px-3 py-2 text-burgundy-dark lg:hidden" aria-label="Menu">
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <div className="bg-beige/95 text-burgundy-dark backdrop-blur-md lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {navItems.map((n) => (
              <NavLink
                key={n.key}
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-burgundy/10 py-4 text-[13px] uppercase tracking-luxe ${
                    isActive ? 'text-burgundy font-semibold' : 'text-burgundy-dark/85'
                  }`
                }
              >
                {tr(dictNav[n.key], lang)}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

const dictNav = {
  home: { ar: 'الرئيسية', en: 'Home', fr: 'Accueil' },
  scents: { ar: 'اكتشف عطرك', en: 'Discover Your Scent', fr: 'Découvrez Votre Parfum' },
  collection: { ar: 'التشكيلة', en: 'Collection', fr: 'Collection' },
  how: { ar: 'كيف نعمل', en: 'How It Works', fr: 'Comment Ça Marche' },
  about: { ar: 'عن فيرا', en: 'About VERA', fr: 'À Propos de VERA' },
  faq: { ar: 'الأسئلة الشائعة', en: 'FAQ', fr: 'FAQ' },
  contact: { ar: 'اتصل بنا', en: 'Contact', fr: 'Contact' },
};

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLang();
  return (
    <footer className="bg-burgundy-dark text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <Link to="/" className="bg-beige px-6 py-3"><img src="/logo.png" alt="VERA PARFUMS" className="h-14 w-auto" /></Link>
          <div className="gold-line" />
          <p className="max-w-2xl text-[11px] leading-relaxed text-ivory/60">{DISCLAIMER[lang]}</p>
          <p className="max-w-md text-[13px] leading-relaxed text-ivory/60">
            © {year} VERA PARFUMS — {tr({ ar: 'عطرك، هويتك', en: 'Your Fragrance. Your Identity.', fr: 'Votre Parfum. Votre Identité.' }, lang)}
          </p>
          <div className="flex items-center gap-3">
            {([[Instagram, INSTAGRAM, 'Instagram'], [Facebook, FACEBOOK, 'Facebook'], [Mail, `mailto:${EMAIL}`, 'Email'], [MessageCircle, wa('VERA'), 'WhatsApp']] as const).map(([Icon, href, name]) => (
              <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center border border-ivory/20 hover:border-champagne hover:text-champagne">
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
            <Link to="/admin" className="ms-2 text-ivory/40 transition-colors hover:text-champagne" aria-label="Admin">
              <ShieldCheck size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
      <a href={wa(orderMsg[lang](''))} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 end-5 z-40 rounded-full bg-[#25D366] p-4 text-white shadow-lg"><MessageCircle size={26} /></a>
    </footer>
  );
}
