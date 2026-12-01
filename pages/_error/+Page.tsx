import { i18n, useCustomPageContext } from "@/index";
import Panda from "@assets/img/notfound/404-gif.gif";

export default function Page() {
  const { is404, locale } = useCustomPageContext();
  if (is404) {
    return (
      <div className="mx-auto my-37.5 max-w-250 text-center max-[750px]:my-20 max-[750px]:p-3.75">
        <h1>{i18n.getI18nText("errors.notFound.title", locale)}</h1>
        <p>{i18n.getI18nText("errors.notFound.text", locale)}</p>
        <img
          src={Panda} // not big enough to cause problems on smaller devices
          alt={i18n.getI18nText("errors.notFound.panda", locale)}
          loading="lazy"
          className="w-full"
        />
      </div>
    );
  }
  return (
    <>
      <h1>{i18n.getI18nText("errors.unknown.title", locale)}</h1>
      <p>{i18n.getI18nText("errors.unknown.text", locale)}</p>
    </>
  );
}
