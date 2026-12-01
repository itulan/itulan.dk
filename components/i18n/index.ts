// the types in this file is a nightmare
//
// touch if you dare -- toby

import React from "react";

import enUS from "./en-US";

const locales = {
  "en-US": enUS,
} satisfies Record<string, ValidLocale>;
// if new locales are added, remember to update sitemap settings in vite.config.ts

export type Locale = keyof typeof locales;

export const validLocales = Object.keys(locales) as Locale[];
export const defaultLocale: Locale = "en-US";

export type LocaleLeaf =
  string | React.ReactElement | ((props: unknown) => React.ReactElement);
export interface ValidLocale {
  [key: string | number]:
    LocaleLeaf | readonly LocaleLeaf[] | ValidLocale | readonly ValidLocale[];
}

export type ExpandKey<T extends ValidLocale> = {
  [K in keyof T & string]: T[K] extends LocaleLeaf
    ? `${K}`
    : T[K] extends readonly LocaleLeaf[]
      ? `${K}` | `${K}.*` | `${K}.${number}`
      : T[K] extends readonly ValidLocale[]
        ? | `${K}.*`
          | `${K}.*.${ExpandKey<T[K][number]>}`
          | `${K}.${number}.${ExpandKey<T[K][number]>}`
        : T[K] extends ValidLocale
          ? `${K}.*` | `${K}.${ExpandKey<T[K]>}`
          : `${K}`;
}[keyof T & string];

type WrapArray<T> = T extends null ? null : T[];
type Step<T, Segment extends string> = T extends readonly (infer Item)[]
  ? Segment extends "*" | `${number}`
    ? Item
    : null
  : Segment extends "*"
    ? T
    : Segment extends keyof T & string
      ? T[Segment]
      : null;

export type ResolveKey<
  T,
  Path extends string,
> = Path extends `${infer Head}.${infer Tail}`
  ? Step<T, Head> extends infer Next
    ? Next extends null
      ? null
      : Head extends "*"
        ? WrapArray<ResolveKey<Next, Tail>>
        : ResolveKey<Next, Tail>
    : never
  : Path extends "*"
    ? T extends readonly (infer Item)[]
      ? WrapArray<Item>
      : T extends LocaleLeaf
        ? null
        : T extends ValidLocale
          ? { [K in keyof T]: T[K] }
          : null
    : Step<T, Path> extends infer Leaf
      ? Leaf extends LocaleLeaf | readonly LocaleLeaf[]
        ? Leaf
        : null
      : never;

export type DefaultLocale = (typeof locales)[typeof defaultLocale];
export type ValidKeys = ExpandKey<DefaultLocale>;
export type LocaleReturnType<K extends ValidKeys> = ResolveKey<
  DefaultLocale,
  K
>;

function isReadonlyArray(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}
function isLocaleLeaf(value: unknown): value is LocaleLeaf {
  return (
    typeof value === "string" ||
    typeof value === "function" ||
    React.isValidElement(value)
  );
}

type LocaleNode = ValidLocale[string] | undefined;
function tryGetText<K extends ValidKeys>(
  code: K,
  locale: ValidLocale,
): LocaleReturnType<K> | null {
  const segments = code.split(".");
  let current: LocaleNode = locale;

  for (let i = 0; i < segments.length; i++) {
    if (current === undefined || current === null) {
      // pointer to unknown
      return null;
    }

    const segment = segments[i];

    if (isReadonlyArray(current)) {
      if (segment === "*") {
        const remainingPath = segments.slice(i + 1).join(".");
        // if ends on *, return array
        if (!remainingPath) {
          return current as LocaleReturnType<K>;
        }
        // else map over items
        const results: unknown[] = [];
        for (const item of current) {
          const resolved = tryGetText(
            remainingPath as ValidKeys,
            item as ValidLocale,
          );
          if (resolved === null) {
            return null;
          }
          results.push(resolved);
        }
        return results as LocaleReturnType<K>;
      }

      const index = Number(segment);
      if (Number.isNaN(index)) {
        // should've been a number..??
        return null;
      }
      current = current[index];
    } else if (isLocaleLeaf(current)) {
      // got to string or ReactElement
      return null;
    } else if (typeof current === "object") {
      if (segment === "*") {
        if (i !== segments.length - 1) {
          return null; // only terminal `.*` is supported on objects
        }
        return { ...current } as LocaleReturnType<K>;
      }
      current = current[segment];
    } else {
      // for some reason nothing correct??
      return null;
    }
  }

  if (isLocaleLeaf(current) || isReadonlyArray(current)) {
    return current as LocaleReturnType<K>;
  }

  // incomplete traversal
  return null;
}

export function getI18nText<K extends ValidKeys>(
  code: K,
  locale: Locale = defaultLocale,
): LocaleReturnType<K> {
  const preferredLocaleText = tryGetText(code, locales[locale]);

  if (preferredLocaleText !== null) return preferredLocaleText;
  const defaultLocaleText = tryGetText(code, locales[defaultLocale]);
  if (!defaultLocaleText) {
    console.warn(
      `missing i18n code ${code} for default locale: ${defaultLocale}`,
    );
  }
  return defaultLocaleText!;
}
