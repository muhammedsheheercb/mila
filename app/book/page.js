import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

export const metadata = {
  title: "Book a table in Didsbury | Mila Cafe",
  description:
    "Book a table at Mila Cafe in Didsbury, Manchester. Breakfast, brunch, specialty coffee and desserts."
};

const html = fs.readFileSync(path.join(process.cwd(), "content", "book.html"), "utf8");

export default function BookPage() {
  return (
    <>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/scripts/book.js" strategy="afterInteractive" />
    </>
  );
}
