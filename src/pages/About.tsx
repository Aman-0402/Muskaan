import { PageHead, SectionHead } from "../components/Blocks";
import Faq from "../components/Faq";
import Team from "../components/Team";
import { t } from "../i18n";

const PROMISES = [
  ["We explain first", "You see what we see, in plain words, before anything is done."],
  ["Cost before treatment", "The price is told up front, and no treatment starts without your yes."],
  ["No rush", "Visits are booked with time to talk, and a hand signal stops everything."],
];

export default function About() {
  return (
    <>
      <PageHead title="About Muskaan" text="A family dental clinic that explains first, treats gently and tells you the cost up front." />
      <section className="wrap py-14 sm:py-20" aria-labelledby="promise-title">
        <SectionHead id="promise-title" title="How we work" />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {PROMISES.map(([title, text]) => (
            <li key={title} data-reveal className="rounded-[2rem] bg-peach p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold">{t(title)}</h3>
              <p className="mt-2 text-lg">{t(text)}</p>
            </li>
          ))}
        </ul>
      </section>
      <Team />
      <Faq />
    </>
  );
}
