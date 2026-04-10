import type { Metadata } from "next";
import LegacyHtmlPage from "@/components/legacy-html-page";
import { loadLegacyPage } from "@/lib/legacy-page";

export const metadata: Metadata = {
  title: "Scoop | Sign In",
};

export default async function SignInPage() {
  const page = await loadLegacyPage("signin.html");

  return (
    <LegacyHtmlPage
      bodyAttributes={page.bodyAttributes}
      bodyClass={page.bodyClass}
      bodyInnerHtml={page.bodyInnerHtml}
      inlineScripts={page.inlineScripts}
    />
  );
}
