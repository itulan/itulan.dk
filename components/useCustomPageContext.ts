import { usePageContext } from "vike-react/usePageContext";
import type { PageContext } from "vike/types";
import type { Locale } from "./i18n";

export type CustomPageContext = PageContext & {
  locale: Locale;
  urlLogical: string;
};

export function useCustomPageContext() {
  return usePageContext() as CustomPageContext;
}
