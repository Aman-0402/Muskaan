import { Appointment } from "../components/Appointment";
import { PageHead } from "../components/Blocks";
import Question from "../components/Question";

export default function Book() {
  return (
    <>
      <PageHead title="Book a visit" text="Choose a dentist, a treatment and a day. We reply on WhatsApp to confirm your time." />
      <section id="book" className="wrap scroll-mt-24 py-14"><Appointment /></section>
      <section className="wrap pb-14"><Question /></section>
    </>
  );
}
