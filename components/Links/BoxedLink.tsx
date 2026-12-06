import classes from "./BoxedLink.module.css";
import { Link } from "./Link";

export type BoxedLinkProps = Omit<
  React.PropsWithChildren<React.AnchorHTMLAttributes<HTMLAnchorElement>>,
  "href" | "target" | "rel"
> & { url?: string; newTab?: boolean; asButton?: boolean; pulse?: boolean };

export function BoxedLink({
  className = "",
  url,
  newTab = false,
  asButton = false,
  pulse = false,
  children,
  ...props
}: BoxedLinkProps) {
  return (
    <Link
      className={`cursor-pointer no-underline ${asButton ? classes.button + " font-anton bg-secondary hover:text-primary focus:text-primary relative z-0 inline-block border-none px-10 pt-4.25 pb-3.75 text-2xl leading-6.5 tracking-[2px] text-white uppercase outline-none" : ""} ${pulse ? classes.pulse : ""} ${className}`}
      href={url}
      target={newTab ? "_blank" : "_self"}
      rel="noreferrer"
      {...props}
    >
      {children}
    </Link>
  );
}
