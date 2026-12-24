import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Save, X, LogOut, ShieldCheck, ArrowLeft, Package, Settings as SettingsIcon } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useLang } from '@/lib/useLang';
import { FAMILIES, familyLabel } from '@/lib/types';
import type { Fragrance, Settings } from '@/lib/types';

const dict = {
  title: { ar: 'لوحة إدارة فيرا', en: 'VERA Admin', fr: 'Admin VERA' },
  devMode: { ar: 'وضع التطوير', en: 'Development Mode', fr: 'Mode Développement' },
  devModeNote: {
    ar: 'لم يتم إعداد حساب مالك بعد — أنت في وضع تطوير محلي مفتوح. اربط حساباً حقيقياً عبر Supabase Auth لتفعيل الحماية الكاملة.',
    en: 'No owner account configured yet — you are in open local development mode. Connect a real account via Supabase Auth for full protection.',
    fr: "Aucun compte propriétaire n'est encore configuré — mode développement local ouvert. Connectez un vrai compte via Supabase Auth pour une protection complète.",
  },
  settingsTab: { ar: 'الإعدادات', en: 'Settings', fr: 'Paramètres' },
  fragrancesTab: { ar: 'العطور', en: 'Fragrances', fr: 'Parfums' },
  ordersTab: { ar: 'الطلبات', en: 'Orders', fr: 'Commandes' },
  whatsappNumber: { ar: 'رقم واتساب (دولي بدون +)', en: 'WhatsApp Number (international, no +)', fr: 'Numéro WhatsApp (international, sans +)' },
  price50: { ar: 'سعر ٥٠ مل', en: '50 ml Price', fr: 'Prix 50 ml' },
  price100: { ar: 'سعر ١٠٠ مل', en: '100 ml Price', fr: 'Prix 100 ml' },
  save: { ar: 'حفظ', en: 'Save', fr: 'Enregistrer' },
  saved: { ar: 'تم الحفظ بنجاح', en: 'Saved successfully', fr: 'Enregistré avec succès' },
  add: { ar: 'إضافة عطر جديد', en: 'Add New Fragrance', fr: 'Ajouter un Parfum' },
  edit: { ar: 'تعديل العطر', en: 'Edit Fragrance', fr: 'Modifier le Parfum' },
  nameEn: { ar: 'الاسم (إنجليزي)', en: 'Name (English)', fr: 'Nom (anglais)' },
  nameAr: { ar: 'الاسم (عربي)', en: 'Name (Arabic)', fr: 'Nom (arabe)' },
  nameFr: { ar: 'الاسم (فرنسي)', en: 'Name (French)', fr: 'Nom (français)' },
  brand: { ar: 'العلامة', en: 'Brand', fr: 'Marque' },
  brandAr: { ar: 'العلامة (عربي)', en: 'Brand (Arabic)', fr: 'Marque (arabe)' },
  family: { ar: 'العائلة العطرية', en: 'Fragrance Family', fr: 'Famille Olfactive' },
  descEn: { ar: 'الوصف (إنجليزي)', en: 'Description (English)', fr: 'Description (anglais)' },
  descAr: { ar: 'الوصف (عربي)', en: 'Description (Arabic)', fr: 'Description (arabe)' },
  descFr: { ar: 'الوصف (فرنسي)', en: 'Description (French)', fr: 'Description (français)' },
  notesTop: { ar: 'مقدمة العطر', en: 'Top Notes', fr: 'Notes de tête' },
  notesHeart: { ar: 'قلب العطر', en: 'Heart Notes', fr: 'Notes de cœur' },
  notesBase: { ar: 'قاعدة العطر', en: 'Base Notes', fr: 'Notes de fond' },
  imageUrl: { ar: 'رابط الصورة', en: 'Image URL', fr: 'URL de l’image' },
  imgSource: { ar: 'مصدر الصورة (للترخيص)', en: 'Image Source (for licensing)', fr: 'Source de l’image (licence)' },
  imgLicense: { ar: 'رخصة الصورة', en: 'Image License', fr: 'Licence de l’image' },
  available: { ar: 'متاح للبيع', en: 'Available', fr: 'Disponible' },
  confirmDelete: { ar: 'هل أنت متأكد من حذف هذا العطر؟', en: 'Delete this fragrance?', fr: 'Supprimer ce parfum ?' },
  noOrders: { ar: 'لا توجد طلبات بعد.', en: 'No orders yet.', fr: 'Aucune commande pour le moment.' },
  back: { ar: 'رجوع للموقع', en: 'Back to Site', fr: 'Retour au Site' },
  required: { ar: 'هذا الحقل مطلوب', en: 'This field is required', fr: 'Ce champ est requis' },
  cancel: { ar: 'إلغاء', en: 'Cancel', fr: 'Annuler' },
};

