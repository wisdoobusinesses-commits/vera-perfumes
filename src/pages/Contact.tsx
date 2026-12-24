import { useState } from 'react';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import { useLang } from '@/lib/useLang';
import { useSettings, buildWhatsAppUrl } from '@/lib/data';

const dict = {
  eyebrow: { ar: 'تواصل معنا', en: 'Get in Touch', fr: 'Contactez-Nous' },
  title: { ar: 'اتصل بنا', en: 'Contact Us', fr: 'Contactez-Nous' },
  sub: { ar: 'نحن هنا لمساعدتك في رحلتك العطرية.', en: 'We are here to help with your fragrance journey.', fr: 'Nous sommes là pour accompagner votre voyage olfactif.' },
  name: { ar: 'الاسم', en: 'Name', fr: 'Nom' },
  email: { ar: 'البريد الإلكتروني', en: 'Email', fr: 'E-mail' },
  message: { ar: 'رسالتك', en: 'Message', fr: 'Message' },
  send: { ar: 'إرسال الرسالة', en: 'Send Message', fr: 'Envoyer le Message' },
  sent: { ar: 'شكراً لك! سنعود إليك قريباً.', en: 'Thank you! We will get back to you shortly.', fr: 'Merci ! Nous reviendrons vers vous rapidement.' },
  whatsapp: { ar: 'راسلنا واتساب', en: 'Chat on WhatsApp', fr: 'Discuter sur WhatsApp' },
  waNotSet: { ar: 'رقم واتساب لم يُضبط بعد.', en: 'WhatsApp number is not configured yet.', fr: "Le numéro WhatsApp n'est pas encore configuré." },
  errName: { ar: 'يرجى إدخال الاسم.', en: 'Please enter your name.', fr: 'Veuillez entrer votre nom.' },
  errEmail: { ar: 'يرجى إدخال بريد إلكتروني صحيح.', en: 'Please enter a valid email.', fr: 'Veuillez entrer un e-mail valide.' },
  errMsg: { ar: 'يرجى كتابة رسالتك.', en: 'Please write your message.', fr: 'Veuillez écrire votre message.' },
};

export default function Contact() {
  const { lang } = useLang();
  const { settings } = useSettings();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const waUrl = buildWhatsAppUrl(settings.whatsapp_number, 'Hello VERA PARFUMS');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = tr(dict.errName, lang);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = tr(dict.errEmail, lang);
    if (!form.message.trim()) errs.message = tr(dict.errMsg, lang);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <header className="text-center">
          <span className="eyebrow">{tr(dict.eyebrow, lang)}</span>
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <div className="gold-line mt-5" />
          <p className="mt-4 text-[15px] text-wine/65">{tr(dict.sub, lang)}</p>
        </header>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <form onSubmit={submit} className="card-lux p-8">
            <div className="space-y-5">
              <div>
                <label className="label-lux">{tr(dict.name, lang)}</label>
                <input className="input-lux" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                {errors.name && <p className="mt-1.5 text-[12px] text-burgundy">{errors.name}</p>}
              </div>
              <div>
                <label className="label-lux">{tr(dict.email, lang)}</label>
                <input className="input-lux" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email && <p className="mt-1.5 text-[12px] text-burgundy">{errors.email}</p>}
              </div>
              <div>
                <label className="label-lux">{tr(dict.message, lang)}</label>
                <textarea className="input-lux min-h-[130px]" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                {errors.message && <p className="mt-1.5 text-[12px] text-burgundy">{errors.message}</p>}
              </div>
              <button type="submit" className="btn-primary w-full">{tr(dict.send, lang)}</button>
              {sent && <p className="text-center text-[13px] text-green-700">{tr(dict.sent, lang)}</p>}
            </div>
          </form>

          <div className="flex flex-col gap-5">
            <div className="card-lux flex items-center gap-5 p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgundy/5 text-burgundy">
                <Mail size={19} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-luxe text-champagne-deep">Email</p>
                <p className="mt-1 text-[14px] text-wine/80">contact@vera-parfums.com</p>
              </div>
            </div>
            <div className="card-lux flex items-center gap-5 p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgundy/5 text-burgundy">
                <MapPin size={19} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-luxe text-champagne-deep">{tr({ ar: 'الموقع', en: 'Location', fr: 'Localisation' }, lang)}</p>
                <p className="mt-1 text-[14px] text-wine/80">{tr({ ar: 'ن توصل لجميع المدن', en: 'We deliver to all cities', fr: 'Nous livrons dans toutes les villes' }, lang)}</p>
              </div>
            </div>
            {waUrl ? (
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="card-lux flex items-center gap-5 p-7 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(101,22,41,0.4)]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600/10 text-green-700">
                  <MessageCircle size={19} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-luxe text-champagne-deep">WhatsApp</p>
                  <p className="mt-1 text-[14px] text-wine/80">{tr(dict.whatsapp, lang)}</p>
                </div>
              </a>
            ) : (
              <div className="flex items-center gap-5 border border-burgundy/15 bg-beige/20 p-7 opacity-70">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgundy/5 text-burgundy/40">
                  <MessageCircle size={19} strokeWidth={1.5} />
                </div>
                <p className="text-[13px] text-wine/60">{tr(dict.waNotSet, lang)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
