import { Schema } from "effect";

import { ContentDirectorySchema } from "./contentDirectory.js";
import {
  ContentCollectionRefSchema,
  ContentComponentRefSchema,
  ContentModelRefSchema,
  ContentModularComponentFieldRefSchema,
  ContentRelationFieldRefSchema,
  ContentSingletonRefSchema,
  EntryRefSchema,
} from "./contentReference.js";
import { ContentEntryIdSchema } from "./entryId.js";

/**
 * The ImageAssetCollectionSchema schema limits managed images to two WebP
 * files. A collection with this declaration signals that readers can expect
 * metadata for both variants.
 */
export const ImageAssetCollectionSchema = Schema.TaggedStruct(
  "ImageAssetCollection",
  {
    desktopFileName: Schema.NonEmptyString,
    mobileFileName: Schema.NonEmptyString,
    mimeType: Schema.Literal("image/webp"),
  },
);

export type ImageAssetCollection = Schema.Schema.Type<
  typeof ImageAssetCollectionSchema
>;

/**
 * The ImageAssetVariantSchema schema requires a public URL and a nonnegative
 * byte count for each file. The encoded count travels as a decimal string.
 */
export const ImageAssetVariantSchema = Schema.Struct({
  src: Schema.NonEmptyString,
  mimeType: Schema.Literal("image/webp"),
  byteSize: Schema.BigIntFromString.check(
    Schema.isGreaterThanOrEqualToBigInt(0n),
  ),
});

export type ImageAssetVariant = Schema.Schema.Type<
  typeof ImageAssetVariantSchema
>;

/**
 * The PublishedImageSchema schema requires both variants before a reader can
 * choose an image for the available display size.
 */
export const PublishedImageSchema = Schema.Struct({
  desktop: ImageAssetVariantSchema,
  mobile: ImageAssetVariantSchema,
});

export type PublishedImage = Schema.Schema.Type<typeof PublishedImageSchema>;

/**
 * The AuthoredFieldsSchema schema preserves the original field values until
 * the selected model can check them.
 */
export const AuthoredFieldsSchema = Schema.Record(
  Schema.String,
  Schema.Unknown,
);

export type AuthoredFields = Schema.Schema.Type<typeof AuthoredFieldsSchema>;

/**
 * The ContentComponentAttributeValueSchema schema keeps expression source
 * distinct from literal text. The CMS checks the supplied representation
 * without executing an expression.
 */
export const ContentComponentAttributeValueSchema = Schema.Union([
  Schema.String,
  Schema.Boolean,
  Schema.TaggedStruct("Expression", {
    source: Schema.String,
  }),
]);

/**
 * The ContentComponentAttributeSchema schema requires a name so the validator
 * can detect duplicate properties before it constructs the input record.
 */
export const ContentComponentAttributeSchema = Schema.Struct({
  name: Schema.NonEmptyString,
  value: ContentComponentAttributeValueSchema,
});

/**
 * The ContentComponentUsageSchema schema records the order of a block in its
 * document. For a block with a relation, that order determines which linked
 * entry belongs to the block.
 */
export const ContentComponentUsageSchema = Schema.Struct({
  component: Schema.NonEmptyString,
  attributes: Schema.Array(ContentComponentAttributeSchema),
  children: Schema.Boolean,
  order: Schema.Finite.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
});

export type ContentComponentUsage = Schema.Schema.Type<
  typeof ContentComponentUsageSchema
>;

/**
 * The EntryPublicationSchema schema pairs the source identity with its ordered
 * targets. Readers can resolve those links without parsing the document again.
 */
export const EntryPublicationSchema = Schema.Struct({
  ref: EntryRefSchema,
  relations: Schema.Record(Schema.String, Schema.Array(EntryRefSchema)),
});

export type EntryPublication = Schema.Schema.Type<
  typeof EntryPublicationSchema
>;

/**
 * The ContentModelDeclarationSchema schema retains the names a reader can
 * display after the build has discarded the model decoder.
 */
export const ContentModelDeclarationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  apiPluralId: Schema.NonEmptyString,
  displayName: Schema.NonEmptyString,
  description: Schema.String,
});

/**
 * The ContentModelNodeSchema schema gives collections and singletons a shared
 * reference to the model that checks their fields.
 */
