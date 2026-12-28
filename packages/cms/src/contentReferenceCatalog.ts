import { Schema } from "effect";

import { type EntryRef, EntryRefSchema } from "./contentReference.js";

export interface ContentReferenceCatalogTreeRecord {
  readonly [segment: string]: ContentReferenceCatalogTree;
}

export type ContentReferenceCatalogTree =
  | EntryRef
  | ContentReferenceCatalogTreeRecord;

interface ContentReferenceCatalogTreeRecordEncoded {
  readonly [segment: string]: ContentReferenceCatalogTreeEncoded;
}

type ContentReferenceCatalogTreeEncoded =
  | typeof EntryRefSchema.Encoded
  | ContentReferenceCatalogTreeRecordEncoded;

/**
 * The ContentReferenceCatalogTreeSchema schema lets authors follow a hierarchy
 * of asset names to an entry. Each path can end at a different depth.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (suspend)
 */
export const ContentReferenceCatalogTreeSchema = Schema.suspend(
  (): Schema.Codec<
    ContentReferenceCatalogTree,
    ContentReferenceCatalogTreeEncoded
  > =>
    Schema.Union([
      EntryRefSchema,
      Schema.Record(Schema.String, ContentReferenceCatalogTreeSchema),
    ]),
);

/**
 * The ContentReferenceEntriesSchema schema requires a direct lookup for each
 * collection. A collection can also expose the same entries under nested asset
 * names.
 */
export const ContentReferenceEntriesSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    ref: Schema.Record(Schema.String, EntryRefSchema),
    catalog: Schema.optionalKey(
      Schema.UndefinedOr(ContentReferenceCatalogTreeSchema),
    ),
  }),
);

export type ContentReferenceEntries = Schema.Schema.Type<
  typeof ContentReferenceEntriesSchema
>;

/**
 * The ContentReferenceCatalogVersion constant identifies the format that
 * generated references must use for this release.
 */
export const ContentReferenceCatalogVersion = 1;

export const ContentReferenceCatalogVersionSchema = Schema.Literal(
  ContentReferenceCatalogVersion,
);

/**
 * The ContentReferenceCatalogSchema schema rejects a catalog in an
 * incompatible format. The CMS checks whether the entries exist when it
 * resolves their links.
 */
export const ContentReferenceCatalogSchema = Schema.Struct({
  version: ContentReferenceCatalogVersionSchema,
  entries: ContentReferenceEntriesSchema,
});

export type ContentReferenceCatalog = Schema.Schema.Type<
  typeof ContentReferenceCatalogSchema
>;
