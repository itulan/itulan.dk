import { i18n, Links, useCustomPageContext } from "@/index";

export default function Page() {
  const { locale } = useCustomPageContext();
  const sponsors = i18n.getI18nText("common.sponsors.*", locale);

  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <div className="mb-20 text-center max-[750px]:mb-4" data-aos="fade-up">
        <h1>{i18n.getI18nText("page.sponsors.title", locale)}</h1>
      </div>

      {/* Iterate over the list of sponsors */}
      {sponsors.length !== 0 ? (
        sponsors.map((sponsor, index) => (
          <Sponsor
            key={sponsor.id || sponsor.name}
            sponsor={sponsor}
            locale={locale}
            delay={100 * (index + 1)}
          />
        ))
      ) : (
        <p data-aos="fade-up" data-aos-delay="100">
          No sponsors yet...{" "}
          <Links.Link href="/partner">perhaps you want to?</Links.Link>
        </p>
      )}
    </div>
  );
}

function Sponsor({
  sponsor,
  locale,
  delay,
}: {
  sponsor: ReturnType<
    typeof i18n.getI18nText<"common.sponsors.*", true>
  >[number];
  locale: i18n.Locale;
  delay: number;
}) {
  return (
    <div
      className="mx-auto my-0 box-border w-full max-w-175"
      data-aos="fade-up"
      data-aos-delay={delay.toString()}
    >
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
