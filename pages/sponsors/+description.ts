import { type CustomPageContext } from "@/index";

export function description(pageContext: CustomPageContext) {
  return pageContext.$t("page.sponsors.meta.description");
}
