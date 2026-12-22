import type { ReactNode } from "react";
import { clinicVCard } from "../logic.js";
import { CLINIC } from "../site";

/** Saves the clinic as a contact (.vcf). The file is built in the browser when tapped. */
export default function SaveContact({ className, children }: { className: string; children: ReactNode }) {
  const save = () => {
    const url = URL.createObjectURL(new Blob([clinicVCard(CLINIC)], { type: "text/vcard;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${CLINIC.name}.vcf` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };
  return <button type="button" className={className} onClick={save}>{children}</button>;
}
