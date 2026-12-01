import { defaultLocale, validLocales } from "@/i18n";
import { PrerenderContext } from "vike/types";

export default async function onPrerenderStart(
  prerenderContext: PrerenderContext,
) {
  const pageContexts: (PrerenderContext["pageContexts"][number] & {
    locale: string;
  })[] = [];
  prerenderContext.pageContexts.forEach((pageContext) => {
    // Duplicate pageContext for each locale
    validLocales.forEach((locale) => {
      // Localize URL
      let { urlOriginal } = pageContext;
      if (locale !== defaultLocale) {
        urlOriginal = `/${locale}${pageContext.urlOriginal}`;
      }
      pageContexts.push({
        ...pageContext,
        urlOriginal,
        locale,
      });
    });
  });
  return {
    prerenderContext: {
      pageContexts,
    },
  };
}
