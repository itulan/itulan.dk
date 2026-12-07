import { useCustomPageContext } from "@/index";
import Panda from "@assets/img/notfound/404-gif.gif";

export default function Page() {
  const { is404, $t, errorWhileRendering } = useCustomPageContext();
  if (is404) {
    return (
      <div className="mx-auto my-37.5 max-w-250 text-center max-[750px]:my-20 max-[750px]:p-3.75">
        <h1>{$t("errors.notFound.title")}</h1>
        <p>{$t("errors.notFound.text")}</p>
        <img
          src={Panda}
          alt={$t("errors.notFound.panda")}
          loading="lazy"
          className="w-full"
        />
      </div>
    );
  }
  console.error("RENDERING ERROR;", errorWhileRendering);
  return (
    <div className="mx-auto my-37.5 max-w-250 text-center max-[750px]:my-20 max-[750px]:p-3.75">
      <h1>{$t("errors.unknown.title")}</h1>
      <p>{$t("errors.unknown.text")}</p>
    </div>
  );
}
