import { Array as Arr, Match, Option, Schema } from "effect";
import { Head } from "effect/ui";
import { Html, HtmlHead } from "effect/ui/html";
import { directory, guidePage } from "./components/documentation.js";
import { header } from "./components/navigation.js";
import type { Page, Section } from "./content/page.js";
import type { Settings } from "./content/settings.js";
import { pageHead } from "./metadata.js";
import { routes } from "./routes.js";
import * as docs from "./styles/docs.css";
import * as nav from "./styles/navigation.css";

/**
 * The application factory uses the same catalog for the directory and
 * individual pages. A missing entry renders the site's error page.
 *
 * @see node_modules/effect/src/ui/html/HtmlServerHttp.ts (layerHttp)
 */
export const application = (
  pages: readonly Page[],
  sections: readonly Section[],
  site: Settings,
) => {
  /**
   * The findPage helper returns None for a well-formed URL without a
   * catalog entry. The document title and the main view use the same lookup.
   */
  const findPage = (route: typeof routes.Type) => {
    const href = routes.print(route);

    return Arr.findFirst(pages, (page) => page.href === href);
  };

  return Html.component({
    name: "Nomoss",
    props: Schema.Struct({ route: routes }),
    model: routes,
    message: routes,
  }).make({
    init: ($) => $.props.route,
    update: (_, route) => route,
    head: ({ model }) =>
      Match.value(model).pipe(
        Match.tag("Home", "Docs", () => pageHead(site)),
        Match.orElse((route) =>
          findPage(route).pipe(
            Option.match({
              onSome: (page) => pageHead(site, page),
              onNone: () => [
                Head.title(`Page not found · ${site.name}`),
                HtmlHead.meta({ name: "robots", content: "noindex, nofollow" }),
              ],
            }),
          ),
        ),
      ),
    view: (h, route) =>
      h.div(
        h.a.class(nav.skip).attr("href", "#main").children("Skip to content"),
        header(h),
        Match.value(route).pipe(
          Match.tag("Home", "Docs", () =>
            directory(h, sections, site.title, site.description),
          ),
          Match.orElse((value) =>
            findPage(value).pipe(
              Option.match({
                onSome: (page) => guidePage(h, sections, page),
                onNone: () =>
                  h.main
                    .id("main")
                    .class(docs.container)
                    .children(
                      h.h1.class(docs.titles[1]).children("Page not found"),
                      h.a
                        .class(docs.link)
                        .attr("href", "/docs")
                        .children("View documentation"),
                    ),
              }),
            ),
          ),
        ),
      ),
  });
};
