# Validate a content collection

Create a fresh `ContentManagement.layerWithDependencies` for each build. All collections in the build need the same service instance so a document can refer to entries in another collection. A failed check can leave previously recorded links in the catalog. Start the next build with a fresh instance.

## Supply the documents

The [article example](../examples/article.mts) passes a title in memory. `ContentDirectorySchema.make("articles")` checks the path syntax. To work with local files, call `yield* cms.directory("articles")` instead. This call also checks that the directory exists relative to the process working directory. A missing directory produces `ContentCollectionDirectoryUnavailable`. A regular file at that path produces `ContentCollectionDirectoryExpected`.

Your application reads each file and parses the fields. Pass its original text and path to `indexDocument`. Choose an ID that is unique within the collection. For a file named `tide-pools.txt`, the example uses `tide-pools`. Use `ContentEntryIdSchema` to check an unfamiliar ID before you accept it. The `ContentEntryId` constructor alone marks a known string for TypeScript.

Call `validateDocument` with the collection, indexed document and parsed fields. It returns the value that the model decoded. You can inspect the cause of `ContentDocumentModelInvalid` to see which field failed. Keep the decoded value if you need it to render the page. The catalog records the indexed document and its links.

## Diagnose a broken link

In the [trails example](../examples/trails.mts), `next` is optional because the final trail has no successor. Its relation specifies one target. Both documents must be in the index before validation can check that the target exists.

Replace `next: second.ref` with the following value and run the example again.

```ts
next: { ...second.ref, apiId: ContentEntryId("missing") },
```

The error `ContentDocumentRelationTargetInvalid` identifies `trails/cove.txt`, the field `next`, and the missing reference. Restore the original value to resolve the link. For several targets, declare the field as `Schema.Array(EntryRefSchema)` and choose cardinality `"many"`. The result of `entryRelations` groups references by field in the order you supplied. Fields with no recorded links have no key.

## Validate blocks and images

Use `contentComponent` to annotate a schema for the properties of a reusable block. Register it with `declareComponent` and include its reference in a call to `declareModularComponentField`. Pass the blocks your parser found to `validateDocumentComponents` after you validate the document links. Keep the original attribute list so the CMS can detect duplicate names. A block that needs linked content requires a relation with cardinality `"many"` on the same model. When the block appears, each occurrence needs one target.

For a collection of WebP images, declare the desktop and mobile file names in the collection's `asset` field. Pass the local paths and public URLs to `imageMetadata`. The service checks that each path names a regular file and returns the byte count for each variant. Your application supplies the URLs and publishes the files.
