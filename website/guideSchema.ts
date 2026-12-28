import { Schema } from "effect";

/**
 * The guideSchema schema requires the title shown in navigation and the
 * description shared by search results and link previews.
 *
 * @see node_modules/effect/src/ui/html/MarkdownVite.ts (frontmatter)
 */
export const guideSchema = Schema.Struct({
  title: Schema.NonEmptyString.check(Schema.isPattern(/\S/)),
  description: Schema.NonEmptyString.check(Schema.isPattern(/\S/)),
});
