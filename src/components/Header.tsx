import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOK, PAGES } from "../clinic";
import { getLang, setLang, t } from "../i18n";
import { CLINIC } from "../site";
import { TOOTH } from "./Loader";

export function Logo() {
  return (
    <a href={PAGES[0].href} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight min-[360px]:gap-2.5 min-[360px]:text-2xl">
      <svg viewBox="20 6 80 136" className="h-9 w-6 min-[360px]:h-10 min-[360px]:w-7" aria-hidden>
        <path d={TOOTH} className="fill-accent" />
        <path d="M44 40c4-8 12-9 16-4" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      </svg>
      {CLINIC.name}
    </a>
  );
}

/** Shows the other language's own name, so a reader can always find it. */
function LanguageSwitch() {
  const other = getLang() === "hi" ? "en" : "hi";
  return (
    <button type="button" className="btn min-h-11 px-3 min-[360px]:px-4" lang={other} onClick={() => setLang(other)}
      aria-label={other === "hi" ? "हिन्दी में देखें" : "View in English"}>
      {other === "hi" ? "हिन्दी" : "English"}
    </button>
  );
}

export default function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  const links = PAGES.map((p) => (
    <a key={p.id} href={p.href} aria-current={p.id === page ? "page" : undefined} className="nav-link">{t(p.label)}</a>
  ));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex min-h-18 items-center justify-between gap-2 sm:gap-4">
        <Logo />
        <nav aria-label={t("Main")} className="hidden gap-1 lg:flex">{links}</nav>
        <div className="flex items-center gap-1.5 min-[360px]:gap-2">
          <LanguageSwitch />
          <a className="btn btn-primary hidden md:inline-flex" href={BOOK}>{t("Book a visit")}</a>
          <button className="btn size-11 px-0 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={t("Menu")}>
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      {open && <nav id="menu" aria-label={t("Main")} className="menu wrap grid gap-1 pb-4 lg:hidden">{links}</nav>}
    </header>
  );
}
