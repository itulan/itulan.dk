import { config, Links, useCustomPageContext } from "@/index";
import { navigate } from "vike/client/router";
import Schedule from "./Schedule";

export default function Page() {
  const { $t } = useCustomPageContext();
  if (!config.schedule_enabled) return <ScheduleTBA />;

  return (
    <div
      id="schedule"
      className="mx-auto my-37.5 flex max-w-300 flex-col items-center text-center max-[750px]:my-20 max-[750px]:p-3.75"
    >
      <h1 className="mb-8" data-aos="fade-up">
        {$t("page.schedule.title")}
      </h1>
      <Links.BoxedLink
        className="mb-8 w-full max-w-fit"
        asButton
        pulse
        onClick={() => navigate("/tournaments")}
      >
        {$t("page.schedule.signupButton")}
      </Links.BoxedLink>
      <Schedule />
    </div>
  );
}

function ScheduleTBA() {
  const { $t } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 flex max-w-300 flex-col text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mb-8" data-aos="fade-up">
        {$t("page.schedule.title")}
      </h1>
      <p data-aos="fade-up" data-aos-delay="200">
        {$t("page.schedule.comingSoon")}
      </p>
      <em>
        <h2
          className="my-4 text-[2rem] tracking-[4px]"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {$t("page.schedule.tba")}
        </h2>
      </em>
    </div>
  );
}
