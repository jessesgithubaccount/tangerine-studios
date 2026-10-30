import { SITE } from './data/site.js';

// Builds a WhatsApp link with a ready-typed message.
export const wa = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

// 40000 -> "40,000"
export const formatNumber = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
