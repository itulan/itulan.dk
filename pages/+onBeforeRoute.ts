import { defaultLocale, validLocales } from "@/i18n";
import { modifyUrl } from "vike/modifyUrl";
import type { PageContext } from "vike/types";

export default function onBeforeRoute(pageContext: PageContext) {
  const { urlWithoutLocale, locale } = extractLocale(pageContext.urlParsed);
  return {
    pageContext: {
      // Make locale available as pageContext.locale
      locale,
      // Vike's router will use pageContext.urlLogical instead of pageContext.urlOriginal and
      // the locale is removed from pageContext.urlParsed
      urlLogical: urlWithoutLocale,
    },
  };
}

function extractLocale(url: PageContext["urlParsed"]) {
  const { pathname } = url;

  // Determine the locale, for example:
  //  /en-US/film/42 => en-US
  //  /de-DE/film/42 => de-DE
  const locale = pathname.split("/")[1];

  if (!(validLocales as string[]).includes(locale)) {
    // not valid locale? -> return default-locale
    return { locale: defaultLocale, urlWithoutLocale: url.href };
  }

  // Remove the locale, for example:
  //  /en-US/film/42 => /film/42
  //  /de-DE/film/42 => /film/42
  const secondSlash = pathname.indexOf("/", 1);
  const pathnameWithoutLocale =
    secondSlash === -1 ? "/" : pathname.substring(secondSlash);

  return {
    locale,
    urlWithoutLocale: modifyUrl(url.href, {
      pathname: pathnameWithoutLocale,
    }),
  };
}
