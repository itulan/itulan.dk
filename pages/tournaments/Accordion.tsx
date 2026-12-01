import { i18n } from "@/index";
import { useState } from "react";

const allSponsors = import.meta.glob("@assets/img/common/sponsor_logos/*/*", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export type Tournament = ReturnType<
  typeof i18n.getI18nText<"page.tournaments.tournamentCards.tournaments.*">
>[number];
export function Accordion({
  tournament,
  locale,
}: {
  tournament: Tournament;
  locale: i18n.Locale;
}) {
  const [active, setActive] = useState(false);

  const onClick: React.MouseEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    setActive((active) => !active);
  };

  const sponsor = Object.keys(allSponsors).filter(
    (key) =>
      tournament.logoPath.trim() !== "" &&
      key.match(tournament.logoPath) !== null,
  )[0];

  return (
    <div style={{ overflowAnchor: "none" }}>
      <div
        onClick={onClick}
        className="hover:text-gray-light mb-10 flex cursor-pointer flex-col transition-all duration-200 hover:transform-[scale(1.1)]"
      >
        <small>{tournament.platform}</small>
        <h3 className="mt-0 mb-0 text-5xl tracking-[2px] max-[650px]:text-[2rem]">
          {tournament.title}
        </h3>
        {sponsor && (
          <div>
            <small className="mb-1.25 block">
              {i18n.getI18nText("page.tournaments.by", locale)}
            </small>
            <img
              className="w-50"
              src={allSponsors[sponsor]}
              loading="lazy"
              alt="Sponsor logo"
            />
          </div>
        )}
      </div>
      {active && (
        <div className="mb-2.5">
          <hr className="bg-white" />
          <div className="[&>p]:text-left">
            {/* <p
          class="description"
          v-if="
            tournament.description &&
            (isMobile || tournament.title.startsWith('Escape Room'))
          "
          v-html="tournament.description"
        ></p> */}
            {tournament.description}

            {tournament.url && (
              <a
                className="rounded-2xl border-2 border-solid border-[#27497a] bg-[linear-gradient(to_right,#031d45,#c329f0_55%)] px-8.75 py-3.5 no-underline"
                target="_blank"
                rel="noreferrer"
                href={tournament.url}
              >
                Sign Up &gt;
              </a>
            )}
          </div>
          <hr className="bg-white" />
        </div>
      )}
    </div>
  );
}
