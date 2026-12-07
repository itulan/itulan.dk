import { I18n } from "@tobio0310/i18n";
import type { ExpandKey, ResolvePath, ValidNode } from "@tobio0310/json-walker";

//import da from "./da-DK";
import en from "./en";
import { isLocaleLeaf, LocaleLeaf } from "./types";

const locales = {
  en,
  //da,
} satisfies Record<string, ValidNode<LocaleLeaf>>;
// if new locales are added, remember to update sitemap settings in vite.config.ts

export type Locale = keyof typeof locales;
export const validLocales = Object.keys(locales) as Locale[];
export const defaultLocale = "en";
type LocaleData = (typeof locales)[typeof defaultLocale];
export type Codes = ExpandKey<LocaleLeaf, LocaleData>;
export type ResolvedCode<Code extends Codes, R extends boolean> =
  ResolvePath<LocaleLeaf, LocaleData, Code> | (R extends true ? never : null);

const i18n = new I18n(locales, defaultLocale, isLocaleLeaf);

export function getI18nText<Code extends Codes, R extends boolean = true>(
  code: Code,
  locale: Locale = defaultLocale,
  required?: R,
): ResolvedCode<Code, R> {
  return i18n.getText(code, locale, required as true);
}
