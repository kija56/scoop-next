import LegacyHtmlPage from "@/components/legacy-html-page";
import { loadLegacyPage } from "@/lib/legacy-page";

export default async function NotFound() {
  const page = await loadLegacyPage("404.html");

  return (
    <LegacyHtmlPage
      bodyAttributes={page.bodyAttributes}
      bodyClass={page.bodyClass}
      bodyInnerHtml={page.bodyInnerHtml}
      inlineScripts={page.inlineScripts}
    />
  );
}
