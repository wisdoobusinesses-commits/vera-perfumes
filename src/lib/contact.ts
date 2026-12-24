export const WHATSAPP = '23594061848';
export const INSTAGRAM = 'https://www.instagram.com/vera_perfume34/';
export const FACEBOOK = 'https://www.facebook.com/share/1AWwZno63Q/?mibextid=wwXIfr';
export const EMAIL = 'veraperfumes000@gmail.com';
export const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const orderMsg = {
  ar: (p: string) => `مرحباً VERA، أريد طلب عطر ${p}`,
  en: (p: string) => `Hello VERA, I would like to order ${p}`,
  fr: (p: string) => `Bonjour VERA, je souhaite commander ${p}`,
};
