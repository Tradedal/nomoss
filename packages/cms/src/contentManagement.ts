import * as NodeFileSystem from "@effect/platform-node-shared/NodeFileSystem";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  FileSystem,
  Layer,
  Match,
  Option,
  Record as Rec,
  Ref,
  Schema,
  SchemaAST,
} from "effect";

import {
  type ContentCollectionDeclaration,
  type ContentCollectionNode,
  ContentCollectionNodeSchema,
  type ContentComponentNode,
  ContentComponentNodeSchema,
  type ContentComponentUsage,
  type ContentDocument,
  type ContentDocumentNode,
  ContentDocumentNodeSchema,
  ContentModelDeclarationSchema,
  type ContentModelNode,
  ContentModelNodeSchema,
  type ContentModularComponentFieldDeclaration,
  type ContentModularComponentFieldNode,
  ContentModularComponentFieldNodeSchema,
  type ContentRelationDeclaration,
  type ContentRelationFieldNode,
  ContentRelationFieldNodeSchema,
  type ContentSingletonDeclaration,
  type ContentSingletonNode,
  ContentSingletonNodeSchema,
  type ImageAssetDocument,
  type PublishedImage,
  PublishedImageSchema,
} from "./catalog.js";
import { ContentDirectorySchema } from "./contentDirectory.js";
import { ContentGraphStore } from "./contentGraphStore.js";
import {
  readContentComponentSchemaAnnotation,
  readContentModelSchemaAnnotation,
} from "./contentModel.js";
import {
  type ContentCollectionRef,
  ContentCollectionRefSchema,
  ContentComponentRefSchema,
  type ContentModelRef,
  ContentModelRefSchema,
  ContentModularComponentFieldRefSchema,
  ContentRelationFieldRefSchema,
  ContentSingletonRefSchema,
  contentReferenceString,
  type EntryRef,
  EntryRefSchema,
} from "./contentReference.js";

/**
 * The properties helper restricts relation names and component attributes
 * to explicit object fields. A string index signature cannot declare a link.
 *
 * @see refs/effect/packages/effect/src/SchemaAST.ts (Objects.propertySignatures)
 */
const properties = (schema: Schema.Top) =>
  Match.value(schema.ast).pipe(
    Match.when(SchemaAST.isObjects, (ast) => ast.propertySignatures),
    Match.orElse(() => []),
  );

/**
 * The GeneratedEntryReference type accepts literals from generated modules.
 * The CMS checks the tags and entry ID before it looks up either end of a link.
 */
export type GeneratedEntryReference = {
  readonly _tag: string;
  readonly collection: {
    readonly _tag: string;
    readonly apiId: string;
  };
  readonly apiId: string;
};

/**
 * The GeneratedCollectionReferences type keeps the named entries available
 * to link authors even when the generator also supplies a nested catalog.
 */
export type GeneratedCollectionReferences = {
  readonly ref: Readonly<Record<string, GeneratedEntryReference>>;
  readonly catalog?: unknown;
};

/**
 * The ContentModelSchemaAnnotationMissing error indicates that a model schema
 * lacks the CMS identity required to place its entries in the catalog.
 */
export class ContentModelSchemaAnnotationMissing extends Data.TaggedError(
  "ContentModelSchemaAnnotationMissing",
)<{ readonly schema: string }> {}

/**
 * The ContentComponentSchemaAnnotationMissing error indicates that a reusable
 * content component schema lacks the CMS identity required for registration.
 */
export class ContentComponentSchemaAnnotationMissing extends Data.TaggedError(
  "ContentComponentSchemaAnnotationMissing",
)<{ readonly schema: string }> {}

/**
 * The ContentRelationFieldMissingFromModel error indicates that a declared
 * relation names a field that its content model does not expose.
 */
export class ContentRelationFieldMissingFromModel extends Data.TaggedError(
  "ContentRelationFieldMissingFromModel",
)<{ readonly apiId: string; readonly model: string }> {}

/**
 * The ContentModelFieldContractUnavailable error indicates that a relation was
 * declared before the CMS retained the selected model's field contract.
 */
export class ContentModelFieldContractUnavailable extends Data.TaggedError(
  "ContentModelFieldContractUnavailable",
)<{ readonly model: string }> {}

/**
 * The ContentCollectionDirectoryMalformed error indicates that a collection
 * declaration supplied a path that cannot name content.
 */
