import { Sponsor } from "@/i18n/types";
import { Links, useCustomPageContext } from "@/index";

export default function SponsorBar({ poweredBy }: { poweredBy: string }) {
  const { $t } = useCustomPageContext();
  const sponsors = $t("common.sponsors.*");
  if (sponsors.length === 0) return null;

  return (
    <div data-aos="fade-right" data-aos-delay="200">
      <span>
        <em>{poweredBy}</em>
      </span>
      <br />
      <div className="flex flex-col max-[750px]:items-center">
        {sponsors
          .filter((s) => s.primary)
          .map((sponsor, index) => (
            <PrimarySponsor sponsor={sponsor} key={index} />
          ))}

        <div className="mt-4 flex flex-row items-baseline justify-evenly max-[750px]:flex-col max-[750px]:justify-center">
          {sponsors
            .filter((s) => !s.primary)
            .map((sponsor, index) => (
              <SecondarySponsors sponsor={sponsor} key={index} />
            ))}
        </div>
      </div>
    </div>
  );
}

function PrimarySponsor({ sponsor }: { sponsor: Sponsor }) {
  return (
    <Links.BoxedLink newTab url={sponsor.link}>
      <img
        srcSet={sponsor.srcSet}
        alt={sponsor.alt}
        width={sponsor.width}
        height={sponsor.height}
        className="z-10 w-7/10 pb-8 max-[750px]:w-6/10"
      />
    </Links.BoxedLink>
  );
}

function SecondarySponsors({ sponsor }: { sponsor: Sponsor }) {
  return (
    <img
      srcSet={sponsor.srcSet}
      alt={sponsor.alt}
      width={sponsor.width}
      height={sponsor.height}
      className="w-25 max-[750px]:mb-8"
    />
  );
}
