// https://vike.dev/Head

import { useCustomPageContext } from "@/index";

export function Head() {
  const { locale, $t, urlPathname } = useCustomPageContext();
  return (
    <>
      <meta charSet="utf-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      {/* Base SEO */}
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />{" "}
      <link rel="manifest" href="/manifest.webmanifest" />
      <link rel="canonical" href={`https://itulan.dk${urlPathname}`} />
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://itulan.dk/" />
      <meta property="og:title" content="ITU LAN" />
      <meta property="og:locale" content={locale} />
      <meta
        property="og:image"
        content="https://itulan.dk/web_thumbnail.jpeg"
      />
      <meta property="og:logo" content="https://itulan.dk/logo.png" />
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      {/* <meta property="twitter:site" content="@ITULAN_DK" /> */}
      <meta property="twitter:url" content="https://itulan.dk/" />
      <meta property="twitter:title" content="ITU LAN" />
      <meta property="twitter:description" content={$t("layout.description")} />
      <meta
        property="twitter:image"
        content="https://itulan.dk/web_thumbnail.jpeg"
      />
      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...$t("common.event.*"),
          }),
        }}
      />
    </>
  );
}
