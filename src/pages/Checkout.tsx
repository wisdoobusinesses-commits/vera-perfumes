import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useCart } from '@/store/cart';
import { useLang } from '@/lib/useLang';
import { useSettings, buildWhatsAppUrl } from '@/lib/data';
import { supabase } from '@/lib/supabase';

const dict = {
  title: { ar: 'ملخص الطلب', en: 'Order Summary', fr: 'Récapitulatif de Commande' },
  sub: { ar: 'راجع طلبك قبل الإرسال عبر واتساب.', en: 'Review your order before sending via WhatsApp.', fr: 'Vérifiez votre commande avant envoi via WhatsApp.' },
  name: { ar: 'الاسم الكامل', en: 'Full Name', fr: 'Nom Complet' },
  phone: { ar: 'رقم الهاتف', en: 'Phone Number', fr: 'Numéro de Téléphone' },
  notes: { ar: 'ملاحظات إضافية (اختياري)', en: 'Additional Notes (optional)', fr: 'Notes Supplémentaires (optionnel)' },
  errName: { ar: 'يرجى إدخال الاسم.', en: 'Please enter your name.', fr: 'Veuillez entrer votre nom.' },
  errPhone: { ar: 'يرجى إدخال رقم هاتف صحيح.', en: 'Please enter a valid phone number.', fr: 'Veuillez entrer un numéro valide.' },
  errEmpty: { ar: 'السلة فارغة.', en: 'Your cart is empty.', fr: 'Votre panier est vide.' },
  details: { ar: 'تفاصيل الطلب', en: 'Order Details', fr: 'Détails de la Commande' },
  total: { ar: 'المبلغ الإجمالي', en: 'Total Amount', fr: 'Montant Total' },
  send: { ar: 'إرسال الطلب عبر واتساب', en: 'Send Order via WhatsApp', fr: 'Envoyer via WhatsApp' },
  setupNotice: {
    ar: 'لا يمكن إرسال الطلب: رقم واتساب لم يُضبط بعد من لوحة الإدارة.',
    en: 'Order cannot be sent: the WhatsApp number has not been configured in the admin panel yet.',
    fr: "Impossible d'envoyer la commande : le numéro WhatsApp n'est pas encore configuré depuis le panneau d'administration.",
  },
  currency: { ar: 'د.م.', en: 'MAD', fr: 'MAD' },
  qty: { ar: 'الكمية', en: 'Qty', fr: 'Qté' },
};

