import { NodeFileSystem } from "@effect/platform-node";
import {
  Array as Arr,
  Boolean as Bool,
  Effect,
  FileSystem,
  Match,
  Option,
  Path,
  Record,
  Schema,
} from "effect";
import { Markdown } from "effect/ui/html";
import { parseMarkdown } from "effect/ui/html/MarkdownParser";
import { highlight } from "./content/highlight.js";
import { images } from "./media.js";
import { routes } from "./routes.js";

/**
 * The originals import selects the repository documents eligible for local
 * pages. The server needs the Markdown source so it can resolve links relative
 * to each file before it parses the document.
 *
 * @see node_modules/vite/types/importGlob.d.ts (eager, query and import)
 */
const originals = import.meta.glob<string>(
  [
    "../../docs/{benchmarks,cli,development,design,operations,providers,sdk}/*.md",
    "!../../docs/design/website.md",
    "../../docs/stacks.md",
    "../../packages/cms/{README,docs/usage,docs/development}.md",
    "../../examples/*/README.md",
    "../../examples/items-api/cdk/README.md",
    "../../examples/stripe-billing/preview.md",
    "../../providers/aws/README.md",
    "../../providers/aws/sdk/{README.md,*/README.md}",
    "../../src/providers/*/README.md",
    "../../src/providers/stripe/client/README.md",
    "../../tools/{awsServiceResources,stripe}/README.md",
    "../../ROADMAP.md",
    "../../README.md",
  ],
  { query: "?raw", import: "default", eager: true },
);

const guides = import.meta.glob<{
  default: Markdown.DocumentEncoded;
  frontmatter?: Readonly<Record<string, string>>;
}>("../guides/*.md", { eager: true });

/**
 * The route helper assigns a local URL to each repository document. Nested
 * package and example names share one path segment because the reference route
 * accepts a section and one page name.
 */
const route = (path: string) =>
  Match.value(path).pipe(
    Match.when("packages/cms/README.md", () => "/docs/packages/cms"),
    Match.when("packages/cms/docs/usage.md", () => "/docs/cms/usage"),
    Match.when(
      "packages/cms/docs/development.md",
      () => "/docs/development/cms",
    ),
    Match.when("README.md", () => "/docs/guides/overview"),
    Match.when("ROADMAP.md", () => "/docs/guides/roadmap"),
    Match.when("docs/stacks.md", () => "/docs/guides/stacks"),
    Match.when(
      (p) => p.startsWith("docs/"),
      (p) => `/${p.replace(/\.md$/, "")}`,
    ),
    Match.when(
      (p) => p.startsWith("examples/") || p.startsWith("tools/"),
      (file) => {
        const section = file.split("/")[0];
        const page = file
          .replace(/^[^/]+\//, "")
          .replace(/\/README\.md$|\.md$/, "")
          .replaceAll("/", "-");

        return `/docs/${section}/${page}`;
      },
    ),
    Match.orElse((file) => {
      const name = file
        .replace(/^(src\/)?providers\/|\/README\.md$/g, "")
        .replaceAll("/", "-");

      return `/docs/packages/${name}`;
    }),
  );

const docFiles = Record.mapKeys(originals, (file) =>
  file.replace(/^\.\.\/\.\.\//, ""),
);

/**
 * The headingId helper supplies fragment identifiers for section links in
 * repository Markdown. Explicit aliases keep the IDs that the author chose.
 */
const headingId = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_ -]/gu, "")
    .trim()
    .replaceAll(" ", "-");

const anchors = { Anchor: Schema.Struct({ id: Schema.String }) };
const external = /^https?:\/\//;
const project =
  /^https:\/\/github\.com\/Tradedal\/nomoss\/(?:tree|blob)\/dev\//;

/**
 * The sourceHref helper keeps a repository path in one route segment so a
 * source link can append a line number as its fragment.
 */
const sourceHref = (file: string) =>
  `/source/${file.replaceAll("/", "~").replaceAll(".", "-")}`;

/**
 * The referencePages Effect reads the selected repository guides only on the
 * server. Effect Markdown accepts inline islands in table cells but rejects
 * raw HTML. Anchor islands keep existing links to rows and section aliases.
 *
 * @see node_modules/effect/src/ui/html/MarkdownParser.ts (inlineIslands)
 * @see node_modules/vite/types/importGlob.d.ts (eager imports with a raw query)
 */