export class ContentCollectionDirectoryMalformed extends Data.TaggedError(
  "ContentCollectionDirectoryMalformed",
)<{ readonly directory: string }> {}

/**
 * The ContentCollectionDirectoryUnavailable error indicates that a declared
 * content directory cannot be read from the configured file system.
 */
export class ContentCollectionDirectoryUnavailable extends Data.TaggedError(
  "ContentCollectionDirectoryUnavailable",
)<{ readonly directory: string }> {}

/**
 * The ContentCollectionDirectoryExpected error indicates that a collection
 * declaration points to a file where document discovery requires a directory.
 */
export class ContentCollectionDirectoryExpected extends Data.TaggedError(
  "ContentCollectionDirectoryExpected",
)<{ readonly directory: string }> {}

/**
 * The ContentCollectionEntryReferenceCollectionMismatch error indicates that
 * generated entry references were supplied for a different collection than the
 * declaration.
 */
export class ContentCollectionEntryReferenceCollectionMismatch extends Data.TaggedError(
  "ContentCollectionEntryReferenceCollectionMismatch",
)<{
  readonly collection: string;
  readonly entry: EntryRef;
}> {}

/**
 * The ContentEntryRelationFieldUnavailable error indicates that an entry link
 * names a relation that the source content model has not declared.
 */
export class ContentEntryRelationFieldUnavailable extends Data.TaggedError(
  "ContentEntryRelationFieldUnavailable",
)<{ readonly field: string; readonly model: string }> {}

/**
 * The ContentDocumentModelInvalid error indicates that a content entry did not
 * provide the fields that its selected content model requires.
 */
export class ContentDocumentModelInvalid extends Data.TaggedError(
  "ContentDocumentModelInvalid",
)<{
  readonly cause: unknown;
  readonly filePath: string;
  readonly model: string;
}> {}

/**
 * The ContentDocumentRelationInvalid error indicates that a content relation
 * did not provide the declared one-or-many entry-reference value.
 */
export class ContentDocumentRelationInvalid extends Data.TaggedError(
  "ContentDocumentRelationInvalid",
)<{
  readonly field: string;
  readonly filePath: string;
  readonly model: string;
}> {}

/**
 * The ContentDocumentRelationTargetInvalid error indicates that the linked
 * entry is missing or belongs to a different collection.
 */
export class ContentDocumentRelationTargetInvalid extends Data.TaggedError(
  "ContentDocumentRelationTargetInvalid",
)<{
  readonly field: string;
  readonly filePath: string;
  readonly targetCollection: string;
  readonly reference: EntryRef;
}> {}

/**
 * The ImageFileExpected error indicates that the asset path names a directory
 * or another object without image data.
 */
export class ImageFileExpected extends Data.TaggedError("ImageFileExpected")<{
  readonly filePath: string;
}> {}

/**
 * The ContentDocumentComponentInvalid error indicates that a content block is
 * not permitted by its model or cannot render its required linked content.
 */
export class ContentDocumentComponentInvalid extends Data.TaggedError(
  "ContentDocumentComponentInvalid",
)<{
  readonly component: string;
  readonly filePath: string;
  readonly model: string;
}> {}

/**
 * The ContentDocumentComponentPropsInvalid error indicates that a registered
 * content component did not satisfy its declared Effect schema.
 */
export class ContentDocumentComponentPropsInvalid extends Data.TaggedError(
  "ContentDocumentComponentPropsInvalid",
)<{
  readonly component: string;
  readonly filePath: string;
  readonly model: string;
}> {}

/**
 * The ContentDocumentComponentRelationInvalid error indicates that a
 * relation-backed content component did not match its ordered catalog links.
 */
export class ContentDocumentComponentRelationInvalid extends Data.TaggedError(
  "ContentDocumentComponentRelationInvalid",
)<{
  readonly component: string;
  readonly field: string;
  readonly filePath: string;
  readonly model: string;
}> {}

/**
 * The ContentModularComponentRelationInvalid error indicates that a modular
 * field mapped a component to an invalid relation declaration.
 */
export class ContentModularComponentRelationInvalid extends Data.TaggedError(
  "ContentModularComponentRelationInvalid",
)<{
  readonly component: string;
  readonly field: string;
  readonly model: string;
}> {}

/**
 * The ContentManagement service shares one catalog across the collections
 * in a build. Index all documents before you validate their links so that
 * an entry can refer to a later file. Start each build with a fresh Layer
 * because a failed validation can leave earlier entries in the catalog.
 *
 * @see refs/effect/LLMS.md (Context.Service and Layer.effect)
 */
