import { Fragment, useSyncExternalStore, type ReactNode } from "react";
import { HI } from "./hi.js";
import { loc } from "./locale.js";

export type Lang = "en" | "hi";

const KEY = "muskaan-lang";
const valid = (value: unknown): value is Lang => value === "en" || value === "hi";

/** ?lang=hi in the address wins, then the saved choice, then the browser's language. */
function first(): Lang {
  try {
    const asked = new URLSearchParams(location.search).get("lang");
    if (valid(asked)) return asked;
    const saved = localStorage.getItem(KEY);
    if (valid(saved)) return saved;
  } catch { /* private mode: no saved choice */ }
  return navigator.language?.toLowerCase().startsWith("hi") ? "hi" : "en";
}

let current: Lang = first();
const listeners = new Set<() => void>();
const original = typeof document === "undefined" ? "" : document.title;

function apply() {
  document.documentElement.lang = current === "hi" ? "hi-IN" : "en-IN";
  document.title = original.split(" | ").map((part) => t(part)).join(" | ");
}

export const getLang = () => current;

export function setLang(next: Lang) {
  current = next;
  try { localStorage.setItem(KEY, next); } catch { /* private mode */ }
  apply();
  listeners.forEach((listener) => listener());
}

/** Re-draws the page that calls it whenever the language changes. */
export const useLang = () =>
  useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => current);

/** English words noticed with no Hindi yet (development only). */
const missing = new Set<string>();
if (import.meta.env.DEV) (window as unknown as { __missing: Set<string> }).__missing = missing;

const fill = (text: string, vars?: Record<string, string | number>) =>
  vars ? text.replace(/\{(\w+)\}/g, (whole, name) => (name in vars ? String(vars[name]) : whole)) : text;

/** The text in the chosen language. English text is its own key; {name} marks a blank to fill. */
export function t(text: string, vars?: Record<string, string | number>): string {
  if (current === "en") return fill(text, vars);
  const hindi = (HI as Record<string, string>)[text];
  if (hindi === undefined && import.meta.env.DEV) missing.add(text);
  return fill(hindi ?? text, vars);
}

/** Like `t`, but the blanks are filled with elements, such as links. */
export function rich(text: string, parts: Record<string, ReactNode>): ReactNode {
  const source = current === "en" ? text : ((HI as Record<string, string>)[text] ?? text);
  if (current === "hi" && !(text in HI) && import.meta.env.DEV) missing.add(text);
  return source.split(/(\{\w+\})/).map((piece, i) => {
    const name = /^\{(\w+)\}$/.exec(piece)?.[1];
    return <Fragment key={i}>{name && name in parts ? parts[name] : piece}</Fragment>;
  });
}

export const dayName = (day: number) => loc(current).days[day];

if (typeof document !== "undefined") apply();