export const ContentModelNodeSchema = Schema.TaggedStruct("ContentModelNode", {
  ref: ContentModelRefSchema,
  declaration: ContentModelDeclarationSchema,
});

export type ContentModelNode = Schema.Schema.Type<
  typeof ContentModelNodeSchema
>;

/**
 * The ContentComponentNodeSchema schema identifies a registered block
 * independently of the fields that permit authors to use it.
 */
export const ContentComponentNodeSchema = Schema.TaggedStruct(
  "ContentComponentNode",
  {
    ref: ContentComponentRefSchema,
    displayName: Schema.NonEmptyString,
    description: Schema.String,
  },
);

export type ContentComponentNode = Schema.Schema.Type<
  typeof ContentComponentNodeSchema
>;

/**
 * The ContentCollectionDeclarationSchema schema selects one model for the
 * files in a directory. An image declaration also tells readers to expect
 * public asset metadata.
 */
export const ContentCollectionDeclarationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  directory: ContentDirectorySchema,
  model: ContentModelRefSchema,
  asset: Schema.optionalKey(Schema.UndefinedOr(ImageAssetCollectionSchema)),
});

export type ContentCollectionDeclaration = Schema.Schema.Type<
  typeof ContentCollectionDeclarationSchema
>;

/**
 * The ContentCollectionNodeSchema schema keeps the model available when the
 * indexer assigns a collection to a document.
 */
export const ContentCollectionNodeSchema = Schema.TaggedStruct(
  "ContentCollectionNode",
  {
    ref: ContentCollectionRefSchema,
    declaration: ContentCollectionDeclarationSchema,
  },
);

export type ContentCollectionNode = Schema.Schema.Type<
  typeof ContentCollectionNodeSchema
>;

export type ContentCollectionNodeWithEntries<Entries> =
  ContentCollectionNode & {
    readonly entries: Entries;
  };

/**
 * The ImageAssetDocumentSchema schema identifies the local files whose sizes
 * the CMS must read before it can describe the published images.
 */
export const ImageAssetDocumentSchema = Schema.Struct({
  desktopFilePath: Schema.NonEmptyString,
  mobileFilePath: Schema.NonEmptyString,
  mimeType: Schema.Literal("image/webp"),
});

export type ImageAssetDocument = Schema.Schema.Type<
  typeof ImageAssetDocumentSchema
>;

/**
 * The ContentSingletonDeclarationSchema schema selects a model for a single
 * file that the application names directly.
 */
export const ContentSingletonDeclarationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  filePath: Schema.NonEmptyString,
  model: ContentModelRefSchema,
});

export type ContentSingletonDeclaration = Schema.Schema.Type<
  typeof ContentSingletonDeclarationSchema
>;

/**
 * The ContentSingletonNodeSchema schema lets the catalog connect a named file
 * to its model without assigning a collection ID.
 */
export const ContentSingletonNodeSchema = Schema.TaggedStruct(
  "ContentSingletonNode",
  {
    ref: ContentSingletonRefSchema,
    declaration: ContentSingletonDeclarationSchema,
  },
);

export type ContentSingletonNode = Schema.Schema.Type<
  typeof ContentSingletonNodeSchema
>;

/**
 * The ContentRelationCardinalitySchema schema determines whether a field must
 * decode as a single reference or an ordered list. The model decides whether
 * the field may be absent.
 */
export const ContentRelationCardinalitySchema = Schema.Literals([
  "one",
  "many",
]);

/**
 * The ContentRelationDeclarationSchema schema restricts the targets of a model
 * field to entries in one collection.
 */
export const ContentRelationDeclarationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  model: ContentModelRefSchema,
  targetCollection: ContentCollectionRefSchema,
  cardinality: ContentRelationCardinalitySchema,
});

export type ContentRelationDeclaration = Schema.Schema.Type<
  typeof ContentRelationDeclarationSchema
>;

/**
 * The ContentModularComponentRelationSchema schema selects the field that
 * supplies an ordered target for each use of a block.
 */
export const ContentModularComponentRelationSchema = Schema.Struct({
  component: ContentComponentRefSchema,
  field: ContentRelationFieldRefSchema,
});

export type ContentModularComponentRelation = Schema.Schema.Type<
  typeof ContentModularComponentRelationSchema
