import {
  ContentDirectorySchema,
  ContentEntryId,
  ContentManagement,
  contentModel,
} from "@nomoss/cms";
import { Console, Effect, Schema } from "effect";

const article = contentModel({
  apiId: "article",
  apiIdPlural: "articles",
  displayName: "Article",
  schema: Schema.Struct({ title: Schema.NonEmptyString }),
});

await Effect.gen(function* () {
  const cms = yield* ContentManagement;
  const model = yield* cms.declareModel(article);
  const articles = yield* cms.declareCollection({
    apiId: "articles",
    directory: ContentDirectorySchema.make("articles"),
    model: model.ref,
  });

  const fields = { title: "A field guide to tide pools" };
  const entry = yield* cms.indexDocument(articles, {
    entryId: ContentEntryId("tide-pools"),
    fileName: "tide-pools.txt",
    filePath: "articles/tide-pools.txt",
    source: fields.title,
  });

  const value = yield* cms.validateDocument(articles, entry.document, fields);

  yield* Console.log(value);
}).pipe(
  Effect.provide(ContentManagement.layerWithDependencies),
  Effect.runPromise,
);
