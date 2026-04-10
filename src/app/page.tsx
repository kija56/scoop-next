import type { Metadata } from "next";
import LegacyHtmlPage from "@/components/legacy-html-page";
import { loadLegacyPage } from "@/lib/legacy-page";

export const metadata: Metadata = {
  title: "Scoop Enterprise Systems That Scale With You",
};

export default async function Home() {
  const page = await loadLegacyPage("index.html");

  return (
    <LegacyHtmlPage
      bodyAttributes={page.bodyAttributes}
      bodyClass={page.bodyClass}
      bodyInnerHtml={page.bodyInnerHtml}
      inlineScripts={page.inlineScripts}
    />
  );
}
