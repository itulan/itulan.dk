import { I18n } from "@tobio0310/i18n";
import type { ExpandKey, ResolvePath, ValidNode } from "@tobio0310/json-walker";
import React from "react";

//import daDK from "./da-DK";
import enUS from "./en-US";
import {
  InformationSubject,
  isInformationSubject,
  isSponsor,
  type Sponsor,
} from "./types";

type LocaleLeaf =
  | string
  | boolean
  | React.ReactElement
  | InformationSubject
  | Sponsor
  | ((props: unknown) => React.ReactElement);
function isLocaleLeaf(value: unknown): value is LocaleLeaf {
  return (
    typeof value === "string" ||
    typeof value === "boolean" ||
    typeof value === "function" ||
    isInformationSubject(value) ||
    isSponsor(value) ||
    React.isValidElement(value)
  );
}

const locales = {
  "en-US": enUS,
  //"da-DK": daDK,
} satisfies Record<string, ValidNode<LocaleLeaf>>;
// if new locales are added, remember to update sitemap settings in vite.config.ts

export type Locale = keyof typeof locales;
export const validLocales = Object.keys(locales) as Locale[];
export const defaultLocale = "en-US";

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
