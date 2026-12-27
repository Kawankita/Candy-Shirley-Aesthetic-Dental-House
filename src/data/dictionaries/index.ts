import type { Locale } from "@/data/clinic";
import { en } from "./en";
import { id } from "./id";
import type { Dictionary } from "./types";

export const DICTIONARIES: Record<Locale, Dictionary> = { id, en };

export function getDictionary(lang: Locale): Dictionary {
  return DICTIONARIES[lang];
}

export type { Dictionary } from "./types";
