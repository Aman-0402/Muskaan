import { MapPin, Phone, UserPlus } from "lucide-react";
import { PageHead } from "../components/Blocks";
import DayLine from "../components/DayLine";
import MapEmbed from "../components/MapEmbed";
import SaveContact from "../components/SaveContact";
import { directions } from "../clinic";
import { getLang, rich, t } from "../i18n";
import { groupHours } from "../logic.js";
import { useNow } from "../motion";
import { CLINIC } from "../site";

export default function Contact() {
  const now = useNow();
  return (
    <>
      <PageHead title="Contact" text="Check today's hours, find your way here and message us." />
      <section className="wrap grid gap-6 py-14 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="title">{t("Timings")}</h2>
          <table className="mt-6 w-full text-left text-lg">
            <tbody>
              {groupHours(CLINIC.hours, getLang()).map(({ days, label, text }) => (
                <tr key={label} className={`border-b border-line ${days.includes(now.day) ? "bg-sun-soft font-bold" : ""}`}>
                  <th scope="row" className="p-3 font-[inherit]">{label}</th>
                  <td className="p-3">{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8"><DayLine /></div>
        </div>
        <div data-reveal>
          <h2 className="title">{t("Find us")}</h2>
          <p className="mt-6 text-lg text-muted">{t(CLINIC.address)}</p>
          {CLINIC.phone && (
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="btn btn-lg" href={`tel:+91${CLINIC.phone}`}><Phone size={20} aria-hidden />{t("Call")} {CLINIC.phone.slice(0, 5)} {CLINIC.phone.slice(5)}</a>
              <SaveContact className="btn btn-lg"><UserPlus size={20} aria-hidden />{t("Add to contacts")}</SaveContact>
            </div>
          )}
          <MapEmbed />
          <a className="btn mt-4" href={directions} target="_blank" rel="noreferrer"><MapPin size={18} aria-hidden />{t("Open in Google Maps")}</a>
          <p className="mt-4 rounded-2xl bg-sun-soft p-4">
            {rich("For swelling of the face, a fever or trouble breathing, go to the nearest hospital or call {link}. Do not wait for a reply on WhatsApp.", { link: <a className="font-bold underline" href="tel:112">112</a> })}
          </p>
        </div>
      </section>
    </>
  );
}
