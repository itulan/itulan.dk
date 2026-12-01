import { i18n, useCustomPageContext } from "@/index";

export type LinkProps = React.PropsWithChildren<
  React.AnchorHTMLAttributes<HTMLAnchorElement>
> & { locale?: string };

export function Link({ href, locale, ...props }: LinkProps) {
  const pageContext = useCustomPageContext();
  locale = locale ?? pageContext.locale;
  if (locale !== i18n.defaultLocale) {
    href = "/" + locale + href;
  }
  return <a href={href} {...props} />;
}
