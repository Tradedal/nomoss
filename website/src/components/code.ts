import { Array as Arr, Match } from "effect";
import type { Html } from "effect/ui/html";
import type { Token } from "../content/page.js";
import { syntax } from "../styles/typography.css";

/**
 * The tokens helper keeps source text in HTML text nodes so the browser
 * displays markup in code examples verbatim.
 *
 * @see node_modules/effect/src/ui/html/Html.ts (H)
 */
export const tokens = <Msg>(h: Html.H<Msg>, source: readonly Token[]) =>
  Arr.map(source, ({ kind, text }) =>
    Match.value(kind).pipe(
      Match.when("keyword", () => h.b.class(syntax.keyword).children(text)),
      Match.when("name", () => h.strong.class(syntax.name).children(text)),
      Match.when("literal", () => h.span.class(syntax.literal).children(text)),
      Match.when("comment", () => h.i.class(syntax.comment).children(text)),
      Match.when("plain", () => text),
      Match.exhaustive,
    ),
  );
