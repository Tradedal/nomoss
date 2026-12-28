# @nomoss/cms

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

Check a collection of documents before you publish it. Your application supplies the text, the parsed fields and an Effect schema. The CMS checks each document against its model and reports broken links with the source file and field. Your application decides how to render the result.

## Check an article

Use Node.js 24 or later. In a new directory, install the preview package and its Effect peer. For a stable release, use `@nomoss/cms` without a tag.

```sh
npm init -y
npm install @nomoss/cms@dev effect@4.2.1
```

Save this example as `article.mts`. It supplies the source in memory, so you can run it without a content directory.

```ts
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
```

Run `node article.mts`. The script prints the validated title, `A field guide to tide pools`. Set the title to an empty string and run it again. The CMS reports `ContentDocumentModelInvalid` for `articles/tide-pools.txt`.

## Resolve a link

Copy the second example into your project and run it.

```sh
cp node_modules/@nomoss/cms/examples/trails.mts .
node trails.mts
```

The first trail points to the second. The script prints an array with one target, `ridge` in the `trails` collection. The installed guide at `node_modules/@nomoss/cms/docs/usage.md` explains how to check a broken link, use real files and validate reusable blocks.

## License

The MIT license is included in `LICENSE`.
