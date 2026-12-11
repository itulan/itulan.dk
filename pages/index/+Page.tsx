import { Links, useCustomPageContext } from "@/index";
import honeycomb from "@assets/img/home/home_background_honeycomb_compressed.jpg?format=webp&url&imagetools";
import { navigate } from "vike/client/router";
import Sponsors from "./SponsorBar";

export default function Page() {
  const { $t } = useCustomPageContext();
  return (
    <header
      style={{ backgroundImage: `url(${honeycomb})` }}
      className={
        "relative top-0 left-0 isolate m-auto box-border h-screen min-h-screen w-full max-w-full bg-cover object-cover px-4 text-center **:box-border max-[850px]:h-[initial] max-[850px]:items-end"
      }
    >
      <div className="flex h-screen flex-col items-center justify-center text-white *:max-w-200 *:not-first:mt-5 max-[750px]:pt-16">
        <h1 data-aos="fade-right" data-aos-delay="100">
          {$t("page.home.date")}
        </h1>
        <h2
          data-aos="fade-left"
          data-aos-delay="150"
          className="font-retro mt-0 max-[600px]:text-[1.6rem] max-[600px]:font-bold"
        >
          {$t("page.home.season")}
        </h2>
        <Sponsors poweredBy={$t("page.home.poweredBy")} />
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
            {$t("page.home.buyTickets")}
          </Links.BoxedLink>
          <Links.BoxedLink
            data-aos="fade-down"
            data-aos-delay="350"
            asButton
            pulse
            onClick={() => navigate("/tournaments")}
          >
            {$t("page.home.tournaments")}
          </Links.BoxedLink>
          <Links.BoxedLink
            data-aos="fade-down"
            data-aos-delay="450"
            asButton
            pulse
            onClick={() => navigate("/schedule")}
          >
            {$t("page.home.schedule")}
          </Links.BoxedLink>
        </div>
      </div>
    </header>
  );
}
