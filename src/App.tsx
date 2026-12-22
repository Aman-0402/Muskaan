import { useEffect } from "react";
import { MessageCircle, Phone } from "lucide-react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { BOOK, enquiry } from "./clinic";
import { useLang, t } from "./i18n";
import { useMotion } from "./motion";
import About from "./pages/About";
import Book from "./pages/Book";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Treatments from "./pages/Treatments";
import { CLINIC } from "./site";

const views = { home: Home, treatments: Treatments, book: Book, about: About, contact: Contact, notfound: NotFound };

export default function App({ page }: { page: keyof typeof views }) {
  const Page = views[page];
  useMotion();
  useLang();

  // The page is drawn after the browser looks for #section, so jump there once it exists.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a href="#main" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-20 focus:translate-y-0">{t("Skip to content")}</a>
      <Header page={page} />
      <main id="main" tabIndex={-1} className="overflow-x-clip outline-none"><Page /></main>

      <Footer />

      <nav aria-label={t("Quick actions")} className="quickbar fixed inset-x-0 bottom-0 z-20 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {CLINIC.phone && <a className="btn flex-1 whitespace-nowrap" href={`tel:+91${CLINIC.phone}`}><Phone size={18} aria-hidden />{t("Call")}</a>}
        <a className="btn flex-1" href={enquiry()} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-primary flex-1" href={BOOK}>{t("Book")}</a>
      </nav>
    </>
  );
}
