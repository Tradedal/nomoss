import { Array as Arr, Boolean as Bool, Match, Option, Schema } from "effect";
import { Head } from "effect/ui";
import { HtmlHead, type Markdown } from "effect/ui/html";
import type { Page } from "./content/page.js";
import type { Settings } from "./content/settings.js";
import { socialImage } from "./media.js";
import { routes } from "./routes.js";

const origin = Schema.decodeUnknownSync(
  Schema.URLFromString.check(
    Schema.makeFilter(
      (url) =>
        ((url.protocol === "https:" || url.protocol === "http:") &&
          url.href === `${url.origin}/`) ||
        "VITE_SITE_ORIGIN must be an HTTP or HTTPS origin without a path",
    ),
  ),
)(import.meta.env.VITE_SITE_ORIGIN ?? "http://127.0.0.1:5173");

export const indexable =
  import.meta.env.PROD &&
  import.meta.env.VITE_INDEXABLE === "true" &&
  origin.protocol === "https:";

/**
 * The absoluteUrl helper gives crawlers and link previews the same origin
 * even when a local server renders the production pages.
 */
export const absoluteUrl = (path: string) => new URL(path, origin).href;

/**
 * The prose helper keeps link labels and inline code in descriptions.
 * Image credits and anchor markers do not describe the article.
 *
 * @see node_modules/effect/src/ui/html/Markdown.ts (Inline)
 */
const prose = (content: readonly Markdown.Inline[]): string =>
  Arr.map(content, (node) =>
    Match.value(node).pipe(
      Match.tag("Text", "InlineCode", (part) => part.value),
      Match.tag("Image", () => ""),
      Match.tag("HardBreak", () => " "),
      Match.orElse((part) => prose(part.content)),
    ),
  ).join("");

const summary = (page: Page, site: Settings) =>
  Match.value(page).pipe(
    Match.tag(
      "Source",
      (file) => `Source for ${file.title} in the ${site.name} repository.`,
    ),
    Match.tag(
      "Guide",
      (guide) =>
        guide.description ??
        Arr.findFirst(guide.page.blocks, (block) =>
          Match.value(block).pipe(
            Match.tag("Paragraph", (paragraph) =>
              Option.some(
                prose(paragraph.content).trim().replace(/\s+/g, " "),
              ).pipe(Option.filter((text) => text.length > 0)),
            ),
            Match.orElse(() => Option.none<string>()),
          ),
        ).pipe(Option.getOrElse(() => guide.title)),
    ),
    Match.exhaustive,
  );

/**
 * The pageHead helper gives both directory URLs one canonical address.
 * Source listings and private builds stay out of the search index.
 *
 * @see node_modules/effect/src/ui/html/HtmlHead.ts (meta, link and jsonLd)
 */
export const pageHead = (site: Settings, page?: Page) => {
  const path = page?.href ?? routes.Docs.href();
  const override = site.pages[path];
  const name = page?.title ?? override?.title ?? site.title;
  const title = `${name} · ${site.name}`;
  const description =
    override?.description ??
    Option.fromNullishOr(page).pipe(
      Option.map((document) => summary(document, site)),
      Option.getOrElse(() => site.description),
    );
  const url = absoluteUrl(path);
  const image = absoluteUrl(socialImage);
  const type = Match.value(page?._tag).pipe(
    Match.when("Guide", () => "TechArticle"),
    Match.when("Source", () => "WebPage"),
    Match.orElse(() => "CollectionPage"),
  );
  const article = page?._tag === "Guide";
  const robots = Bool.match(indexable && page?._tag !== "Source", {
    onTrue: () => "index, follow",
    onFalse: () => "noindex, nofollow",
  });

  return [
    Head.title(title),
    HtmlHead.meta({ name: "description", content: description }),
    HtmlHead.meta({ name: "robots", content: robots }),
    HtmlHead.link({ rel: "canonical", href: url }),
    HtmlHead.meta({ property: "og:site_name", content: site.name }),
    HtmlHead.meta({
      property: "og:type",
      content: Bool.match(article, {
        onTrue: () => "article",
        onFalse: () => "website",
      }),
    }),
    HtmlHead.meta({ property: "og:title", content: title }),
    HtmlHead.meta({ property: "og:description", content: description }),
    HtmlHead.meta({ property: "og:url", content: url }),
    HtmlHead.meta({ property: "og:image", content: image }),
    HtmlHead.meta({ property: "og:image:alt", content: site.imageAlt }),
    HtmlHead.meta({ name: "twitter:card", content: "summary_large_image" }),
    HtmlHead.meta({ name: "twitter:title", content: title }),
    HtmlHead.meta({ name: "twitter:description", content: description }),
    HtmlHead.meta({ name: "twitter:image", content: image }),
    HtmlHead.meta({ name: "twitter:image:alt", content: site.imageAlt }),
    HtmlHead.jsonLd({
      "@context": "https://schema.org",
      "@type": type,
      name,
      description,
      url,
      image,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
    }),
  ];
};
