import { i18n, Links, useCustomPageContext } from "@/index";
import { navigate } from "vike/client/router";
import Sponsors from "./SponsorBar";

export default function Page() {
  const { locale } = useCustomPageContext();

  return (
    <header
      className={
        'relative top-0 left-0 isolate m-auto box-border h-screen min-h-screen w-full max-w-full bg-[url("@assets/img/home/home_background_honeycomb_compressed.jpg?format=webp")] bg-cover object-cover px-4 text-center **:box-border max-[850px]:h-[initial] max-[850px]:items-end'
      }
    >
      <div className="flex h-screen flex-col items-center justify-center text-white *:max-w-200 *:not-first:mt-5 max-[750px]:pt-16">
        <h1 data-aos="fade-right" data-aos-delay="100">
          {i18n.getI18nText("page.home.date", locale)}
        </h1>
        <h2
          data-aos="fade-left"
          data-aos-delay="150"
          className="font-retro mt-0 max-[600px]:text-[1.6rem] max-[600px]:font-bold"
        >
          {i18n.getI18nText("page.home.season", locale)}
        </h2>
        <Sponsors poweredBy={i18n.getI18nText("page.home.poweredBy", locale)} />
        <div className="mt-10 flex flex-row max-[600px]:flex-col [&>:is(a,button)]:m-4 [&>:is(a,button)]:block">
          {/* <hyperlink
              data-aos="fade-down"
              data-aos-delay="250"
              asButton
              pulse
              :onClick="() => $router.push({ path: 'Meet n\' Greet' })"
              >Meet n' greet
              </Hyperlink> */}
          <Links.BoxedLink
            data-aos="fade-down"
            data-aos-delay="250"
            asButton
            pulse
            onClick={() => navigate("/tickets")}
          >
            {i18n.getI18nText("page.home.buyTickets", locale)}
          </Links.BoxedLink>
          <Links.BoxedLink
            data-aos="fade-down"
            data-aos-delay="350"
            asButton
            pulse
            onClick={() => navigate("/tournaments")}
          >
            {i18n.getI18nText("page.home.tournaments", locale)}
          </Links.BoxedLink>
          <Links.BoxedLink
            data-aos="fade-down"
            data-aos-delay="450"
            asButton
            pulse
            onClick={() => navigate("/schedule")}
          >
            {i18n.getI18nText("page.home.schedule", locale)}
          </Links.BoxedLink>
        </div>
      </div>
    </header>
  );
}
