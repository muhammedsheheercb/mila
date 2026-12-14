import Script from "next/script";

export const viewport = {
  themeColor: "#0d0e0c"
};

export const metadata = {
  title: "Mila Cafe | Breakfast, Brunch & Coffee in Didsbury",
  description:
    "Mila Cafe is an all-day café in Didsbury: Turkish, Levantine and English breakfasts, brunch, specialty coffee and desserts. See the menu and book online.",
  applicationName: "Mila Cafe",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/assets/icon.png", type: "image/png" }
    ],
    apple: "/assets/apple-icon.png"
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className="fraunces_b7a1ed3b-module__417h6G__variable archivo_d462d458-module__sS3bCG__variable"
    >
      <head>
        <link
          rel="preload"
          href="/assets/fonts/21ca8f3f56c22ca2-s.p.14a9xpaqsbppk.woff2"
          as="font"
          crossOrigin=""
          type="font/woff2"
        />
        <link
          rel="preload"
          href="/assets/fonts/54fc36028e2bb174-s.p.1h6pn64pmfi2q.woff2"
          as="font"
          crossOrigin=""
          type="font/woff2"
        />
        <link rel="stylesheet" href="/assets/css/0z9-294z1fdok.css" />
        <link rel="stylesheet" href="/assets/css/1z6b-rdsr8lvw.css" />
        <link rel="stylesheet" href="/assets/css/3djxjovqu_z8h.css" />
        <link rel="stylesheet" href="/assets/css/3rgejtr938i2x.css" />
      </head>
      <body>
        {children}
        <Script
          src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
          type="module"
          strategy="afterInteractive"
        />
        <Script src="/assets/js/cursor.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
