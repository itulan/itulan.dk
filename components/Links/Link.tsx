import { i18n, useCustomPageContext } from "@/index";

export type LinkProps = React.PropsWithChildren<
  React.AnchorHTMLAttributes<HTMLAnchorElement>
> & { locale?: string };

export function Link({ href = "", locale, ...props }: LinkProps) {
  const pageContext = useCustomPageContext();
  locale = locale ?? pageContext.locale;
  if (locale !== i18n.defaultLocale) {
    href = "/" + locale + href;
  }

  // ensure base path is correct
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  href =
    href.startsWith("/") && !href.startsWith("//")
      ? `${normalizedBase}${href.slice(1)}`
      : href;

  return <a href={href} {...props} />;
}
