import { i18n, Links, useCustomPageContext } from "@/index";
import { CaretDownIcon, TranslateIcon } from "@phosphor-icons/react/dist/ssr";

const LANGUAGES = i18n.validLocales
  .map((locale) => {
    const name = i18n.getI18nText("meta.name", locale, false);
    return { name, locale };
  })
  .filter((l) => l.name !== null) as { name: string; locale: i18n.Locale }[];

export function LanguageSelector() {
  const { locale: currentLocale, urlLogical, $t } = useCustomPageContext();

  if (LANGUAGES.length === 1) return undefined;

  return (
    <>
      <button
        popoverTarget="language-change"
        style={{ anchorName: "--language-change" }}
        className="btn btn-sm btn-ghost gap-1 px-1.5 text-[.5625rem] font-bold"
        aria-label={$t("layout.navbar.language")}
        title={$t("layout.navbar.changeLanguage")}
      >
        <TranslateIcon className="text-base-content/70" size={16} />
        <CaretDownIcon
          className="mt-px hidden fill-current opacity-60 sm:inline-block"
          size={8}
        />
      </button>
      <div
        popover=""
        id="language-change"
        style={{
          positionAnchor: "--language-change",
        }}
        className="dropdown dropdown-end bg-base-200 text-base-content rounded-box top-px mt-6 h-122 max-h-[calc(100vh-8.6rem)] w-56 overflow-y-auto border-(length:--border) border-white/5 shadow-2xl outline-(length:--border) outline-black/5"
      >
        <ul className="menu menu-sm w-full">
          {LANGUAGES.map(({ name, locale }) => {
            const isActive = currentLocale === locale;
            return (
              <li key={locale}>
                <Links.Link
                  href={urlLogical}
                  hrefLang={locale}
                  locale={locale}
                  aria-current={isActive ? "page" : undefined}
                  className={`${isActive ? "font-bold" : "font-normal"}`}
                >
                  {name}
                </Links.Link>
              </li>
            );
          })}
        </ul>
      </div>
      <button></button>
    </>
  );
}
