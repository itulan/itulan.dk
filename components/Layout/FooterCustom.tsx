import { i18n } from "@/index";

import LogoWhite from "@assets/img/common/logo_white.png?h=256;512;768;1024&format=webp&as=srcset&imagetools";

export function FooterCustom({ locale }: { locale?: i18n.Locale }) {
  return (
    <footer>
      <hr className="mt-0 mb-4 border-t border-solid border-white" />
      <div className="mb-[5vh] flex grow-0 basis-1/2 max-[600px]:mx-3.75 max-[600px]:mt-0 max-[600px]:mb-[5vh] max-[600px]:flex-col-reverse [&>div]:w-full">
        <div>
          <br />
          <img
            className="mx-auto my-0 block h-50 text-center"
            loading="lazy"
            height="200px"
            srcSet={LogoWhite}
            alt="ITU LAN logo"
          />
        </div>
        <div>
          <address>
            {i18n.getI18nText("layout.footer.address.name", locale)}
            <br />
            <em>
              <small>
                {i18n.getI18nText("layout.footer.address.partOf", locale)}
              </small>
            </em>
            <br />
            {i18n.getI18nText("layout.footer.address.studentCouncil", locale)}
            <br />
            {i18n.getI18nText("layout.footer.address.location", locale)}
            <br />
            {i18n.getI18nText("layout.footer.address.zipCode", locale)}
            <br />
            <br />
            {i18n.getI18nText("layout.footer.cvr", locale)}
            <br />
            <strong>
              <a
                href={`mailto:${i18n.getI18nText("layout.footer.email", locale)}`}
                className="text-white"
              >
                {i18n.getI18nText("layout.footer.email", locale)}
              </a>
            </strong>
          </address>
        </div>
      </div>
    </footer>
  );
}
