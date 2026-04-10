import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type LegacyPageData = {
  title: string;
  bodyAttributes: Record<string, string>;
  bodyClass: string;
  bodyInnerHtml: string;
  inlineScripts: string[];
};

const routeRewrites: Record<string, string> = {
  "index.html": "/",
  "signin.html": "/signin",
  "signup.html": "/signup",
  "blog-grid.html": "/blog-grid",
  "blog-single.html": "/blog-single",
  "404.html": "/404",
};

function rewriteLegacyLinks(input: string): string {
  let output = input;
  Object.entries(routeRewrites).forEach(([legacyPath, nextPath]) => {
    output = output.replaceAll(`href="${legacyPath}"`, `href="${nextPath}"`);
    output = output.replaceAll(`href="${legacyPath}#`, `href="${nextPath}#`);
  });
  return output;
}

function extractMatch(content: string, pattern: RegExp, fallback = ""): string {
  const match = pattern.exec(content);
  return match?.[1]?.trim() ?? fallback;
}

function getBodySegments(html: string): { bodyOpenTag: string; rawBody: string } {
  const bodyStart = html.search(/<body\b/i);
  if (bodyStart === -1) {
    return { bodyOpenTag: "", rawBody: "" };
  }

  let inSingleQuote = false;
  let inDoubleQuote = false;
  let tagEnd = -1;

  for (let index = bodyStart; index < html.length; index += 1) {
    const char = html[index];

    if (char === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
      continue;
    }
    if (char === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
      continue;
    }
    if (char === ">" && !inSingleQuote && !inDoubleQuote) {
      tagEnd = index;
      break;
    }
  }

  if (tagEnd === -1) {
    return { bodyOpenTag: "", rawBody: "" };
  }

  const bodyOpenTag = html.slice(bodyStart + "<body".length, tagEnd);
  const bodyEnd = html.search(/<\/body>/i);
  const rawBody = bodyEnd === -1 ? "" : html.slice(tagEnd + 1, bodyEnd);

  return { bodyOpenTag, rawBody };
}

function parseBodyAttributes(bodyOpenTag: string) {
  const attributes: Record<string, string> = {};
  const attrRegex = /([:@\w-]+)\s*=\s*"([^"]*)"/g;
  let match = attrRegex.exec(bodyOpenTag);

  while (match) {
    const [, key, value] = match;
    if (key !== "class") {
      attributes[key] = value;
    }
    match = attrRegex.exec(bodyOpenTag);
  }

  return attributes;
}

export async function loadLegacyPage(fileName: string): Promise<LegacyPageData> {
  const filePath = join(process.cwd(), "src", "legacy-pages", fileName);
  const html = await readFile(filePath, "utf8");
  const { bodyOpenTag, rawBody } = getBodySegments(html);

  const title = extractMatch(html, /<title>([\s\S]*?)<\/title>/i, "Scoop");
  const bodyClass = extractMatch(bodyOpenTag, /class="([^"]*)"/i);
  const inlineScripts: string[] = [];
  const scriptTagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let scriptMatch = scriptTagRegex.exec(rawBody);
  while (scriptMatch) {
    const attributes = scriptMatch[1] ?? "";
    const scriptContent = (scriptMatch[2] ?? "").trim();
    if (!/\bsrc\s*=/i.test(attributes) && scriptContent.length > 0) {
      inlineScripts.push(scriptContent);
    }
    scriptMatch = scriptTagRegex.exec(rawBody);
  }

  const bodyInnerHtml = rewriteLegacyLinks(rawBody.replaceAll(/<script[\s\S]*?<\/script>/gi, ""));

  return {
    title,
    bodyAttributes: parseBodyAttributes(bodyOpenTag),
    bodyClass,
    bodyInnerHtml,
    inlineScripts,
  };
}
