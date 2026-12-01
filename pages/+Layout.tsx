import { Layout as LayoutComponents, useCustomPageContext } from "@/index";
import "@assets/css/normalize.css";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "./fonts.css";
import "./tailwind.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pageContext = useCustomPageContext();

  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      const mod = await import("aos");
      const AOS = mod.default ?? mod;
      if (cancelled) return;

      AOS.init({
        once: true,
        startEvent: "DOMContentLoaded",
      });
      AOS.refreshHard();
    }, 50);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pageContext.urlPathname]);

  return (
    <>
      <LayoutComponents.Navbar />
      <main>{children}</main>
      <LayoutComponents.FooterCustom locale={pageContext.locale} />
    </>
  );
}
