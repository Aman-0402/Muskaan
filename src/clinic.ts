import { getLang, t } from "./i18n";
import { time12, whatsappUrl } from "./logic.js";
import { loc } from "./locale.js";
import { CLINIC } from "./site";

const base = import.meta.env.BASE_URL;

export const PAGES = [
  { id: "home", label: "Home", href: base },
  { id: "treatments", label: "Treatments", href: `${base}treatments/` },
  { id: "book", label: "Book", href: `${base}book/` },
  { id: "about", label: "About", href: `${base}about/` },
  { id: "contact", label: "Contact", href: `${base}contact/` },
];
export const BOOK = `${base}book/`;
export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.mapQuery)}`;
/** The general WhatsApp enquiry link, in the language being shown. */
export const enquiry = () => whatsappUrl(CLINIC.phone, t("Hello {name}, I want to ask about an appointment.", { name: CLINIC.name }));
export const sessions = (day: number, lang = getLang()) =>
  CLINIC.hours[day]?.map(([from, to]) => `${time12(from)} ${loc(lang).to} ${time12(to)}`).join(", ") || loc(lang).closed;