>;

/**
 * The ContentModularComponentFieldDeclarationSchema schema sets the blocks a
 * model permits. A block needs a relation only when it takes its content from
 * linked entries.
 */
export const ContentModularComponentFieldDeclarationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  model: ContentModelRefSchema,
  components: Schema.Array(ContentComponentRefSchema),
  relations: Schema.optionalKey(
    Schema.UndefinedOr(Schema.Array(ContentModularComponentRelationSchema)),
  ),
});

export type ContentModularComponentFieldDeclaration = Schema.Schema.Type<
  typeof ContentModularComponentFieldDeclarationSchema
>;

/**
 * The ContentRelationFieldNodeSchema schema retains the target and cardinality
 * that document validation uses for links on the source model.
 */
export const ContentRelationFieldNodeSchema = Schema.TaggedStruct(
  "ContentRelationFieldNode",
  {
    ref: ContentRelationFieldRefSchema,
    declaration: ContentRelationDeclarationSchema,
  },
);

export type ContentRelationFieldNode = Schema.Schema.Type<
  typeof ContentRelationFieldNodeSchema
>;

/**
 * The ContentModularComponentFieldNodeSchema schema lets validation find the
 * permitted blocks for one model even if another model uses the same field
 * name.
 */
export const ContentModularComponentFieldNodeSchema = Schema.TaggedStruct(
  "ContentModularComponentFieldNode",
  {
    ref: ContentModularComponentFieldRefSchema,
    declaration: ContentModularComponentFieldDeclarationSchema,
  },
);

export type ContentModularComponentFieldNode = Schema.Schema.Type<
  typeof ContentModularComponentFieldNodeSchema
>;

/**
 * The ContentDocumentSchema schema preserves the original file path for
 * diagnostics and the source text for the application that renders the entry.
 */
export const ContentDocumentSchema = Schema.Struct({
  filePath: Schema.NonEmptyString,
  fileName: Schema.NonEmptyString,
  entryId: ContentEntryIdSchema,
  source: Schema.String,
  imageAsset: Schema.optionalKey(Schema.UndefinedOr(ImageAssetDocumentSchema)),
});

export type ContentDocument = Schema.Schema.Type<typeof ContentDocumentSchema>;

/**
 * The ContentDocumentNodeSchema schema lets other documents refer to an
 * indexed file before validation has decoded its fields.
 */
export const ContentDocumentNodeSchema = Schema.TaggedStruct(
  "ContentDocumentNode",
  {
    ref: EntryRefSchema,
    model: ContentModelRefSchema,
    document: ContentDocumentSchema,
  },
);

export type ContentDocumentNode = Schema.Schema.Type<
  typeof ContentDocumentNodeSchema
>;

/**
 * The ContentEntryNodeSchema schema allows each model to supply its own
 * decoded value. A reader must consult the model to interpret that value.
 */
export const ContentEntryNodeSchema = Schema.TaggedStruct("ContentEntryNode", {
  ref: EntryRefSchema,
  model: ContentModelRefSchema,
  value: Schema.Unknown,
});

export type ContentEntryNode = Schema.Schema.Type<
  typeof ContentEntryNodeSchema
>;

/**
 * The ContentGraphNodeSchema schema distinguishes source documents from
 * decoded entries when a reader inspects the catalog.
 */
export const ContentGraphNodeSchema = Schema.Union([
  ContentModelNodeSchema,
  ContentComponentNodeSchema,
  ContentCollectionNodeSchema,
  ContentSingletonNodeSchema,
  ContentRelationFieldNodeSchema,
  ContentModularComponentFieldNodeSchema,
  ContentDocumentNodeSchema,
  ContentEntryNodeSchema,
]);

export type ContentGraphNode = Schema.Schema.Type<
  typeof ContentGraphNodeSchema
>;

/**
 * The CollectionModelEdgeSchema schema identifies which model applies to all
 * entries in the collection.
 */
export const CollectionModelEdgeSchema = Schema.TaggedStruct(
  "CollectionModelEdge",
  {
    collection: ContentCollectionRefSchema,
    model: ContentModelRefSchema,
  },
);

/**
 * The SingletonModelEdgeSchema schema lets a reader locate the model for a
 * named file without a collection lookup.
 */
