import { useCustomPageContext } from "@/index";

import LogoWhite from "@assets/img/common/logo_white.png?h=256;512;768;1024&format=webp&as=srcset&imagetools";

export function FooterCustom() {
  const { $t } = useCustomPageContext();
  return (
    <footer>
      <hr className="mt-0 mb-4 border-t border-solid border-white" />
      <div className="mb-[5vh] flex grow-0 basis-1/2 max-[600px]:mx-3.75 max-[600px]:mt-0 max-[600px]:mb-[5vh] max-[600px]:flex-col-reverse [&>div]:w-full">
        <div>
          <br />
          <img
            className="mx-auto my-0 block h-50 w-auto text-center"
            loading="lazy"
            width={481}
            height={1024}
            srcSet={LogoWhite}
            alt="ITU LAN logo"
          />
        </div>
        <div>
          <address>
            {$t("common.organization.name")}
            <br />
            <em>
              <small>{$t("layout.footer.partOf")}</small>
            </em>
            <br />
            {$t("common.organization.parentOrganization.name")}
            <br />
            {$t("layout.footer.address.streetAddress")}
            <br />
            {$t("layout.footer.address.postalCode")},{" "}
            {$t("layout.footer.address.addressLocality")}
            <br />
            <br />
            {$t("layout.footer.cvr")}
            <br />
            <strong>
              <a
                href={`mailto:${$t("layout.footer.email")}`}
                className="text-white"
              >
                {$t("layout.footer.email")}
              </a>
            </strong>
          </address>
        </div>
      </div>
    </footer>
  );
}
