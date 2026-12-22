import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { t } from "../i18n";
import { whatsappUrl } from "../logic.js";
import { CLINIC } from "../site";

/** A short question for the clinic, with no booking. */
export default function Question() {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const send = (e: FormEvent) => {
    e.preventDefault();
    const who = name.trim() || t("a patient");
    window.open(whatsappUrl(CLINIC.phone, t("Hello {clinic}, this is {who}. {text}", { clinic: CLINIC.name, who, text: text.trim() })), "_blank", "noopener");
  };
  return (
    <form data-reveal onSubmit={send} className="grid gap-4 rounded-[2rem] border border-line bg-white p-6 sm:p-10">
      <h2 className="font-display text-3xl font-bold">{t("Just a question?")}</h2>
      <p className="text-muted">{t("Ask about a price, a treatment or a worry. No booking needed.")}</p>
      <label className="label">{t("Your name (optional)")}
        <input className="field" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="label">{t("Your question")}
        <textarea className="field min-h-24 py-2" required maxLength={300} value={text} onChange={(e) => setText(e.target.value)} />
        <span className="text-right text-xs font-normal text-muted">{text.length}/300</span>
      </label>
      <button className="btn btn-lg" type="submit"><MessageCircle size={20} aria-hidden />{t("Send on WhatsApp")}</button>
    </form>
  );
}
