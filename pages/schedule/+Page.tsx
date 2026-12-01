import { config, i18n, Links, useCustomPageContext } from "@/index";
import { navigate } from "vike/client/router";
import Schedule from "./Schedule";

export default function Page() {
  const { locale } = useCustomPageContext();

  if (!config.schedule_enabled) return <ScheduleTBA locale={locale} />;

  return (
    <div
      id="schedule"
      className="mx-auto my-37.5 flex max-w-300 flex-col items-center text-center max-[750px]:my-20 max-[750px]:p-3.75"
    >
      <h1 className="mb-8" data-aos="fade-up">
        {i18n.getI18nText("page.schedule.title", locale)}
      </h1>
      <Links.BoxedLink
        className="mb-8 w-full max-w-fit"
        asButton
        pulse
        onClick={() => navigate("/tournaments")}
      >
        {i18n.getI18nText("page.schedule.signupButton", locale)}
      </Links.BoxedLink>
      <Schedule />
    </div>
  );
}

function ScheduleTBA({ locale }: { locale: i18n.Locale }) {
  return (
    <div className="mx-auto my-37.5 flex max-w-300 flex-col text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mb-8" data-aos="fade-up">
        {i18n.getI18nText("page.schedule.title", locale)}
      </h1>
      <p data-aos="fade-up" data-aos-delay="200">
        {i18n.getI18nText("page.schedule.comingSoon", locale)}
      </p>
      <em>
        <h3 data-aos="fade-up" data-aos-delay="300">
          {i18n.getI18nText("page.schedule.tba", locale)}
        </h3>
      </em>
    </div>
  );
}
