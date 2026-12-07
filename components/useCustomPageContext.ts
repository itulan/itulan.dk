import { usePageContext } from "vike-react/usePageContext";
import type { PageContext } from "vike/types";
import type { Codes, Locale, ResolvedCode } from "./i18n";

export type CustomPageContext = PageContext & {
  locale: Locale;
  urlLogical: string;
  $t: <Code extends Codes>(code: Code) => ResolvedCode<Code, true>;
};

export function useCustomPageContext() {
  return usePageContext() as CustomPageContext;
}
