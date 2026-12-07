import { type CustomPageContext } from "@/index";

export function title(pageContext: CustomPageContext) {
  const gallery =
    pageContext.routeParams.slug.charAt(0).toLocaleUpperCase() +
    pageContext.routeParams.slug.slice(1).toLocaleLowerCase();
  return pageContext
    .$t("page.gallery.collection.meta.title")
    .replaceAll("%%GALLERY%%", gallery);
}