const emptyForm = {
  id: '' as string,
  name: '',
  brand: '',
  name_ar: '',
  name_fr: '',
  brand_ar: '',
  family: 'floral',
  description_en: '',
  description_ar: '',
  description_fr: '',
  top_notes: '',
  heart_notes: '',
  base_notes: '',
  image_url: '',
  image_source: '',
  image_license: '',
  available: true,
};

export default function Admin() {
  const { lang } = useLang();
  const [tab, setTab] = useState<'settings' | 'fragrances' | 'orders'>('settings');
  const [settings, setSettings] = useState<Settings>({ whatsapp_number: '', price_50: 0, price_100: 0 });
  const [fragrances, setFragrances] = useState<Fragrance[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [editing, setEditing] = useState<typeof emptyForm | null>(null);
  const [msg, setMsg] = useState('');
  const [errs, setErrs] = useState<Record<string, string>>({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [s, f, o] = await Promise.all([
      supabase.from('settings').select('*').limit(1).maybeSingle(),
      supabase.from('fragrances').select('*').order('sort_order'),
      supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(100),
    ]);
    if (s.data) setSettings(s.data as Settings);
    if (f.data) setFragrances(f.data as Fragrance[]);
    if (o.data) setOrders(o.data as any[]);
  };

  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(''), 2500);
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const existing = await supabase.from('settings').select('id').limit(1).maybeSingle();
    if (existing.data) {
      await supabase.from('settings').update(settings).eq('id', (existing.data as any).id);
    } else {
      await supabase.from('settings').insert(settings);
    }
    flash(tr(dict.saved, lang));
  };

  const saveFragrance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const errors: Record<string, string> = {};
    if (!editing.name.trim()) errors.name = tr(dict.required, lang);
    if (!editing.brand.trim()) errors.brand = tr(dict.required, lang);
    setErrs(errors);
    if (Object.keys(errors).length > 0) return;

    const payload = {
      name: editing.name,
      brand: editing.brand,
      name_ar: editing.name_ar || editing.name,
      name_fr: editing.name_fr || editing.name,
      brand_ar: editing.brand_ar || editing.brand,
      family: editing.family,
      description_en: editing.description_en,
      description_ar: editing.description_ar,
      description_fr: editing.description_fr,
      top_notes: editing.top_notes,
      heart_notes: editing.heart_notes,
      base_notes: editing.base_notes,
      image_url: editing.image_url || null,
      image_source: editing.image_source || null,
      image_license: editing.image_license || null,
      available: editing.available,
    };

    if (editing.id) {
      await supabase.from('fragrances').update(payload).eq('id', editing.id);
    } else {
      const maxOrder = await supabase.from('fragrances').select('sort_order').order('sort_order', { ascending: false }).limit(1).maybeSingle();
      await supabase.from('fragrances').insert({ ...payload, sort_order: ((maxOrder.data as any)?.sort_order ?? 0) + 1 });
    }
    setEditing(null);
    loadData();
    flash(tr(dict.saved, lang));
  };

  const deleteFragrance = async (id: string) => {
    if (!window.confirm(tr(dict.confirmDelete, lang))) return;
    await supabase.from('fragrances').delete().eq('id', id);
    loadData();
  };

  const label = (node: any) => tr(node, lang);

  return (
    <div className="min-h-screen bg-[#f5efe6] pb-24 pt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <h1 className="font-display text-3xl font-semibold text-burgundy-dark">{label(dict.title)}</h1>
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-luxe text-burgundy/60 hover:text-burgundy">
              <ArrowLeft size={15} className="rtl:rotate-180" />
              {label(dict.back)}
            </Link>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-4 border border-amber-300/60 bg-amber-50 p-5">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-600" />
          <div>
            <p className="text-[13px] font-semibold text-amber-800">{label(dict.devMode)}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-amber-700/90">{label(dict.devModeNote)}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-1 border-b border-burgundy/15">
          {([
            ['settings', SettingsIcon, dict.settingsTab],
            ['fragrances', Package, dict.fragrancesTab],
            ['orders', Save, dict.ordersTab],
          ] as const).map(([key, Icon, text]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-5 py-3 text-[13px] uppercase tracking-luxe transition-colors ${
                tab === key ? 'border-b-2 border-burgundy text-burgundy' : 'text-wine/50 hover:text-burgundy'
              }`}
            >
              <Icon size={15} />
              {label(text)}
            </button>
          ))}
        </div>

        {msg && <div className="mt-5 border border-green-300 bg-green-50 px-5 py-3 text-[13px] text-green-800">{msg}</div>}

        {tab === 'settings' && (
          <form onSubmit={saveSettings} className="card-lux mt-8 max-w-2xl space-y-5 p-8">
            <div>
              <label className="label-lux">{label(dict.whatsappNumber)}</label>
              <input
                className="input-lux"
                dir="ltr"
                value={settings.whatsapp_number}
                onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                placeholder="212600000000"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label-lux">{label(dict.price50)}</label>
                <input className="input-lux" type="number" min="0" step="0.01" value={settings.price_50} onChange={(e) => setSettings({ ...settings, price_50: Number(e.target.value) })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.price100)}</label>
                <input className="input-lux" type="number" min="0" step="0.01" value={settings.price_100} onChange={(e) => setSettings({ ...settings, price_100: Number(e.target.value) })} />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              <Save size={16} />
              {label(dict.save)}
            </button>
          </form>
        )}

        {tab === 'fragrances' && !editing && (
          <div className="mt-8">
            <button onClick={() => setEditing({ ...emptyForm })} className="btn-primary">
              <Plus size={16} />
              {label(dict.add)}
            </button>
            <div className="mt-6 space-y-3">
              {fragrances.map((f) => (
                <div key={f.id} className="card-lux flex items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-11 shrink-0 overflow-hidden bg-beige/40">
                      {f.image_url && <img src={f.image_url} alt={f.name} className="h-full w-full object-cover" />}
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-burgundy-dark">{f.name}</p>
                      <p className="text-[11px] text-wine/55">{f.brand} — {familyLabel(f.family, lang)}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() =>
                        setEditing({
                          id: f.id,
                          name: f.name,
                          brand: f.brand,
                          name_ar: f.name_ar,
                          name_fr: f.name_fr,
                          brand_ar: f.brand_ar,
                          family: f.family,
                          description_en: f.description_en,
                          description_ar: f.description_ar,
                          description_fr: f.description_fr,
                          top_notes: f.top_notes,
                          heart_notes: f.heart_notes,
                          base_notes: f.base_notes,
                          image_url: f.image_url ?? '',
                          image_source: f.image_source ?? '',
                          image_license: f.image_license ?? '',
                          available: f.available,
                        })
                      }
                      className="p-2.5 text-burgundy/60 hover:text-burgundy"
                      aria-label="edit"
                    >
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => deleteFragrance(f.id)} className="p-2.5 text-burgundy/60 hover:text-burgundy" aria-label="delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'fragrances' && editing && (
          <form onSubmit={saveFragrance} className="card-lux mt-8 space-y-5 p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-burgundy-dark">{editing.id ? label(dict.edit) : label(dict.add)}</h2>
              <button type="button" onClick={() => setEditing(null)} className="p-2 text-wine/50 hover:text-burgundy" aria-label="close">
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="label-lux">{label(dict.nameEn)} *</label>
                <input className="input-lux" dir="ltr" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
                {errs.name && <p className="mt-1 text-[12px] text-burgundy">{errs.name}</p>}
              </div>
              <div>
                <label className="label-lux">{label(dict.nameAr)}</label>
                <input className="input-lux" value={editing.name_ar} onChange={(e) => setEditing({ ...editing, name_ar: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.nameFr)}</label>
                <input className="input-lux" dir="ltr" value={editing.name_fr} onChange={(e) => setEditing({ ...editing, name_fr: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="label-lux">{label(dict.brand)} *</label>
                <input className="input-lux" dir="ltr" value={editing.brand} onChange={(e) => setEditing({ ...editing, brand: e.target.value })} />
                {errs.brand && <p className="mt-1 text-[12px] text-burgundy">{errs.brand}</p>}
              </div>
              <div>
                <label className="label-lux">{label(dict.brandAr)}</label>
                <input className="input-lux" value={editing.brand_ar} onChange={(e) => setEditing({ ...editing, brand_ar: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.family)}</label>
                <select className="input-lux" value={editing.family} onChange={(e) => setEditing({ ...editing, family: e.target.value })}>
                  {FAMILIES.map((f) => (
                    <option key={f} value={f}>{familyLabel(f, lang)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="label-lux">{label(dict.descEn)}</label>
                <textarea className="input-lux min-h-[90px]" dir="ltr" value={editing.description_en} onChange={(e) => setEditing({ ...editing, description_en: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.descAr)}</label>
                <textarea className="input-lux min-h-[90px]" value={editing.description_ar} onChange={(e) => setEditing({ ...editing, description_ar: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.descFr)}</label>
                <textarea className="input-lux min-h-[90px]" dir="ltr" value={editing.description_fr} onChange={(e) => setEditing({ ...editing, description_fr: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="label-lux">{label(dict.notesTop)}</label>
                <input className="input-lux" value={editing.top_notes} onChange={(e) => setEditing({ ...editing, top_notes: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.notesHeart)}</label>
                <input className="input-lux" value={editing.heart_notes} onChange={(e) => setEditing({ ...editing, heart_notes: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.notesBase)}</label>
                <input className="input-lux" value={editing.base_notes} onChange={(e) => setEditing({ ...editing, base_notes: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className="label-lux">{label(dict.imageUrl)}</label>
                <input className="input-lux" dir="ltr" value={editing.image_url} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.imgSource)}</label>
                <input className="input-lux" dir="ltr" value={editing.image_source} onChange={(e) => setEditing({ ...editing, image_source: e.target.value })} />
              </div>
              <div>
                <label className="label-lux">{label(dict.imgLicense)}</label>
                <input className="input-lux" dir="ltr" value={editing.image_license} onChange={(e) => setEditing({ ...editing, image_license: e.target.value })} />
              </div>
            </div>
            <label className="flex items-center gap-3 text-[13px] text-wine/80">
              <input type="checkbox" checked={editing.available} onChange={(e) => setEditing({ ...editing, available: e.target.checked })} className="h-4 w-4 accent-[#651629]" />
              {label(dict.available)}
            </label>
            <div className="flex gap-3">
              <button type="submit" className="btn-primary">
                <Save size={16} />
                {label(dict.save)}
              </button>
              <button type="button" onClick={() => setEditing(null)} className="btn-outline">
                {label(dict.cancel)}
              </button>
            </div>
          </form>
        )}

        {tab === 'orders' && (
          <div className="mt-8 space-y-3">
            {orders.length === 0 ? (
              <p className="py-16 text-center text-wine/50">{label(dict.noOrders)}</p>
            ) : (
              orders.map((o) => (
                <div key={o.id} className="card-lux p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-burgundy-dark">{o.customer_name} — {o.customer_phone}</p>
                      <p className="mt-1 text-[12px] text-wine/55">
                        {new Date(o.created_at).toLocaleString()} · {o.lang?.toUpperCase()}
                      </p>
                    </div>
                    <span className="font-display text-xl font-semibold text-burgundy">{Number(o.total).toFixed(2)} MAD</span>
                  </div>
                  <ul className="mt-3 space-y-1 border-t border-burgundy/10 pt-3 text-[12px] text-wine/70">
                    {((o.items as any[]) ?? []).map((it, i) => (
                      <li key={i}>• {it.name} ({it.brand}) — {it.size} ml × {it.quantity}</li>
                    ))}
                  </ul>
                  {o.notes && <p className="mt-2 text-[12px] italic text-wine/50">{o.notes}</p>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function tr(node: { ar: string; en: string; fr: string }, lang: 'ar' | 'en' | 'fr') {
  return node[lang];
}
