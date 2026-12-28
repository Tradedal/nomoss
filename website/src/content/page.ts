import type { Markdown } from "effect/ui/html";

/**
 * The Token interface retains the exact text of each source fragment.
 * Plain tokens include the whitespace between highlighted words.
 */
export interface Token {
  readonly kind: "keyword" | "literal" | "comment" | "name" | "plain";
  readonly text: string;
}

/**
 * The Page type assigns each guide or source file a local URL. Source listings
 * use the file path as their title and preserve one-based line numbers.
 */
export type Page = {
  readonly title: string;
  readonly description?: string;
  readonly href: string;
  readonly highlight?: (source: string) => readonly Token[];
} & (
  | {
      readonly _tag: "Guide";
      readonly page: Markdown.Document;
      readonly images?: Readonly<Record<string, string>>;
    }
  | {
      readonly _tag: "Source";
      readonly source: string;
    }
);

export interface Section {
  readonly title: string;
  readonly pages: readonly Page[];
}
