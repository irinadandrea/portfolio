import { site, ui, type Lang } from "./content";

export const whatsappUrl = (lang: Lang) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(ui.contact.waText[lang])}`;

export const gmailUrl = (lang: Lang) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(ui.contact.mailSubject[lang])}`;
