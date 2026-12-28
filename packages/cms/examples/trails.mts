import {
  ContentDirectorySchema,
  ContentEntryId,
  ContentManagement,
  contentModel,
  EntryRefSchema,
} from "@nomoss/cms";
import { Console, Effect, Schema } from "effect";

const trail = contentModel({
  apiId: "trail",
  apiIdPlural: "trails",
  displayName: "Trail",
  schema: Schema.Struct({
    title: Schema.NonEmptyString,
    next: Schema.optionalKey(EntryRefSchema),
  }),
});

await Effect.gen(function* () {
  const cms = yield* ContentManagement;
  const model = yield* cms.declareModel(trail);
  const trails = yield* cms.declareCollection({
    apiId: "trails",
    directory: ContentDirectorySchema.make("trails"),
    model: model.ref,
  });

  yield* cms.declareRelationField({
    apiId: "next",
    model: model.ref,
    targetCollection: trails.ref,
    cardinality: "one",
  });

  // The first trail refers to a later document. Both IDs must exist before
  // validation can decide whether the first trail has a valid destination.
  const first = yield* cms.indexDocument(trails, {
    entryId: ContentEntryId("cove"),
    fileName: "cove.txt",
    filePath: "trails/cove.txt",
    source: "Sheltered Cove",
  });
  const second = yield* cms.indexDocument(trails, {
    entryId: ContentEntryId("ridge"),
    fileName: "ridge.txt",
    filePath: "trails/ridge.txt",
    source: "Sandstone Ridge",
  });

  yield* cms.validateDocument(trails, first.document, {
    title: first.document.source,
    next: second.ref,
  });
  yield* cms.validateDocument(trails, second.document, {
    title: second.document.source,
  });

  const links = yield* cms.entryRelations(first.ref);

  yield* Console.log(links.next);
}).pipe(
  Effect.provide(ContentManagement.layerWithDependencies),
  Effect.runPromise,
);
