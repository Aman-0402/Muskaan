import { TOOTH } from "./Loader";

/** A drawn smile of upper and lower teeth. Used where 3D is not started: phones, and before the viewer loads. */
export function SmileRow({ className = "" }: { className?: string }) {
  const upper = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ x: 30 + i * 40, h: i === 0 || i === 6 ? 44 : i === 1 || i === 5 ? 54 : 64, y: i === 0 || i === 6 ? 52 : i === 1 || i === 5 ? 36 : 26 }));
  return (
    <svg viewBox="0 0 300 150" className={className} aria-hidden>
      <path d="M8 40Q150-30 292 40L292 56Q150 -4 8 56Z" fill="var(--color-peach)" />
      {upper.map((t) => <rect key={t.x} x={t.x - 17} y={t.y} width="34" height={t.h} rx="14" fill="white" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" />)}
      <path d="M8 100Q150 190 292 100L292 112Q150 202 8 112Z" fill="var(--color-peach)" />
      {upper.map((t) => <rect key={`l${t.x}`} x={t.x - 17} y={140 - t.y - t.h * 0.7} width="34" height={t.h * 0.7} rx="12" fill="white" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" />)}
    </svg>
  );
}

/** The hero picture: one large tooth with a sparkle, on soft shapes. */
export function HeroArt() {
  return (
    <svg viewBox="0 0 440 440" className="w-full" aria-hidden>
      <circle cx="220" cy="220" r="200" fill="var(--color-peach)" />
      <circle cx="330" cy="90" r="46" fill="var(--color-sun)" opacity="0.7" />
      <circle cx="80" cy="340" r="34" fill="var(--color-mint)" />
      <g transform="translate(112 56) scale(1.95)">
        <path d={TOOTH} fill="white" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M42 36c3-7 11-9 16-4" stroke="var(--color-peach)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M44 64Q60 76 76 64" stroke="var(--color-accent)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="48" cy="52" r="3.5" fill="var(--color-ink)" />
        <circle cx="72" cy="52" r="3.5" fill="var(--color-ink)" />
      </g>
      <path className="sparkle" d="M360 190l8 22 22 8-22 8-8 22-8-22-22-8 22-8z" fill="var(--color-sun)" />
      <path className="sparkle" style={{ animationDelay: "0.7s" }} d="M84 150l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="var(--color-accent)" />
    </svg>
  );
}