export default function Checkout() {
  const { lang } = useLang();
  const { items, clear } = useCart();
  const { settings } = useSettings();
  const [form, setForm] = useState({ name: '', phone: '', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const cur = tr(dict.currency, lang);

  const total = items.reduce((a, i) => a + i.quantity * i.unitPrice, 0);

  const buildMessage = () => {
    const lines: string[] = [];
    if (lang === 'ar') {
      lines.push('طلب جديد — VERA PARFUMS', '', `الاسم: ${form.name}`, `الهاتف: ${form.phone}`, '', 'الطلب:');
      items.forEach((i) => lines.push(`• ${i.name} (${i.brand}) — ${i.size} ml — الكمية: ${i.quantity} — ${(i.unitPrice * i.quantity).toFixed(2)} د.م.`));
      lines.push('', `المجموع: ${total.toFixed(2)} د.م.`);
      if (form.notes) lines.push(`ملاحظات: ${form.notes}`);
    } else if (lang === 'fr') {
      lines.push('Nouvelle commande — VERA PARFUMS', '', `Nom : ${form.name}`, `Téléphone : ${form.phone}`, '', 'Commande :');
      items.forEach((i) => lines.push(`• ${i.name} (${i.brand}) — ${i.size} ml — Qté : ${i.quantity} — ${(i.unitPrice * i.quantity).toFixed(2)} MAD`));
      lines.push('', `Total : ${total.toFixed(2)} MAD`);
      if (form.notes) lines.push(`Notes : ${form.notes}`);
    } else {
      lines.push('New Order — VERA PARFUMS', '', `Name: ${form.name}`, `Phone: ${form.phone}`, '', 'Order:');
      items.forEach((i) => lines.push(`• ${i.name} (${i.brand}) — ${i.size} ml — Qty: ${i.quantity} — ${(i.unitPrice * i.quantity).toFixed(2)} MAD`));
      lines.push('', `Total: ${total.toFixed(2)} MAD`);
      if (form.notes) lines.push(`Notes: ${form.notes}`);
    }
    return lines.join('\n');
  };

  const waUrl = buildWhatsAppUrl(settings.whatsapp_number, buildMessage());

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = tr(dict.errName, lang);
    if (!/^\+?[\d\s-]{8,}$/.test(form.phone.trim())) errs.phone = tr(dict.errPhone, lang);
    setErrors(errs);
    if (Object.keys(errs).length > 0 || items.length === 0 || !waUrl) return;

    supabase
      .from('orders')
      .insert({
        customer_name: form.name,
        customer_phone: form.phone,
        notes: form.notes || null,
        total,
        lang,
        items: items.map((i) => ({ name: i.name, brand: i.brand, size: i.size, quantity: i.quantity, unitPrice: i.unitPrice })),
      })
      .then(() => {});

    window.open(waUrl, '_blank');
    clear();
  };

  if (items.length === 0)
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center gap-6 bg-ivory px-6 pt-24 text-center">
        <p className="text-wine/60">{tr(dict.errEmpty, lang)}</p>
        <Link to="/scents" className="btn-primary">{tr({ ar: 'تصفح العطور', en: 'Browse Fragrances', fr: 'Parcourir les Parfums' }, lang)}</Link>
      </div>
    );

  return (
    <div className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-10">
        <header className="text-center">
          <h1 className="font-display text-4xl font-semibold text-burgundy-dark sm:text-5xl">{tr(dict.title, lang)}</h1>
          <p className="mt-3 text-[14px] text-wine/60">{tr(dict.sub, lang)}</p>
          <div className="gold-line mt-5" />
        </header>

        <form onSubmit={submit} className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <div>
              <label className="label-lux">{tr(dict.name, lang)}</label>
              <input className="input-lux" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <p className="mt-1.5 text-[12px] text-burgundy">{errors.name}</p>}
            </div>
            <div>
              <label className="label-lux">{tr(dict.phone, lang)}</label>
              <input className="input-lux" type="tel" dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              {errors.phone && <p className="mt-1.5 text-[12px] text-burgundy">{errors.phone}</p>}
            </div>
            <div>
              <label className="label-lux">{tr(dict.notes, lang)}</label>
              <textarea className="input-lux min-h-[100px]" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>

          <div className="card-lux p-7">
            <h2 className="font-display text-xl font-semibold text-burgundy-dark">{tr(dict.details, lang)}</h2>
            <ul className="mt-4 space-y-3">
              {items.map((i) => (
                <li key={i.key} className="flex justify-between gap-3 text-[13px]">
                  <span className="text-wine/80">
                    {i.name} — {i.size} ml × {i.quantity}
                  </span>
                  <span className="font-semibold text-burgundy">{(i.unitPrice * i.quantity).toFixed(2)} {cur}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-burgundy/15 pt-4">
              <span className="text-[12px] uppercase tracking-luxe text-wine/60">{tr(dict.total, lang)}</span>
              <span className="font-display text-2xl font-semibold text-burgundy-dark">{total.toFixed(2)} {cur}</span>
            </div>
            <button type="submit" disabled={!waUrl} className="btn-primary mt-7 w-full">
              <MessageCircle size={17} />
              {tr(dict.send, lang)}
            </button>
            {!waUrl && (
              <p className="mt-4 border border-burgundy/20 bg-beige/30 p-4 text-center text-[12px] leading-relaxed text-wine/70">
                {tr(dict.setupNotice, lang)}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
