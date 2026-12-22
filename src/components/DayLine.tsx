import { dayName, getLang } from "../i18n";
import { dayPercent, openStatus, time12 } from "../logic.js";
import { sessions } from "../clinic";
import { useNow } from "../motion";
import { CLINIC } from "../site";

const START = "08:00";
const END = "22:00";
const at = (time: string) => dayPercent(time, START, END);

/** Today's opening hours on one bar, with a marker for the time right now. */
export default function DayLine() {
  const now = useNow();
  const status = openStatus(CLINIC.hours, now, getLang());
  const today = CLINIC.hours[now.day] ?? [];

  return (
    <div data-reveal className="rounded-[2rem] border border-line bg-white p-6 sm:p-10">
      <p className={`inline-flex items-center gap-3 rounded-full px-5 py-2 font-display text-2xl font-bold sm:text-3xl ${status.open ? "bg-open-soft text-open" : "bg-sun-soft text-closed"}`}>
        <span className="live-dot size-3 shrink-0 rounded-full bg-current" aria-hidden />{status.text}
      </p>
      <p className="mt-2 text-muted">{dayName(now.day)}: {sessions(now.day)}</p>
      <div className="relative mt-12 h-4 rounded-full bg-ink/10" aria-hidden>
        {today.map(([from, to]) => (
          <span key={from} className="absolute inset-y-0 rounded-full bg-accent/80" style={{ left: `${at(from)}%`, width: `${at(to) - at(from)}%` }} />
        ))}
        <span className="absolute -top-3 h-10 w-1 -translate-x-1/2 rounded bg-ink" style={{ left: `${at(now.time)}%` }}>
          <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 text-sm font-bold">Now</span>
        </span>
      </div>
      <div className="mt-4 flex justify-between text-sm text-muted" aria-hidden>
        <span>{time12(START)}</span><span>{time12("15:00")}</span><span>{time12(END)}</span>
      </div>
    </div>
  );
}
