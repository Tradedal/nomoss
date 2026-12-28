import { document } from "virtual:effect/ui/document";
import { ContentManagement } from "@nomoss/cms";
import {
  Array as Arr,
  Boolean as Bool,
  Effect,
  Layer,
  Option,
  Order,
  Record,
} from "effect";
import { HttpRouter, HttpServerResponse } from "effect/http";
import { layerHttp } from "effect/ui/html/HtmlServerHttp";
import { siteSettings } from "./content/settings.js";
import { absoluteUrl, indexable } from "./metadata.js";
import { referencePages } from "./references.js";
import { routes } from "./routes.js";
import { application } from "./site.js";

const { pages, site, sections } = await Effect.all({
  pages: referencePages,
  site: siteSettings,
}).pipe(
  Effect.tap(({ pages, site }) =>
    Effect.forEach(Record.keys(site.pages), (path) =>
      Effect.succeed(path).pipe(
        Effect.filterOrFail(
          (href) =>
            href === routes.Docs.href() ||
            Arr.some(pages, (page) => page.href === href),
          () =>
            new Error(`Unknown metadata path in content/site.json: ${path}`),
        ),
      ),
    ),
  ),
  Effect.map(({ pages: documents, site }) => {
    const pages = Arr.map(documents, (page) => ({
      ...page,
      title: site.pages[page.href]?.title ?? page.title,
    }));

    // The first matching section owns a page. A specific path can precede
    // a broader prefix without duplicating links in the directory.
    // See refs/effect/packages/effect/src/Array.ts (findFirst, groupBy and sortWith).
    const groups = Arr.groupBy(pages, (page) =>
      Arr.findFirst(site.navigation, (section) =>
        Arr.some(
          section.paths,
          (path) => page.href === path || page.href.startsWith(`${path}/`),
        ),
      ).pipe(
        Option.map((section) => section.title),
        Option.getOrElse(() => ""),
      ),
    );
    const sections = Arr.flatMap(site.navigation, ({ title }) => {
      const items = groups[title] ?? [];
      const ordered = Arr.sortWith(
        items,
        (item) => site.pages[item.href]?.order ?? Infinity,
        Order.Number,
      );
      return Bool.match(ordered.length > 0, {
        onTrue: () => [{ title, pages: ordered }],
        onFalse: () => [],
      });
    });

    return { pages, site, sections };
  }),
  Effect.provide(ContentManagement.layerWithDependencies),
  Effect.runPromise,
);

/**
 * The paths list contains only successful HTML pages. The server returns
 * a 404 for every other path that reaches the HTML renderer.
 *
 * @see node_modules/effect/src/ui/html/HtmlServerVite.ts (prerender paths)
 */
const paths = [
  routes.Home.href(),
  routes.Docs.href(),
  ...Arr.map(pages, (page) => page.href),
];

export const prerender = [...paths, "/robots.txt", "/sitemap.xml", "/404"];

const links = Bool.match(indexable, {
  onTrue: () => [
    routes.Docs.href(),
    ...Arr.map(
      Arr.filter(pages, (page) => page._tag === "Guide"),
      (page) => page.href,
    ),
  ],
  onFalse: () => [],
});
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Arr.map(links, (path) => `<url><loc>${absoluteUrl(path).replaceAll("&", "&amp;")}</loc></url>`).join("\n")}
</urlset>`;
const robots = Bool.match(indexable, {
  onTrue: () =>
    `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`,
  onFalse: () => "User-agent: *\nDisallow: /\n",
});

// The server checks the concrete list of pages because a reference URL can
// match the route pattern without naming a document. A rendering failure
// takes priority over that lookup.
// See node_modules/effect/src/ui/html/HtmlServerHttp.ts (layerHttp status).
const html = layerHttp(application(pages, sections, site), {
  routes,
  document,
  status: (route, rendered) =>
    Bool.match(rendered.failures.length > 0, {
      onTrue: () => 500,
      onFalse: () =>
        Bool.match(Arr.contains(paths, routes.print(route)), {
          onTrue: () => 200,
          onFalse: () => 404,
        }),
    }),
});

// Exact routes serve crawler files before the HTML catch-all.
// See node_modules/effect/src/http/HttpRouter.ts (add).
export default Layer.mergeAll(
  HttpRouter.add("GET", "/robots.txt", HttpServerResponse.text(robots)),
  HttpRouter.add(
    "GET",
    "/sitemap.xml",
    HttpServerResponse.text(sitemap, { contentType: "application/xml" }),
  ),
  html,
);
