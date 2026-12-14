import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

export const metadata = {
  title: "Mila Cafe | Breakfast, Brunch & Coffee in Didsbury",
  description:
    "Mila Cafe is an all-day café in Didsbury: Turkish, Levantine and English breakfasts, brunch, specialty coffee and desserts. See the menu and book online."
};

const html = fs.readFileSync(path.join(process.cwd(), "content", "home.html"), "utf8");

export default function HomePage() {
  return (
    <>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/scripts/animations.js" strategy="afterInteractive" />
    </>
  );
}
