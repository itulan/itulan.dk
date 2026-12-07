import { type CustomPageContext } from "@/index";

export function title(pageContext: CustomPageContext) {
  return pageContext.$t("page.tickets.meta.title");
}
