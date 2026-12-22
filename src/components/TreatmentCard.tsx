import { Baby, Crown, Gem, Layers, Scissors, ShieldPlus, Smile, Sparkles, Stethoscope, Wrench, type LucideIcon } from "lucide-react";
import { BOOK } from "../clinic";
import { t } from "../i18n";
import type { Treatment } from "../site";

const ICONS: Record<string, LucideIcon> = {
  checkup: Stethoscope, filling: ShieldPlus, kids: Baby, rootcanal: Wrench, crown: Crown, wisdom: Scissors,
  braces: Layers, aligners: Smile, whitening: Sparkles, implant: Gem, dentures: Smile,
};

export const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** One treatment: what it is, the sample price and the next step. `full` adds what is done and what to expect. */
export default function TreatmentCard({ item, full = false }: { item: Treatment; full?: boolean }) {
  const Icon = ICONS[item.id] ?? Smile;
  return (
    <article id={item.id} className="scroll-mt-24 grid content-start gap-3 rounded-[2rem] border border-line bg-white p-6">
      <span className="grid size-12 place-items-center rounded-2xl bg-peach text-accent"><Icon size={26} aria-hidden /></span>
      <h3 className="font-display text-2xl font-bold">{t(item.name)}</h3>
      <p className="text-muted">{t(item.text)}</p>
      <p className="font-display text-xl font-bold">{t("from")} {rupees(item.from)}{item.per && <span className="text-base font-normal text-muted"> {t(item.per)}</span>}</p>
      {full && (
        <>
          <p className="text-sm text-muted">{t(item.visit)} · {t(item.dentist)}</p>
          <ul className="grid gap-1.5 border-t border-line pt-3">
            {item.covers.map((c) => <li key={c} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{t(c)}</li>)}
          </ul>
          <p className="rounded-2xl bg-peach p-3 text-sm"><b>{t("What to expect:")}</b> {t(item.expect)}</p>
        </>
      )}
      <a className="btn mt-1 w-fit" href={`${BOOK}?treatment=${item.id}#book`}>{t("Book this")}</a>
    </article>
  );
}
