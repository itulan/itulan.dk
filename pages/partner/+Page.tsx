import { i18n, useCustomPageContext } from "@/index";

export default function Page() {
  const { locale } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <div className="mb-20 max-[750px]:mb-4" data-aos="fade-up">
        <h1>{i18n.getI18nText("page.partner.title", locale)}</h1>
        <h2>{i18n.getI18nText("page.partner.subtitle", locale)}</h2>
      </div>

      <div
        className="mb-12 flex flex-row max-[750px]:flex-col-reverse [&>div]:px-5 [&>div]:py-0 [&>div]:max-[750px]:px-0 [&>div]:max-[750px]:py-5"
        data-aos="fade-up"
      >
        <div
          className={
            'w-full overflow-hidden bg-[url("../assets/img/partner/cover.png?format=webp")] bg-cover bg-center max-[750px]:h-75 max-[750px]:w-[initial]'
          }
        ></div>
        <div className="pl-7.5 text-left tracking-normal max-[750px]:pl-[initial]">
          <h3 className="mt-0 text-left">
            {i18n.getI18nText("page.partner.aboutUs.title")}
          </h3>
          {i18n.getI18nText("page.partner.aboutUs.description")}
        </div>
      </div>
    </div>
  );
}
