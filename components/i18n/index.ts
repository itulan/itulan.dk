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

const i18n = new I18n(locales, defaultLocale, isLocaleLeaf);

export function getI18nText<
  Code extends ExpandKey<LocaleLeaf, (typeof locales)[Locale]>,
  R extends boolean = true,
>(
  code: Code,
  locale: Locale = defaultLocale,
  required?: R,
):
  | ResolvePath<LocaleLeaf, (typeof locales)[typeof defaultLocale], Code>
  | (R extends true ? never : null) {
  return i18n.getText(code, locale, required as true);
}
