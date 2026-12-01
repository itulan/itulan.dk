import { config, i18n, useCustomPageContext } from "@/index";

import Hand from "@assets/img/common/finger-down.svg";
import { Accordion } from "./Accordion";
import classes from "./Hand.module.css";

export default function Page() {
  const { locale } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1 className="mb-8" data-aos="fade-up">
        {i18n.getI18nText("page.tournaments.title", locale)}
      </h1>
      <p data-aos="fade-up" data-aos-delay="200">
        {i18n.getI18nText("page.tournaments.description", locale)}
      </p>
      {config.tournaments_published ? (
        <PublishedTournaments locale={locale} />
      ) : (
        <div>
          <em>
            <h3 data-aos="fade-up" data-aos-delay="300">
              {i18n.getI18nText("page.tournaments.notPublic", locale)}
            </h3>
          </em>
        </div>
      )}
    </div>
  );
}

function PublishedTournaments({ locale }: { locale: i18n.Locale }) {
  const tournaments = i18n.getI18nText(
    "page.tournaments.tournamentCards.tournaments.*",
    locale,
  );
  // sort tournaments a-z
  tournaments.sort((a, b) => {
    const textA = a.title.toUpperCase();
    const textB = b.title.toUpperCase();
    return textA < textB ? -1 : textA > textB ? 1 : 0;
  });

  return (
    <div className="mb-28 flex flex-col items-center text-center max-[750px]:mb-12">
      <small>
        <em>{i18n.getI18nText("page.tournaments.clickAndRegister", locale)}</em>
      </small>
      <br />
      <img
        className={`${classes.hand} mx-0 my-2.5`}
        width="25px"
        src={Hand}
        alt="Finger pointing down"
      />
      <div className="mt-5">
        {tournaments.map((t) => (
          <Accordion key={t.url} tournament={t} locale={locale} />
        ))}
      </div>
    </div>
  );
}
