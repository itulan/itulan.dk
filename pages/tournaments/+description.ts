import { type CustomPageContext } from "@/index";

export function description(pageContext: CustomPageContext) {
  return pageContext.$t("page.tournaments.meta.description");
}
