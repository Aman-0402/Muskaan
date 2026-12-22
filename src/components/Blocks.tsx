import type { ReactNode } from "react";
import { t } from "../i18n";
import { TOOTH } from "./Loader";

/** The coral band that opens every page but Home. */
export function PageHead({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-accent text-white">
      <svg className="pointer-events-none absolute -right-6 -bottom-10 h-64 w-52 rotate-12 opacity-15 sm:right-16 sm:h-96 sm:w-80" viewBox="0 0 120 150" aria-hidden>
        <path d={TOOTH} fill="white" />
      </svg>
      <div className="wrap relative py-12 sm:py-16">
        <h1 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">{t(title)}</h1>
        <p className="mt-4 max-w-[52ch] text-xl text-white/90">{t(text)}</p>
        {children}
      </div>
    </section>
  );
}

/** A heading with a short line under it. */
export function SectionHead({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <div data-reveal className="max-w-[60ch]">
      <h2 id={id} className="title text-balance">{t(title)}</h2>
      {text && <p className="mt-3 text-lg text-muted">{t(text)}</p>}
    </div>
  );
}
