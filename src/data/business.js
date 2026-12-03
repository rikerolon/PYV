const phone = (import.meta.env.VITE_PYV_WHATSAPP ?? '').trim().replace(/[+\s-]/g, '');
const instagram = (import.meta.env.VITE_PYV_INSTAGRAM ?? '').trim().replace(/^@/, '');

export const instagramUrl = /^[\w.]{1,30}$/.test(instagram)
  ? `https://www.instagram.com/${instagram}/`
  : null;

export function whatsAppUrl(message) {
  return /^506\d{8}$/.test(phone) ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : null;
}
