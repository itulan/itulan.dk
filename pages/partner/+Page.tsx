import { useCustomPageContext } from "@/index";
import cover from "@assets/img/partner/cover.png?format=webp&url&imagetools";

export default function Page() {
  const { $t } = useCustomPageContext();
  return (
    <div className="mx-auto my-37.5 max-w-200 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <div className="mb-20 max-[750px]:mb-4" data-aos="fade-up">
        <h1>{$t("page.partner.title")}</h1>
        <h2>{$t("page.partner.subtitle")}</h2>
      </div>

      <div
        className="mb-12 flex flex-row max-[750px]:flex-col-reverse [&>div]:px-5 [&>div]:py-0 [&>div]:max-[750px]:px-0 [&>div]:max-[750px]:py-5"
        data-aos="fade-up"
      >
        <div
          style={{ backgroundImage: `url(${cover})` }}
          className={
            "w-full overflow-hidden bg-cover bg-center max-[750px]:h-75 max-[750px]:w-[initial]"
          }
        ></div>
        <div className="pl-7.5 text-left tracking-normal max-[750px]:pl-[initial]">
          <h3 className="mt-0 text-left">{$t("page.partner.aboutUs.title")}</h3>
          {$t("page.partner.aboutUs.description")}
        </div>
      </div>
    </div>
  );
}
