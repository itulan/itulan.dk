import { useCustomPageContext } from "@/index";

export default function Page() {
  const { $t } = useCustomPageContext();
  return (
    <div
      data-aos="fade-up"
      className="mx-auto my-37.5 max-w-200 text-left max-[750px]:my-20 max-[750px]:p-3.75 [&_p]:tracking-[initial]"
    >
      <h1 className="mb-3 text-center" data-aos="fade-up">
        {$t("page.information.title")}
      </h1>
      <small>{$t("page.information.disclaimer")}</small>
      <div id="top"></div>
      {$t("page.information.subjects.*").map((t, index) => (
        <div className="mb-16" key={index} id={t.id} data-aos="fade-up">
          <h2 className="my-4 text-[2rem] tracking-[4px]">{t.topic}</h2>
          {t.paragraphs}
        </div>
      ))}
    </div>
  );
}
