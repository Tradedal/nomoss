import { ContentEntryId, ContentManagement, contentModel } from "@nomoss/cms";
import { Array as Arr, Effect, Schema } from "effect";
import source from "../../content/site.json?raw";

const text = Schema.Trimmed.check(Schema.isNonEmpty());
const settings = Schema.Struct({
  name: text,
  title: text,
  description: text,
  imageAlt: text,
  navigation: Schema.NonEmptyArray(
    Schema.Struct({
      title: text,
      paths: Schema.NonEmptyArray(
        text.check(Schema.isPattern(/^\/[^/#?\s]+(?:\/[^/#?\s]+)*$/)),
      ),
    }),
  ).check(
    Schema.makeFilter(
      (groups) =>
        Arr.dedupe(Arr.map(groups, (group) => group.title)).length ===
          groups.length || "Section titles must be unique",
    ),
  ),
  pages: Schema.Record(
    Schema.String,
    Schema.Struct({
      title: Schema.optionalKey(text),
      order: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      description: Schema.optionalKey(text),
    }),
  ),
});

export type Settings = typeof settings.Type;

/**
 * The siteSettings Effect checks the shared metadata once per build.
 * Authors can override a document's title or description by its public path.
 *
 * @see packages/cms/docs/usage.md (Supply the documents)
 * @see refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export const siteSettings = Effect.gen(function* () {
  const cms = yield* ContentManagement;
  const model = yield* cms.declareModel(
    contentModel({
      apiId: "site",
      apiIdPlural: "sites",
      displayName: "Site",
      schema: settings,
    }),
  );
  const directory = yield* cms.directory("content");
  const collection = yield* cms.declareCollection({
    apiId: "sites",
    directory,
    model: model.ref,
  });
  const { document } = yield* cms.indexDocument(collection, {
    entryId: ContentEntryId("site"),
    filePath: "content/site.json",
    fileName: "site.json",
    source,
  });
  const fields = yield* Schema.decodeUnknownEffect(
    Schema.fromJsonString(Schema.Record(Schema.String, Schema.Unknown)),
  )(source);

  return yield* cms
    .validateDocument(collection, document, fields)
    .pipe(
      Effect.filterOrFail(
        Schema.is(settings),
        () => new Error("Invalid site metadata"),
      ),
    );
});
