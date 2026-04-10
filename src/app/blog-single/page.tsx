import type { Metadata } from "next";
import LegacyHtmlPage from "@/components/legacy-html-page";
import { loadLegacyPage } from "@/lib/legacy-page";

export const metadata: Metadata = {
  title: "Scoop | Blog Details",
};

export default async function BlogSinglePage() {
  const page = await loadLegacyPage("blog-single.html");

  return (
    <LegacyHtmlPage
      bodyAttributes={page.bodyAttributes}
      bodyClass={page.bodyClass}
      bodyInnerHtml={page.bodyInnerHtml}
      inlineScripts={page.inlineScripts}
    />
  );
}
