import LegacyHtmlPage from "@/components/legacy-html-page";
import LegacyRuntime from "@/components/legacy-runtime";
import { loadLegacyPage } from "@/lib/legacy-page";

type LegacyRoutePageProps = {
  fileName: string;
};

export default async function LegacyRoutePage({ fileName }: Readonly<LegacyRoutePageProps>) {
  const page = await loadLegacyPage(fileName);

  return (
    <>
      <LegacyRuntime />
      <LegacyHtmlPage
        bodyAttributes={page.bodyAttributes}
        bodyClass={page.bodyClass}
        bodyInnerHtml={page.bodyInnerHtml}
        inlineScripts={page.inlineScripts}
      />
    </>
  );
}
