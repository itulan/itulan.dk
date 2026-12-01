import { Links, config } from "@/index";

export default function SponsorBar({ poweredBy }: { poweredBy: string }) {
  if (config.sponsors.length === 0) return null;
  
  return (
    <div data-aos="fade-right" data-aos-delay="200">
      <span>
        <em>{poweredBy}</em>
      </span>
      <br />
      <div className="flex flex-col max-[750px]:items-center">
        <PrimarySponsor />

        <div className="mt-4 flex flex-row items-baseline justify-evenly max-[750px]:flex-col max-[750px]:justify-center">
          <SecondarySponsors />
        </div>
      </div>
    </div>
  );
}

function PrimarySponsor() {
  return config.sponsors
    .filter((s) => s.primary)
    .map((sponsor, index) => (
      <Links.BoxedLink newTab url={sponsor.link} key={index}>
        <img
          srcSet={sponsor.srcSet}
          alt={sponsor.alt}
          className="z-10 w-7/10 pb-8 max-[750px]:w-6/10"
        />
      </Links.BoxedLink>
    ));
}

function SecondarySponsors() {
  return config.sponsors
    .filter((s) => !s.primary)
    .map((sponsor, index) => (
      <img
        key={index}
        srcSet={sponsor.srcSet}
        alt={sponsor.alt}
        className="w-25 max-[750px]:mb-8"
      />
    ));
}
