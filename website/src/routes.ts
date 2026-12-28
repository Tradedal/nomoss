import { Schema } from "effect";
import { Route } from "effect/ui";

/**
 * The routes union accepts guide slugs before the server checks the catalog.
 * An unpublished slug and an unmatched path both get a 404 response.
 *
 * @see node_modules/effect/src/ui/html/HtmlServerHttp.ts (layerHttp)
 */
export const routes = Route.union({
  Home: Route.make("/"),
  Docs: Route.make("/docs"),
  Guide: Route.make("/docs/:slug", { params: { slug: Schema.String } }),
  Reference: Route.make("/docs/:section/:page", {
    params: { section: Schema.String, page: Schema.String },
  }),
  Source: Route.make("/source/:name", { params: { name: Schema.String } }),
  Missing: Route.make("/*"),
});