export const referencePages = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  /**
   * The targets helper resolves relative links against their source file. A
   * directory can point to its README, and a bare fragment stays on the
   * current page.
   */
  const targets = (file: string, url: string) => {
    const [raw, fragment] = url.split("#");
    const local = Match.value(raw).pipe(
      Match.when(
        (s) => project.test(s),
        (s) => s.replace(project, ""),
      ),
      Match.when("", () => file),
      Match.orElse((s) =>
        path.normalize(path.join(path.dirname(file), s)).replace(/\/$/, ""),
      ),
    );

    const target = Arr.findFirst([local, `${local}/README.md`], (p) =>
      Record.has(docFiles, p),
    ).pipe(Option.getOrElse(() => local));

    return {
      target,
      hash: Option.fromNullishOr(fragment).pipe(
        Option.map((id) => `#${id}`),
        Option.getOrElse(() => ""),
      ),
    };
  };

  const docs = yield* Effect.forEach(
    Record.toEntries(docFiles),
    Effect.fn("parseReference")(function* ([file, source]) {
      const href = route(file);
      const title = source.match(/^# (.+)$/m)?.[1] ?? file;

      const links = new Set<string>();

      /**
       * The rewriteLink helper records local targets for the source viewer.
       * It leaves the label visible when a repository link points to a
       * tracker or to a GitHub page outside the selected revision.
       */
      const rewriteLink = (full: string, label: string, url: string) =>
        Match.value(url).pipe(
          Match.when(
            (s) => s.startsWith("https://raw.githubusercontent.com/Tradedal/"),
            (s) => `[${label}](${path.basename(s)})`,
          ),
          Match.when(
            "https://github.com/Tradedal/nomoss",
            () => `[${label}](/docs/guides/overview)`,
          ),
          Match.when(
            (s) => s.startsWith("https://github.com/") && !project.test(s),
            () => label,
          ),
          Match.when(
            (s) => external.test(s) && !project.test(s),
            () => full,
          ),
          Match.when(
            (s) => s.includes("attempts/"),
            () => label,
          ),
          Match.orElse((s) => {
            const { target, hash } = targets(file, s);
            links.add(target);

            const destination = Match.value(target).pipe(
              Match.when((t) => Record.has(docFiles, t), route),
              Match.orElse(sourceHref),
            );

            return `[${label}](${destination}${hash})`;
          }),
        );

      /**
       * The normalizeProse helper translates HTML aliases into inline islands
       * that Markdown.view can render in headings and table cells.
       *
       * @see node_modules/effect/src/ui/html/MarkdownParser.ts (inlineIslands)
       */
      const normalizeProse = (part: string) =>
        part
          .replace(/^<p align="center">.*<\/p>$/gm, "")
          .replace(/^<\/?details>$/gm, "")
          .replace(/<summary>(.*?)<\/summary>/g, "**$1**")
          .replace(/<a id="([^"]+)"><\/a>/g, ':Anchor[]{id="$1"}')
          .replace(
            /^(#{1,6}) (.+)$/gm,
            (_, prefix, name) =>
              `${prefix} :Anchor[]{id="${headingId(name)}"}${name}`,
          )
          .replace(/\[([^\]]+)\]\(([^ )]+)\)/g, rewriteLink);

      // Code samples can contain literal Markdown. The parser must receive
      // those examples exactly as the author wrote them.
      const parts = source.split(/(^```[^\n]*\n[\s\S]*?^```\s*$)/gm);
      const normalized = Arr.map(parts, (part) =>
        Bool.match(part.startsWith("```"), {
          onTrue: () => part,
          onFalse: () => normalizeProse(part),
        }),
      ).join("");

      const page = yield* Effect.try({
        try: () => parseMarkdown(normalized, { inlineIslands: anchors }),
        catch: (cause) => new Error(`${file}: ${String(cause)}`, { cause }),
      });

      return {
        _tag: "Guide" as const,
        page,
        title,
        href,
        links,
        images,
        highlight,
      };
    }),
  );

  const files = Arr.dedupe(
    Arr.flatMap(docs, (doc) => Arr.fromIterable(doc.links)),
  ).filter((file) => !Record.has(docFiles, file));

  // A link that does not resolve to a document can expose local files in
  // the static build. Check the repository path before any file system read.
  const sources = yield* Effect.forEach(
    files,
    Effect.fn("readExample")(function* (file) {
      yield* Effect.succeed(file).pipe(
        Effect.filterOrFail(
          (name) =>
            /^(?:packages\/cms\/(?:examples\/(?:article|trails)\.mts|src\/(?:index|contentManagement|contentGraphStore)\.ts)|(?:providers|examples|src|tools|tests|media)\/[\w./-]+|\.github\/workflows\/release\.yml|\.projenrc\.ts|LICENSE)$/.test(
              name,
            ) && !name.includes(".."),
          () => new Error(`Unknown source: ${file}`),
        ),
      );

      const location = path.join("..", file);
      const info = yield* fs.stat(location);
      const source = yield* Bool.match(info.type === "File", {
        onTrue: () => fs.readFileString(location),
        onFalse: () =>
          fs
            .readDirectory(location)
            .pipe(Effect.map((names) => names.join("\n"))),
      });

      return {
        _tag: "Source" as const,
        title: file,
        href: sourceHref(file),
        source,
        highlight,
      };
    }),
  );

  // MarkdownVite checks the fields of a present block. The directory
  // requires every guide to supply one for its title and description.
  // See node_modules/effect/src/ui/html/MarkdownVite.ts (frontmatter).
  const authored = yield* Effect.forEach(
    Record.toEntries(guides),
    Effect.fn("readGuide")(function* ([file, guide]) {
      const fields = yield* Effect.fromNullishOr(guide.frontmatter).pipe(
        Effect.mapError(() => new Error(`Missing frontmatter in ${file}`)),
      );
      const slug = path.basename(file, ".md");

      return {
        _tag: "Guide" as const,
        href: routes.Guide.href({ params: { slug } }),
        title: fields.title,
        description: fields.description,
        page: Markdown.decodeDocument(guide.default),
        highlight,
      };
    }),
  );

  return [...authored, ...docs, ...sources];
}).pipe(Effect.provide([NodeFileSystem.layer, Path.layer]));
