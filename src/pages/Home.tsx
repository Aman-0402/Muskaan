import { CalendarCheck, Search } from "lucide-react";
import { SectionHead } from "../components/Blocks";
import Facts from "../components/Facts";
import Finder from "../components/Finder";
import FirstVisit from "../components/FirstVisit";
import { HeroArt } from "../components/SmileArt";
import TreatmentCard from "../components/TreatmentCard";
import Viewer from "../components/Viewer";
import { BOOK, PAGES } from "../clinic";
import { getLang, t } from "../i18n";
import { openStatus } from "../logic.js";
import { useNow } from "../motion";
import { CLINIC, treatment } from "../site";

const POPULAR = ["checkup", "filling", "rootcanal", "braces", "whitening", "implant"];

export default function Home() {
  const now = useNow();
  const status = openStatus(CLINIC.hours, now, getLang());
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-16">
          <div className="grid content-start gap-5">
            <p className={`inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5 font-semibold ${status.open ? "bg-open-soft text-open" : "bg-sun-soft text-closed"}`}>
              <span className="live-dot size-2.5 shrink-0 rounded-full bg-current" aria-hidden />{status.text}
            </p>
            <h1 className="font-display text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl xl:text-7xl">{t("A dentist who tells you the cost first, and never rushes")}</h1>
            <p className="max-w-[48ch] text-xl text-muted">{t("Muskaan looks after the whole family, from a first check-up to braces and implants. Find what hurts, see your teeth in 3D, then book on WhatsApp.")}</p>
            <div className="flex flex-wrap gap-3">
              <a className="btn btn-primary btn-lg" href={BOOK}><CalendarCheck size={20} aria-hidden />{t("Book a visit")}</a>
              <a className="btn btn-lg" href="#finder"><Search size={20} aria-hidden />{t("Find what hurts")}</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[34rem]">
            <HeroArt />
            <p className="absolute top-[12%] left-0 rounded-2xl bg-white px-4 py-2 font-bold shadow-lg shadow-ink/10 sm:-left-4">{t("Painless care")}</p>
            <p className="absolute right-0 bottom-[22%] rounded-2xl bg-white px-4 py-2 font-bold shadow-lg shadow-ink/10 sm:-right-2">{t("Cost told first")}</p>
            <p className="absolute bottom-[6%] left-[8%] rounded-2xl bg-sun px-4 py-2 font-bold shadow-lg shadow-ink/10">{t("Kids welcome")}</p>
          </div>
        </div>
      </section>

      <Facts />
      <Finder />
      <Viewer />

      <section className="wrap py-14 sm:py-20" aria-labelledby="treat-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead id="treat-title" title="Popular treatments" text="Sample starting prices. The dentist confirms the real cost after the check-up." />
          <a className="btn btn-lg" href={PAGES[1].href}>{t("All treatments")}</a>
        </div>
        <div data-reveal className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {POPULAR.map((id) => <TreatmentCard key={id} item={treatment(id)} />)}
        </div>
      </section>

      <FirstVisit />

      <section className="wrap pb-14">
        <div data-reveal className="grid justify-items-start gap-4 rounded-[2rem] bg-accent p-8 text-white sm:p-14">
          <h2 className="max-w-[20ch] font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">{t("Ready for a check-up?")}</h2>
          <p className="max-w-[46ch] text-xl text-white/90">{t("Pick a day. Send one message. We reply to confirm your time.")}</p>
          <a className="btn btn-lg btn-sun" href={BOOK}>{t("Book a visit")}</a>
        </div>
      </section>
    </>
  );
}
