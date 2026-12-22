import { useState } from "react";
import { PageHead } from "../components/Blocks";
import TreatmentCard from "../components/TreatmentCard";
import { t } from "../i18n";
import { KINDS, TREATMENTS, type Kind } from "../site";

export default function Treatments() {
  const [kind, setKind] = useState<Kind | "all">("all");
  const shown = TREATMENTS.filter((x) => kind === "all" || x.kind === kind);
  return (
    <>
      <PageHead title="Treatments" text="Eleven treatments, each with a sample starting price and what to expect. The dentist confirms the real cost after the check-up." />
      <section className="wrap py-14">
        <div role="group" aria-label={t("Kind of treatment")} className="flex flex-wrap gap-2">
          {[{ id: "all", label: "All" }, ...KINDS].map((k) => (
            <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id as Kind | "all")}
              className="btn min-h-11 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white">{t(k.label)}</button>
          ))}
        </div>
        <p role="status" className="mt-4 text-muted">{t("{count} treatments shown. Prices are samples, from the lowest case.", { count: shown.length })}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((x) => <TreatmentCard key={x.id} item={x} full />)}
        </div>
      </section>
    </>
  );
}
