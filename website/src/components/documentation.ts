import { Array as Arr, Boolean as Bool, Match, Option } from "effect";
import { type Html, Markdown } from "effect/ui/html";
import type { Page, Section } from "../content/page.js";
import type { routes } from "../routes.js";
import * as docs from "../styles/docs.css";
import { tokens } from "./code.js";
import { icon } from "./icon.js";

/**
 * The code helper returns plain text when the page has no scanner. Both
 * forms keep HTML in the example visible as source text.
 */
const code = <Msg>(
  h: Html.H<Msg>,
  text: string,
  highlight?: Page["highlight"],
) => {
  return Option.fromNullishOr(highlight).pipe(
    Option.match({
      onNone: () => text,
      onSome: (scan) => tokens(h, scan(text)),
    }),
  );
};

const alignment = {
  None: undefined,
  Left: "left",
  Center: "center",
  Right: "right",
} as const;

const terminalLanguages = ["sh", "shell", "bash", "console", "text"];
const typeScriptLanguages = ["ts", "typescript", "mts"];

/**
 * The article view highlights TypeScript fences. Source links can address
 * individual lines even in files that have no language annotation.
 *
 * @see node_modules/effect/src/ui/html/Markdown.ts (view, CodeBlock and inlineIslands)
 */
const article = (h: Html.H<typeof routes.Type>, current: Page) => {
  return Match.value(current).pipe(
    Match.tag("Guide", (current) =>
      Markdown.view(h, current.page, {
        inlineIslands: {
          Anchor: (view, attrs) => view.span.id(attrs.id).class(docs.anchor),
        },
        views: {
          Heading: (view, { level }, content) =>
            view[`h${level}`].class(docs.titles[level]).children(content),
          Paragraph: (view, _, content) =>
            view.p.class(docs.paragraph).children(content),
          Link: (view, { url, title }, content) =>
            view.a
              .class(docs.link)
              .attr("href", url)
              .attr("title", Option.getOrUndefined(title))
              .children(content),
          InlineCode: (view, { value }) =>
            view.code.class(docs.inlineCode).children(value),
          CodeBlock: (view, block) => {
            const scanner = block.language.pipe(
              Option.filter((language) =>
                typeScriptLanguages.includes(language),
              ),
              Option.map(() => current.highlight),
              Option.getOrUndefined,
            );

            const style = block.language.pipe(
              Option.filter((language) => terminalLanguages.includes(language)),
              Option.match({
                onNone: () => docs.block,
                onSome: () => docs.terminal,
              }),
            );

            return view.pre
              .class(style)
              .children(view.code.children(code(view, block.value, scanner)));
          },
          Image: (view, image) =>
            view.img.class(docs.image).attrs({
              title: Option.getOrUndefined(image.title),
              alt: image.alt,
              loading: "lazy",
              decoding: "async",
              src: current.images?.[image.url] ?? image.url,
            }),
          Table: (view, _table, header, rows) =>
            view.div
              .class(docs.table)
              .children(
                view.table
                  .class(docs.data)
                  .children(view.thead(header), view.tbody.children(rows)),
              ),
          TableCell: (view, _, content, align, header) =>
            Bool.match(header, {
              onTrue: () =>
                view.th
                  .class(docs.column)
                  .style({ textAlign: alignment[align] })
                  .children(content),
              onFalse: () =>
                view.td
                  .class(docs.cell)
                  .style({ textAlign: alignment[align] })
                  .children(content),
            }),
        },
      }),
    ),
    Match.tag("Source", (current) => {
      const scanner = Bool.match(/\.m?ts$/.test(current.title), {
        onTrue: () => current.highlight,
        onFalse: () => undefined,
      });

      const lines = Arr.map(current.source.split("\n"), (line, index) =>
        h.span
          .class(docs.sourceLine)
          .id(`L${index + 1}`)
          .children(code(h, line, scanner), "\n"),
      );

      return h.div(
        h.div
          .class(docs.location)
          .children(
            current.title.replace(/[^/]+$/, "").replaceAll("/", " / ") ||
              "Source",
          ),
        h.h1.class(docs.filename).children(current.title.split("/").at(-1)),
        h.pre.class(docs.block).children(h.code.children(...lines)),
      );
    }),
    Match.exhaustive,
  );
};

/**
 * The topics helper gives the directory and sidebar the same reading order.
 * Readers open source listings from the guides that cite them.
 *
 * @see refs/effect/packages/effect/src/Array.ts (map)
 */
const topics = (
  h: Html.H<typeof routes.Type>,
  sections: readonly Section[],
  current?: Page,
) => {
  const { heading, link } = Bool.match(current !== undefined, {
    onTrue: () => ({ heading: h.h3.class(docs.groupTitle), link: docs.topic }),
    onFalse: () => ({ heading: h.h2.class(docs.category), link: docs.entry }),
  });

  return Arr.map(sections, ({ title: section, pages: items }) =>
    h.section.key(section).children(
      heading.children(section),
      ...Arr.map(items, (item) =>
        h.a
          .class(link)
          .key(item.href)
          .attrs({
            href: item.href,
            "aria-current": Bool.match(item === current, {
              onTrue: () => "page" as const,
              onFalse: () => "false" as const,
            }),
          })
          .children(item.title),
      ),
    ),
  );
};

/**
 * The directory view gives visitors a direct link to each published guide
 * at both the site root and the documentation root.
 */
export const directory = (
  h: Html.H<typeof routes.Type>,
  sections: readonly Section[],
  title: string,
  description: string,
) =>
  h.main
    .id("main")
    .class(docs.container)
    .children(
      h.h1.class(docs.indexTitle).children(title),
      h.p.class(docs.introduction).children(description),
      h.nav
        .class(docs.directory)
        .attr("aria-label", title)
        .children(...topics(h, sections)),
    );

/**
 * The guidePage view follows the supplied order within a section. Markdown
 * aliases and one-based source line IDs let readers open a link at its
 * original location.
 *
 * @see node_modules/effect/src/ui/html/Markdown.ts (view and inlineIslands)
 */
export const guidePage = (
  h: Html.H<typeof routes.Type>,
  sections: readonly Section[],
  current: Page,
) => {
  const next = Arr.findFirst(sections, (section) =>
    section.pages.includes(current),
  ).pipe(
    Option.flatMap(({ pages }) => Arr.get(pages, pages.indexOf(current) + 1)),
  );

  return h.main
    .id("main")
    .class(docs.docs)
    .children(
      h.aside
        .class(docs.sidebar)
        .children(
          h.h2.class(docs.directoryTitle).children("Documentation"),
          h.a
            .class(docs.topicToggle)
            .attr("href", "#topics")
            .children("Browse topics ↓"),
          h.div
            .id("topics")
            .children(
              h.a
                .class(docs.topicToggle)
                .attr("href", "#main")
                .children("Close topics ↑"),
              ...topics(h, sections, current),
            ),
        ),
      h.article.class(docs.article).children(
        article(h, current),
        next.pipe(
          Option.map((page) =>
            h.a
              .class(docs.next)
              .attr("href", page.href)
              .children(page.title, icon(h, "arrow")),
          ),
          Option.getOrUndefined,
        ),
      ),
    );
};