export class ContentManagement extends Context.Service<ContentManagement>()(
  "@nomoss/cms/ContentManagement",
  {
    make: Effect.gen(function* () {
      const contentGraph = yield* ContentGraphStore;
      const fileSystem = yield* FileSystem.FileSystem;

      const modelSchemas = yield* Ref.make(
        new Map<string, Schema.Codec<unknown, unknown>>(),
      );
      const componentSchemas = yield* Ref.make(
        new Map<string, Schema.Codec<unknown, unknown>>(),
      );

      /**
       * The modelSchemaFor helper requires a model declared in this build.
       * A catalog snapshot contains the identity but omits the decoder.
       */
      const modelSchemaFor = Effect.fn("ContentManagement.modelSchemaFor")(
        function* (model: ContentModelRef) {
          const schemas = yield* Ref.get(modelSchemas);

          return yield* Effect.fromNullishOr(
            schemas.get(contentReferenceString(model)),
          ).pipe(
            Effect.mapError(
              () =>
                new ContentModelFieldContractUnavailable({
                  model: model.apiId,
                }),
            ),
          );
        },
      );

      /**
       * The recordEntryReference helper checks both the collection and the
       * indexed target. The error points to the document that needs a new link.
       */
      const recordEntryReference = Effect.fn(
        "ContentManagement.recordEntryReference",
      )(function* (
        entry: EntryRef,
        relation: ContentRelationDeclaration,
        reference: EntryRef,
        document: ContentDocument,
        order: number,
      ) {
        const invalidTarget = () =>
          new ContentDocumentRelationTargetInvalid({
            field: relation.apiId,
            filePath: document.filePath,
            targetCollection: relation.targetCollection.apiId,
            reference,
          });

        yield* contentGraph.node(reference).pipe(
          Effect.catchTag("ContentNodeNotFound", () =>
            Effect.fail(invalidTarget()),
          ),
          Effect.filterOrFail(
            () =>
              reference.collection.apiId === relation.targetCollection.apiId,
            invalidTarget,
          ),
        );

        yield* contentGraph.addContentEdge({
          _tag: "EntryReferenceEdge",
          entry,
          field: relation.apiId,
          order,
          reference,
        });
      });

      /**
       * The linkEntry helper accepts generated references after the caller
       * indexes both documents. A field on another model cannot supply a link
       * for this source, even when both fields have the same name.
       */
      const linkEntry = Effect.fn("ContentManagement.linkEntry")(function* (
        sourceReference: GeneratedEntryReference,
        field: ContentRelationFieldNode,
        targetReference: GeneratedEntryReference,
        order: number,
      ) {
        const entry =
          yield* Schema.decodeUnknownEffect(EntryRefSchema)(sourceReference);

        const source = yield* contentGraph.node(entry).pipe(
          Effect.filterOrFail(
            (node): node is ContentDocumentNode =>
              node._tag === "ContentDocumentNode",
            () =>
              new ContentEntryRelationFieldUnavailable({
                field: field.declaration.apiId,
                model: entry.collection.apiId,
              }),
          ),
          Effect.filterOrFail(
            (node) => node.model.apiId === field.declaration.model.apiId,
            (node) =>
              new ContentEntryRelationFieldUnavailable({
                field: field.declaration.apiId,
                model: node.model.apiId,
              }),
          ),
        );

        const target =
          yield* Schema.decodeUnknownEffect(EntryRefSchema)(targetReference);

        yield* recordEntryReference(
          entry,
          field.declaration,
          target,
          source.document,
          order,
        );
      });

      /**
       * The fileSize helper rejects directories because their size cannot
       * describe the number of bytes the browser will download.
       *
       * @see refs/effect/packages/effect/src/FileSystem.ts (stat and File.Info)
       */
      const fileSize = (filePath: string) =>
        fileSystem.stat(filePath).pipe(
          Effect.filterOrFail(
            (info) => info.type === "File",
            () => new ImageFileExpected({ filePath }),
          ),
          Effect.map((info) => info.size),
        );

      /**
       * The registerCollection helper records the model once the caller has
       * checked its existence and any generated references.
       */
      const registerCollection = Effect.fn(
        "ContentManagement.registerCollection",
      )(function* (declaration: ContentCollectionDeclaration) {
        const collection: ContentCollectionNode =
          ContentCollectionNodeSchema.make({
            _tag: "ContentCollectionNode",
            ref: ContentCollectionRefSchema.make({
              _tag: "ContentCollectionRef",
              apiId: declaration.apiId,
            }),
            declaration,
          });

        yield* contentGraph.addContentNode(collection);
        yield* contentGraph.addContentEdge({
          _tag: "CollectionModelEdge",
          collection: collection.ref,
          model: declaration.model,
        });

        return collection;
      });

      /**
       * The declareCollection method requires a registered model. The returned
       * collection scopes entry IDs to the files in its directory.
       */
      const declareCollection = Effect.fn(
        "ContentManagement.declareCollection",
      )(function* (declaration: ContentCollectionDeclaration) {
        yield* contentGraph.node(declaration.model);

        return yield* registerCollection(declaration);
      });

      /**
       * The relationFields method includes every relation on the collection's
       * model, even when no document has supplied a link for that field.
       */
      const relationFields = Effect.fn("ContentManagement.relationFields")(
        function* (collection: ContentCollectionNode) {
          const { nodes } = yield* contentGraph.catalog();

          const fields: ReadonlyArray<ContentRelationFieldNode> = Arr.filter(
            nodes,
            (node): node is ContentRelationFieldNode =>
              node._tag === "ContentRelationFieldNode" &&
              node.declaration.model.apiId ===
                collection.declaration.model.apiId,
          );

          return fields;
        },
      );

      return {
        /**
         * The imageMetadata method pairs the application's public URLs with
         * the sizes of both local variants. A missing file fails the operation
         * before the application can publish incomplete image metadata.
         *
         * @see refs/effect/packages/effect/src/FileSystem.ts (File.Info.size)
         */
        imageMetadata: Effect.fn("ContentManagement.imageMetadata")(function* (
          asset: ImageAssetDocument,
          urls: { readonly desktop: string; readonly mobile: string },
        ) {
          const sizes = yield* Effect.all({
            desktop: fileSize(asset.desktopFilePath),
            mobile: fileSize(asset.mobileFilePath),
          });

          const image: PublishedImage = yield* PublishedImageSchema.makeEffect({
            desktop: {
              src: urls.desktop,
              mimeType: asset.mimeType,
              byteSize: sizes.desktop,
            },
            mobile: {
              src: urls.mobile,
              mimeType: asset.mimeType,
              byteSize: sizes.mobile,
            },
          });

          return image;
        }),

        /**
         * The directory method accepts a relative path to an existing
         * directory in the application that owns the collection.
         */
        directory: Effect.fn("ContentManagement.directory")(function* (
          directory: string,
        ) {
          const contentDirectory = yield* Schema.decodeUnknownEffect(
            ContentDirectorySchema,
          )(directory).pipe(
            Effect.mapError(
              () => new ContentCollectionDirectoryMalformed({ directory }),
            ),
          );

          yield* fileSystem.stat(contentDirectory).pipe(
            Effect.mapError(
              () => new ContentCollectionDirectoryUnavailable({ directory }),
            ),
            Effect.filterOrFail(
              (info) => info.type === "Directory",
              () => new ContentCollectionDirectoryExpected({ directory }),
            ),
          );

          return contentDirectory;
        }),

        /**
         * The declareModel method requires a schema annotated with contentModel.
         * Collections that use the returned reference share its field checks.
         */
        declareModel: Effect.fn("ContentManagement.declareModel")(function* (
          schema: Schema.Codec<unknown, unknown>,
        ) {
          const annotation = yield* Effect.fromOption(
            readContentModelSchemaAnnotation(schema),
            () =>
              new ContentModelSchemaAnnotationMissing({
                schema: schema.ast._tag,
              }),
          );

          const model: ContentModelNode = ContentModelNodeSchema.make({
            _tag: "ContentModelNode",
            ref: ContentModelRefSchema.make({
              _tag: "ContentModelRef",
              apiId: annotation.apiId,
            }),
            declaration: ContentModelDeclarationSchema.make({
              apiId: annotation.apiId,
              apiPluralId: annotation.apiIdPlural,
              displayName: annotation.displayName,
              description: annotation.description ?? "",
            }),
          });

          yield* contentGraph.addContentNode(model);
          yield* Ref.update(modelSchemas, (schemas) =>
            new Map(schemas).set(contentReferenceString(model.ref), schema),
          );

          return model;
        }),

        /**
         * The declareComponent method registers a schema annotated with
         * contentComponent. A modular field can then permit the returned
         * reference and validate each use with the same schema.
         */
        declareComponent: Effect.fn("ContentManagement.declareComponent")(
          function* (schema: Schema.Codec<unknown, unknown>) {
            const annotation = yield* Effect.fromOption(
              readContentComponentSchemaAnnotation(schema),
              () =>
                new ContentComponentSchemaAnnotationMissing({
                  schema: schema.ast._tag,
                }),
            );

            const component: ContentComponentNode =
              ContentComponentNodeSchema.make({
                _tag: "ContentComponentNode",
                ref: ContentComponentRefSchema.make({
                  _tag: "ContentComponentRef",
                  apiId: annotation.apiId,
                }),
                displayName: annotation.displayName,
                description: annotation.description ?? "",
              });

            yield* contentGraph.addContentNode(component);
            yield* Ref.update(componentSchemas, (schemas) =>
              new Map(schemas).set(annotation.apiId, schema),
            );

            return component;
          },
        ),
        declareCollection,

        /**
         * The declareCollectionWithEntries method checks the collection of
         * every generated reference before registration. The returned link
         * methods rely on the caller to index the source and target documents.
         */
        declareCollectionWithEntries: Effect.fn(
          "ContentManagement.declareCollectionWithEntries",
        )(function* <
          Entries extends GeneratedCollectionReferences["ref"],
          Catalog extends GeneratedCollectionReferences["catalog"],
        >(
          declaration: ContentCollectionDeclaration,
          references: { readonly ref: Entries; readonly catalog?: Catalog },
        ) {
          yield* contentGraph.node(declaration.model);

          yield* Effect.forEach(
            Rec.values(references.ref),
            (entry) =>
              Schema.decodeUnknownEffect(EntryRefSchema)(entry).pipe(
                Effect.filterOrFail(
                  (reference) =>
                    reference.collection.apiId === declaration.apiId,
                  (reference) =>
                    new ContentCollectionEntryReferenceCollectionMismatch({
                      collection: declaration.apiId,
                      entry: reference,
                    }),
                ),
              ),
            { discard: true },
          );

          const collection = yield* registerCollection(declaration);
          const collectionWithEntries = {
            ...collection,
            entries: Rec.map(references.ref, (reference) => ({
              ref: reference,

              /**
               * The link method records one target at the supplied position.
               * A single target occupies position zero by default.
               */
              link: (
                field: ContentRelationFieldNode,
                target: GeneratedEntryReference,
                order = 0,
              ) => linkEntry(reference, field, target, order),

              /**
               * The links method preserves the order of the supplied targets.
               * Failure leaves earlier links in the catalog.
               */
              links: (
                field: ContentRelationFieldNode,
                targets: ReadonlyArray<GeneratedEntryReference>,
              ) =>
                Effect.forEach(
                  targets,
                  (target, order) => linkEntry(reference, field, target, order),
                  { discard: true },
                ),
            })),
            catalog: references.catalog,
          };

          return collectionWithEntries;
        }),

        /**
         * The indexDocument method makes a document available to other entries
         * before validation. Duplicate identifiers within a collection fail.
         */
        indexDocument: Effect.fn("ContentManagement.indexDocument")(function* (
          collection: ContentCollectionNode,
          document: ContentDocument,
        ) {
          const indexedDocument: ContentDocumentNode =
            ContentDocumentNodeSchema.make({
              _tag: "ContentDocumentNode",
              ref: EntryRefSchema.make({
                _tag: "EntryRef",
                collection: collection.ref,
                apiId: document.entryId,
              }),
              model: collection.declaration.model,
              document,
            });

          yield* contentGraph.addContentNode(indexedDocument);
          yield* contentGraph.addContentEdge({
            _tag: "DocumentModelEdge",
            document: indexedDocument.ref,
            model: collection.declaration.model,
          });

          return indexedDocument;
        }),

        /**
         * The validateDocument method returns the value the model decoded.
         * It checks links in the original fields so that a model transformation
         * cannot hide a reference to an entry outside the target collection.
         *
         * @see refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect)
         */
        validateDocument: Effect.fn("ContentManagement.validateDocument")(
          function* (
            collection: ContentCollectionNode,
            document: ContentDocument,
            content: Readonly<Record<string, unknown>>,
          ) {
            const model = collection.declaration.model;
            const modelSchema = yield* modelSchemaFor(model);

            const decoded = yield* Schema.decodeUnknownEffect(modelSchema)(
              content,
            ).pipe(
              Effect.mapError(
                (cause) =>
                  new ContentDocumentModelInvalid({
                    cause,
                    filePath: document.filePath,
                    model: collection.declaration.model.apiId,
                  }),
              ),
            );

            const fields = yield* relationFields(collection);
            const entry = EntryRefSchema.make({
              _tag: "EntryRef",
              collection: collection.ref,
              apiId: document.entryId,
            });

            // A model can omit an optional relation. Each supplied field must
            // still match the cardinality declared for that relation.
            yield* Effect.forEach(
              Arr.flatMap(fields, ({ declaration }) =>
                Rec.get(content, declaration.apiId).pipe(
                  Option.map((value) => ({ relation: declaration, value })),
                  Option.toArray,
                ),
              ),
              Effect.fn("validateRelation")(function* ({ relation, value }) {
                const references = yield* Match.value(
                  relation.cardinality,
                ).pipe(
                  Match.when("many", () =>
                    Schema.decodeUnknownEffect(Schema.Array(EntryRefSchema))(
                      value,
                    ),
                  ),
                  Match.when("one", () =>
                    Schema.decodeUnknownEffect(EntryRefSchema)(value),
                  ),
                  Match.exhaustive,
                  Effect.mapError(
                    () =>
                      new ContentDocumentRelationInvalid({
                        field: relation.apiId,
                        filePath: document.filePath,
                        model: model.apiId,
                      }),
                  ),
                );

                yield* Effect.forEach(
                  Arr.ensure(references),
                  (reference, order) =>
                    recordEntryReference(
                      entry,
                      relation,
                      reference,
                      document,
                      order,
                    ),
                  { discard: true },
                );
              }),
              { discard: true },
            );

            return decoded;
          },
        ),

        /**
         * The validateDocumentComponents method checks the blocks allowed by
         * the model and their properties. Validate links first because every
         * occurrence of a bound component needs a target in document order.
         */
        validateDocumentComponents: Effect.fn(
          "ContentManagement.validateDocumentComponents",
        )(function* (
          collection: ContentCollectionNode,
          document: ContentDocument,
          componentUsages: ReadonlyArray<ContentComponentUsage>,
        ) {
          const model = collection.declaration.model.apiId;
          const filePath = document.filePath;
          const { nodes } = yield* contentGraph.catalog();

          // A model may permit the same block in several modular fields.
          // Document validation accepts a block permitted by any of them.
          const fields = Arr.filter(
            nodes,
            (node): node is ContentModularComponentFieldNode =>
              node._tag === "ContentModularComponentFieldNode" &&
              node.declaration.model.apiId === model,
          );
          const allowed = Arr.flatMap(
            fields,
            ({ declaration }) => declaration.components,
          );

          const components = Arr.filter(
            nodes,
            (node): node is ContentComponentNode =>
              node._tag === "ContentComponentNode" &&
              Arr.some(allowed, (item) => item.apiId === node.ref.apiId),
          );
          const componentSchemasById = yield* Ref.get(componentSchemas);

          const entry = EntryRefSchema.make({
            _tag: "EntryRef",
            collection: collection.ref,
            apiId: document.entryId,
          });
          const relations = yield* contentGraph.entryRelations(entry);

          yield* Effect.forEach(
            componentUsages,
            ({ component }) =>
              Effect.filterOrFail(
                Effect.void,
                () =>
                  Arr.some(components, ({ ref }) => ref.apiId === component),
                () =>
                  new ContentDocumentComponentInvalid({
                    component,
                    filePath,
                    model,
                  }),
              ),
            { discard: true },
          );

          // The document parser preserves repeated names. A record would
          // overwrite earlier values before the component schema sees them.
          yield* Effect.forEach(
            componentUsages,
            Effect.fn("validateComponentProps")(function* ({
              component,
              attributes,
              children,
            }) {
              const invalid = () =>
                new ContentDocumentComponentPropsInvalid({
                  component,
                  filePath,
                  model,
                });

              const schema = yield* Effect.fromNullishOr(
                componentSchemasById.get(component),
              ).pipe(Effect.mapError(invalid));

              const names = Arr.map(attributes, ({ name }) => name);
              const declared = Arr.map(properties(schema), ({ name }) =>
                String(name),
              );

              const unique = Arr.dedupe(names).length === names.length;
              const known = Arr.every(names, (name) =>
                Arr.contains(declared, name),
              );
              const permitsChildren =
                !children || Arr.contains(declared, "children");

              yield* Effect.filterOrFail(
                Effect.void,
                () => unique && known && permitsChildren,
                invalid,
              );

              const props = Rec.fromEntries(
                Arr.map(
                  attributes,
                  ({ name, value }) => [name, value] as const,
                ),
              );
              const input = Match.value(children).pipe(
                Match.when(true, () => ({ ...props, children: true })),
                Match.orElse(() => props),
              );

              yield* Schema.decodeUnknownEffect(schema)(input).pipe(
                Effect.mapError(invalid),
              );
            }),
            { discard: true },
          );

          // Each occurrence of a component consumes one target in the order
          // the author supplied. An unused component places no restriction
          // on the number of links in its field.
          const bindings = Arr.flatMap(
            fields,
            ({ declaration }) => declaration.relations ?? [],
          );
          const usages = Arr.groupBy(
            componentUsages,
            ({ component }) => component,
          );

          /**
           * The count helper treats missing groups as empty. A document can
           * omit a block or the field that supplies its linked entries.
           *
           * @see refs/effect/packages/effect/src/Record.ts (get)
           */
          const count = (
            groups: Readonly<Record<string, readonly unknown[]>>,
            key: string,
          ) =>
            Rec.get(groups, key).pipe(
              Option.map((items) => items.length),
              Option.getOrElse(() => 0),
            );

          const invalidRelation = (component: string, field: string) =>
            new ContentDocumentComponentRelationInvalid({
              component,
              field,
              filePath,
              model,
            });

          yield* Effect.forEach(
            componentUsages,
            ({ component, order }) =>
              Arr.findFirst(
                bindings,
                (binding) => binding.component.apiId === component,
              ).pipe(
                Option.match({
                  onNone: () => Effect.void,
                  onSome: ({ field }) => {
                    const earlier = Arr.filter(
                      usages[component],
                      (usage) => usage.order < order,
                    );

                    return Effect.filterOrFail(
                      Effect.void,
                      () => earlier.length < count(relations, field.apiId),
                      () => invalidRelation(component, field.apiId),
                    );
                  },
                }),
              ),
            { discard: true },
          );

          // A field can also have links left over after the last occurrence.
          yield* Effect.forEach(
            bindings,
            ({ component, field }) => {
              const occurrences = count(usages, component.apiId);

              return Effect.filterOrFail(
                Effect.void,
                () =>
                  occurrences === 0 ||
                  occurrences === count(relations, field.apiId),
                () => invalidRelation(component.apiId, field.apiId),
              );
            },
            { discard: true },
          );
        }),

        /**
         * The entryRelations method returns the links recorded for an indexed
         * document. Fields without a link have no key in the result.
         */
        entryRelations: Effect.fn("ContentManagement.entryRelations")(
          function* (entry: EntryRef) {
            return yield* contentGraph.entryRelations(entry);
          },
        ),

        /**
         * The collectionPublishesAsset method tells a reader whether to
         * expect image metadata. An unknown collection fails the lookup.
         */
        collectionPublishesAsset: Effect.fn(
          "ContentManagement.collectionPublishesAsset",
        )(function* (collection: ContentCollectionRef) {
          const node = yield* contentGraph.node(collection);

          return Match.value(node).pipe(
            Match.tag("ContentCollectionNode", ({ declaration }) =>
              Option.isSome(Option.fromNullishOr(declaration.asset)),
            ),
            Match.orElse(() => false),
          );
        }),
        relationFields,

        /**
         * The declareSingleton method ties one named file to an existing
         * model. Its reference identifies the file without a collection.
         */
        declareSingleton: Effect.fn("ContentManagement.declareSingleton")(
          function* (declaration: ContentSingletonDeclaration) {
            yield* contentGraph.node(declaration.model);

            const singleton: ContentSingletonNode =
              ContentSingletonNodeSchema.make({
                _tag: "ContentSingletonNode",
                ref: ContentSingletonRefSchema.make({
                  _tag: "ContentSingletonRef",
                  apiId: declaration.apiId,
                }),
                declaration,
              });

            yield* contentGraph.addContentNode(singleton);
            yield* contentGraph.addContentEdge({
              _tag: "SingletonModelEdge",
              singleton: singleton.ref,
              model: declaration.model,
            });

            return singleton;
          },
        ),

        /**
         * The declareRelationField method requires an explicit field on the
         * source model and a registered target collection. The returned field
         * can then restrict which entries a document may link to.
         */
        declareRelationField: Effect.fn(
          "ContentManagement.declareRelationField",
        )(function* (declaration: ContentRelationDeclaration) {
          yield* contentGraph.node(declaration.model);
          yield* contentGraph.node(declaration.targetCollection);

          const modelSchema = yield* modelSchemaFor(declaration.model);

          yield* Effect.filterOrFail(
            Effect.void,
            () =>
              Arr.some(
                properties(modelSchema),
                (field) => field.name === declaration.apiId,
              ),
            () =>
              new ContentRelationFieldMissingFromModel({
                apiId: declaration.apiId,
                model: declaration.model.apiId,
              }),
          );

          const field: ContentRelationFieldNode =
            ContentRelationFieldNodeSchema.make({
              _tag: "ContentRelationFieldNode",
              ref: ContentRelationFieldRefSchema.make({
                _tag: "ContentRelationFieldRef",
                model: declaration.model,
                apiId: declaration.apiId,
              }),
              declaration,
            });

          yield* contentGraph.addContentNode(field);
          yield* contentGraph.addContentEdge({
            _tag: "RelationFieldModelEdge",
            field: field.ref,
            model: declaration.model,
          });
          yield* contentGraph.addContentEdge({
            _tag: "RelationFieldCollectionEdge",
            field: field.ref,
            collection: declaration.targetCollection,
          });

          return field;
        }),

        /**
         * The declareModularComponentField method permits registered blocks
         * on a model. A block that draws its content from linked entries needs
         * a relation on that model that can hold a target for each occurrence.
         */
        declareModularComponentField: Effect.fn(
          "ContentManagement.declareModularComponentField",
        )(function* (declaration: ContentModularComponentFieldDeclaration) {
          yield* contentGraph.node(declaration.model);

          yield* Effect.forEach(
            declaration.relations ?? [],
            Effect.fn("validateComponentRelation")(function* ({
              component,
              field,
            }) {
              const invalid = () =>
                new ContentModularComponentRelationInvalid({
                  component: component.apiId,
                  field: field.apiId,
                  model: declaration.model.apiId,
                });

              yield* Effect.filterOrFail(
                Effect.void,
                () =>
                  Arr.some(
                    declaration.components,
                    (allowed) => allowed.apiId === component.apiId,
                  ),
                invalid,
              );

              yield* contentGraph.node(field).pipe(
                Effect.filterOrFail(
                  (node): node is ContentRelationFieldNode =>
                    node._tag === "ContentRelationFieldNode",
                  invalid,
                ),
                Effect.filterOrFail(
                  ({ declaration: relation }) =>
                    relation.model.apiId === declaration.model.apiId &&
                    relation.cardinality === "many",
                  invalid,
                ),
              );
            }),
            { discard: true },
          );

          const field: ContentModularComponentFieldNode =
            ContentModularComponentFieldNodeSchema.make({
              _tag: "ContentModularComponentFieldNode",
              ref: ContentModularComponentFieldRefSchema.make({
                _tag: "ContentModularComponentFieldRef",
                model: declaration.model,
                apiId: declaration.apiId,
              }),
              declaration,
            });

          yield* contentGraph.addContentNode(field);
          yield* contentGraph.addContentEdge({
            _tag: "ModularComponentFieldModelEdge",
            field: field.ref,
            model: declaration.model,
          });
          yield* Effect.forEach(
            declaration.components,
            (component) =>
              contentGraph.node(component).pipe(
                Effect.andThen(() =>
                  contentGraph.addContentEdge({
                    _tag: "ModularComponentFieldComponentEdge",
                    field: field.ref,
                    component,
                  }),
                ),
              ),
            { discard: true },
          );

          return field;
        }),

        /**
         * The catalog method returns the declarations and links recorded so
         * far. A snapshot can include documents that still need validation.
         */
        catalog: Effect.fn("ContentManagement.catalog")(function* () {
          return yield* contentGraph.catalog();
        }),
      };
    }),
  },
) {
  /**
   * The layer value lets a host supply its own file system and graph store.
   *
   * @see refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static readonly layer = Layer.effect(
    ContentManagement,
    ContentManagement.make,
  );

  /**
   * The layerWithDependencies value gives a Node build its own graph and
   * access to the files relative to the working directory.
   *
   * @see refs/effect/packages/effect/src/Layer.ts (provide)
   */
  static readonly layerWithDependencies = this.layer.pipe(
    Layer.provide([ContentGraphStore.layer, NodeFileSystem.layer]),
  );
}
