// The tooth pain finder: where it hurts and what it feels like, to a likely cause and the next step.
// This is guidance, not a diagnosis. Texts are English and go through t() in the page.

export const AREAS = [
  { id: "front", label: "Front teeth" },
  { id: "upper", label: "Upper back teeth" },
  { id: "lower", label: "Lower back teeth" },
  { id: "wisdom", label: "Far back (wisdom tooth)" },
  { id: "jaw", label: "Jaw or ear side" },
];

export const SYMPTOMS = [
  { id: "cold", label: "Sharp pain with cold, hot or sweet" },
  { id: "throb", label: "Throbbing pain, worse at night" },
  { id: "chew", label: "Pain when biting or chewing" },
  { id: "gum", label: "Bleeding or swollen gums" },
  { id: "broken", label: "Broken, chipped or knocked-out tooth" },
  { id: "swell", label: "Swelling, pus or a bad taste" },
];

const BASE = {
  cold: { cause: "A sensitive tooth or a small cavity", why: "The hard outer layer is worn or has a hole, so cold, heat and sugar reach the nerve.", treat: ["filling", "checkup"], urgency: "soon", tip: "Use a soft brush and a toothpaste for sensitive teeth. Avoid very cold drinks until you are seen." },
  throb: { cause: "A deep cavity that has reached the nerve", why: "Throbbing that wakes you at night usually means the nerve is inflamed or infected.", treat: ["rootcanal", "filling"], urgency: "today", tip: "Rinse with warm salt water. A common pain tablet can help if it suits you. It will not fix the cause." },
  chew: { cause: "A cracked tooth or a high or loose filling", why: "Pain on pressure means something is moving or split when the teeth meet.", treat: ["crown", "filling"], urgency: "soon", tip: "Chew on the other side and avoid hard food until you are seen." },
  gum: { cause: "Gum disease, usually from plaque and tartar", why: "Plaque left on the teeth makes gums red, puffy and bleed when you brush.", treat: ["checkup"], urgency: "soon", tip: "Keep brushing gently twice a day. Bleeding that stops after a few days of good brushing is a good sign, but a cleaning is still needed." },
  broken: { cause: "A tooth injury", why: "A chip or a knocked-out tooth is best treated within hours, not days.", treat: ["filling", "crown"], urgency: "today", tip: "Keep a knocked-out tooth in milk, never dry, hold it by the crown and come at once. Do not scrub it." },
  swell: { cause: "An abscess, which is an infection near a tooth", why: "Pus, a bad taste or swelling means an infection that will not clear by itself.", treat: ["rootcanal"], urgency: "today", tip: "Rinse with warm salt water. Do not press or pop it. Do not wait." },
};

const WISDOM = { cause: "A wisdom tooth that is stuck or infected", why: "Wisdom teeth are the last to come and often have no room, so food and germs collect around them.", treat: ["wisdom", "checkup"], tip: "Rinse with warm salt water after meals and keep the area clean. Avoid chewing on that side." };
const JAW = { cause: "Clenching, grinding or a strained jaw joint", why: "Pain near the ear or along the jaw often comes from clenching or grinding, often at night, or from a tooth on that side.", treat: ["checkup"], urgency: "soon", tip: "Eat soft food, hold a warm cloth on the sore side and try not to clench in the day." };

/** The likely cause and next step for one area and one symptom. */
export function advise(area, symptom) {
  const base = BASE[symptom];
  if (!base || !AREAS.some((a) => a.id === area)) return null;
  if (area === "jaw") return { ...JAW, area, symptom };
  if (area === "wisdom" && ["throb", "chew", "gum", "swell"].includes(symptom)) {
    return { ...WISDOM, urgency: symptom === "swell" || symptom === "throb" ? "today" : "soon", area, symptom };
  }
  return { ...base, area, symptom };
}

/** One line for the WhatsApp message. `labels` are the area and symptom words in the shown language. */
export function finderNote(area, symptom, labels) {
  const found = advise(area, symptom);
  return found ? `${labels.area}: ${labels.symptom}` : "";
}

/** When to skip the website and go to a hospital. Shown beside every result. */
export const EMERGENCY = "Swelling of the face or neck, a fever, or trouble breathing or swallowing: go to a hospital emergency now.";
