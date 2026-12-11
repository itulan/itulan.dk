import { config, useCustomPageContext } from "@/index";

import { HandPointingIcon } from "@phosphor-icons/react/dist/ssr";
import { Accordion } from "./Accordion";
import classes from "./Hand.module.css";

export default function Page() {
  const { $t } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mb-8" data-aos="fade-up">
        {$t("page.tournaments.title")}
      </h1>
      <p data-aos="fade-up" data-aos-delay="200">
        {$t("page.tournaments.description")}
      </p>
      {config.tournaments_published ? (
        <PublishedTournaments />
      ) : (
        <div>
          <em>
            <h2
              className="my-4 text-[2rem] tracking-[4px]"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              {$t("page.tournaments.notPublic")}
            </h2>
          </em>
        </div>
      )}
    </div>
  );
}

function PublishedTournaments() {
  const { $t } = useCustomPageContext();
  const tournaments = $t("common.tournaments.*");
  // sort tournaments a-z
  tournaments.sort((a, b) => {
    const textA = a.title.toUpperCase();
    const textB = b.title.toUpperCase();
    return textA < textB ? -1 : textA > textB ? 1 : 0;
  });

  return (
    <div className="mb-28 flex flex-col items-center text-center max-[750px]:mb-12">
      <small>
        <em>{$t("page.tournaments.clickAndRegister")}</em>
      </small>
      <br />
      <img />
      <HandPointingIcon
        size={25}
        className={`${classes.hand} mx-0 my-2.5`}
        alt="Finger pointing down"
      />
      <div className="mt-5">
        {tournaments.map((t) => (
          <Accordion key={t.url} tournament={t} />
        ))}
      </div>
    </div>
  );
}
