import type { CustomPageContext } from "@/useCustomPageContext";

export function title(pageContext: CustomPageContext) {
  const gallery =
    pageContext.routeParams.slug.charAt(0).toLocaleUpperCase() +
    pageContext.routeParams.slug.slice(1).toLocaleLowerCase();
  return `${gallery} at ITU LAN | Gallery | ITU LAN`;
}
