import { i18n, useCustomPageContext } from "@/index";

export default function Page() {
  const { locale } = useCustomPageContext();
  return (
    <div
      data-aos="fade-up"
      className="mx-auto my-37.5 max-w-200 text-left max-[750px]:my-20 max-[750px]:p-3.75 [&_p]:tracking-[initial]"
    >
      <h1 className="mb-3 text-center" data-aos="fade-up">
        {i18n.getI18nText("page.information.title", locale)}
      </h1>
      <small>{i18n.getI18nText("page.information.disclaimer", locale)}</small>
      <div id="top"></div>
      {i18n
        .getI18nText("page.information.subjects.*", locale)
        .map((t, index) => (
          <div className="mb-16" key={index} id={t.id} data-aos="fade-up">
            <h3>{t.topic}</h3>
            {t.paragraphs}
          </div>
        ))}
    </div>
  );
}
