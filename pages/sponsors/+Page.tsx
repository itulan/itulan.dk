import { config, i18n, useCustomPageContext } from "@/index";

export default function Page() {
  const { locale } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <div className="mb-20 text-center max-[750px]:mb-4">
        <h1>{i18n.getI18nText("page.sponsors.title", locale)}</h1>
      </div>

      {/* Iterate over the list of sponsors */}
      {config.sponsors.length !== 0 ? config.sponsors.map((sponsor) => (
        <Sponsor
          key={sponsor.id || sponsor.name}
          sponsor={sponsor}
          locale={locale}
        />
      )) : <p>
          No sponsors yet... could you be it?
      </p>}
    </div>
  );
}

function Sponsor({
  sponsor,
  locale,
}: {
  sponsor: (typeof config.sponsors)[number];
  locale: i18n.Locale;
}) {
  return (
    <div className="mx-auto my-0 box-border w-full max-w-175">
      <img
        className="z-10 mx-auto my-0 box-border block h-auto w-full px-7.5 py-8 max-[750px]:px-0 max-[750px]:py-4"
        alt={sponsor.alt}
        srcSet={sponsor.srcSet}
        loading="lazy"
      />

      <div className="box-border px-7.5 py-0 text-center max-[750px]:p-0">
        <p>{sponsor.text}</p>

        <p>
          {i18n.getI18nText("page.sponsors.interested", locale)(sponsor.link)}
        </p>
      </div>
    </div>
  );
}