export const SingletonModelEdgeSchema = Schema.TaggedStruct(
  "SingletonModelEdge",
  {
    singleton: ContentSingletonRefSchema,
    model: ContentModelRefSchema,
  },
);

/**
 * The RelationFieldModelEdgeSchema schema identifies the source of a link when
 * multiple models declare fields with the same name.
 */
export const RelationFieldModelEdgeSchema = Schema.TaggedStruct(
  "RelationFieldModelEdge",
  {
    field: ContentRelationFieldRefSchema,
    model: ContentModelRefSchema,
  },
);

/**
 * The RelationFieldCollectionEdgeSchema schema identifies where validation
 * must find the target of an authored link.
 */
export const RelationFieldCollectionEdgeSchema = Schema.TaggedStruct(
  "RelationFieldCollectionEdge",
  {
    field: ContentRelationFieldRefSchema,
    collection: ContentCollectionRefSchema,
  },
);

/**
 * The ModularComponentFieldModelEdgeSchema schema associates a block
 * restriction with the model that imposes it.
 */
export const ModularComponentFieldModelEdgeSchema = Schema.TaggedStruct(
  "ModularComponentFieldModelEdge",
  {
    field: ContentModularComponentFieldRefSchema,
    model: ContentModelRefSchema,
  },
);

/**
 * The ModularComponentFieldComponentEdgeSchema schema records one permission
 * per block. Several fields may permit the same component.
 */
export const ModularComponentFieldComponentEdgeSchema = Schema.TaggedStruct(
  "ModularComponentFieldComponentEdge",
  {
    field: ContentModularComponentFieldRefSchema,
    component: ContentComponentRefSchema,
  },
);

/**
 * The EntryModelEdgeSchema schema lets a reader identify the model needed to
 * interpret a decoded value.
 */
export const EntryModelEdgeSchema = Schema.TaggedStruct("EntryModelEdge", {
  entry: EntryRefSchema,
  model: ContentModelRefSchema,
});

/**
 * The DocumentModelEdgeSchema schema records which model a source file must
 * satisfy before its value is available.
 */
export const DocumentModelEdgeSchema = Schema.TaggedStruct(
  "DocumentModelEdge",
  {
    document: EntryRefSchema,
    model: ContentModelRefSchema,
  },
);

/**
 * The EntryComponentEdgeSchema schema lets a catalog identify a block used by
 * an entry independently of the fields that allow it.
 */
export const EntryComponentEdgeSchema = Schema.TaggedStruct(
  "EntryComponentEdge",
  {
    entry: EntryRefSchema,
    component: ContentComponentRefSchema,
  },
);

/**
 * The EntryReferenceEdgeSchema schema retains the field and position of a link
 * because an author may refer to the same target more than once.
 */
export const EntryReferenceEdgeSchema = Schema.TaggedStruct(
  "EntryReferenceEdge",
  {
    entry: EntryRefSchema,
    field: Schema.NonEmptyString,
    order: Schema.Finite.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
    reference: EntryRefSchema,
  },
);

/**
 * The ContentGraphEdgeSchema schema keeps permissions separate from actual
 * document links when readers traverse the catalog.
 */
export const ContentGraphEdgeSchema = Schema.Union([
  CollectionModelEdgeSchema,
  SingletonModelEdgeSchema,
  RelationFieldModelEdgeSchema,
  RelationFieldCollectionEdgeSchema,
  ModularComponentFieldModelEdgeSchema,
  ModularComponentFieldComponentEdgeSchema,
  DocumentModelEdgeSchema,
  EntryModelEdgeSchema,
  EntryComponentEdgeSchema,
  EntryReferenceEdgeSchema,
]);

export type ContentGraphEdge = Schema.Schema.Type<
  typeof ContentGraphEdgeSchema
>;

/**
 * The CompiledContentCatalogSchema schema captures the current declarations
 * and links without the live decoders. The caller decides when validation is
 * complete.
 */
export const CompiledContentCatalogSchema = Schema.Struct({
  nodes: Schema.Array(ContentGraphNodeSchema),
  edges: Schema.Array(ContentGraphEdgeSchema),
});

export type CompiledContentCatalog = Schema.Schema.Type<
  typeof CompiledContentCatalogSchema
>;
