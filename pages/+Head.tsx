// https://vike.dev/Head

export function Head() {
  return (
    <>
      <meta charSet="utf-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      {/* Base SEO */}
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="apple-touch-icon" href="/apple-touch-icon-180x180.png" />{" "}
      <link rel="manifest" href="/manifest.webmanifest" />
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://itulan.dk/" />
      <meta property="og:title" content="ITU LAN" />
      <meta
        property="og:description"
        content="ITU LAN is an biannual LAN event hosted at the IT University of Copenhagen."
      />
      <meta property="og:locale" content="en_US" />
      <meta
        property="og:image"
        content="https://itulan.dk/web_thumbnail.jpeg"
      />
      <meta property="og:logo" content="https://itulan.dk/logo.png" />
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:site" content="@ITULAN_DK" />
      <meta property="twitter:url" content="https://itulan.dk/" />
      <meta property="twitter:title" content="ITU LAN" />
      <meta
        property="twitter:description"
        content="ITU LAN is an biannual LAN event hosted at the IT University of Copenhagen."
      />
      <meta
        property="twitter:image"
        content="https://itulan.dk/web_thumbnail.jpeg"
      />
    </>
  );
}
