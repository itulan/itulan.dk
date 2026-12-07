import { getI18nText } from "@/i18n";
import { CustomPageContext } from "@/useCustomPageContext";

export function onBeforeRender(pageContext: CustomPageContext) {
  pageContext.$t = (code) => {
    return getI18nText(code, pageContext.locale, true);
  };
}
