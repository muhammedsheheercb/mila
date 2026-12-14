import fs from "node:fs";
import path from "node:path";
import MenuScripts from "../../components/MenuScripts";

export const metadata = {
  title: "Menu: breakfast, brunch, coffee & desserts | Mila Cafe",
  description:
    "Explore Mila Cafe's full menu in Didsbury: Turkish, Levantine and English breakfasts, sourdough, brunch, specialty coffee, matcha, French toast and desserts."
};

const html = fs.readFileSync(path.join(process.cwd(), "content", "menu.html"), "utf8");

export default function MenuPage() {
  return (
    <>
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
      <MenuScripts />
    </>
  );
}
