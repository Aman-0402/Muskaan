import { Languages, MessageCircle, Smile, WalletCards } from "lucide-react";
import { t } from "../i18n";
import { TREATMENTS } from "../site";

/** Four things a patient wants to know before anything else. */
export default function Facts() {
  const items = [
    { icon: Smile, head: t("{count} treatments, 2 dentists", { count: TREATMENTS.length }), text: t("For the whole family, from a first check-up to implants.") },
    { icon: WalletCards, head: t("Cost told first"), text: t("You hear the price before any treatment starts.") },
    { icon: MessageCircle, head: t("Book on WhatsApp"), text: t("Pick a day, send one message. The clinic confirms your time.") },
    { icon: Languages, head: t("English and Hindi"), text: t("Switch the language at the top of any page.") },
  ];
  return (
    <section className="wrap py-8 md:py-10" aria-label={t("At a glance")}>
      <ul className="facts" data-reveal>
        {items.map(({ icon: Icon, head, text }) => (
          <li key={head}>
            <Icon size={24} aria-hidden />
            <b>{head}</b>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
