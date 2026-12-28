import { Match, Schema } from "effect";

import { ContentEntryIdSchema } from "./entryId.js";

/**
 * The ContentModelRefSchema schema lets collections and singletons select the
 * same decoder by model ID.
 */
export const ContentModelRefSchema = Schema.TaggedStruct("ContentModelRef", {
  apiId: Schema.NonEmptyString,
});

export type ContentModelRef = Schema.Schema.Type<typeof ContentModelRefSchema>;

/**
 * The ContentComponentRefSchema schema identifies a reusable block across
 * models so a field can permit a block by name.
 */
export const ContentComponentRefSchema = Schema.TaggedStruct(
  "ContentComponentRef",
  { apiId: Schema.NonEmptyString },
);

export type ContentComponentRef = Schema.Schema.Type<
  typeof ContentComponentRefSchema
>;

/**
 * The ContentCollectionRefSchema schema identifies the collection that owns a
 * link target. Two collections may contain entries with the same ID.
 */
export const ContentCollectionRefSchema = Schema.TaggedStruct(
  "ContentCollectionRef",
  { apiId: Schema.NonEmptyString },
);

export type ContentCollectionRef = Schema.Schema.Type<
  typeof ContentCollectionRefSchema
>;

/**
 * The ContentSingletonRefSchema schema keeps a named document distinct from a
 * collection with the same name.
 */
export const ContentSingletonRefSchema = Schema.TaggedStruct(
  "ContentSingletonRef",
  { apiId: Schema.NonEmptyString },
);

export type ContentSingletonRef = Schema.Schema.Type<
  typeof ContentSingletonRefSchema
>;

/**
 * The ContentRelationFieldRefSchema schema scopes each link field to its
 * source model because another model can use the same name for a different
 * target collection.
 */
export const ContentRelationFieldRefSchema = Schema.TaggedStruct(
  "ContentRelationFieldRef",
  {
    model: ContentModelRefSchema,
    apiId: Schema.NonEmptyString,
  },
);

export type ContentRelationFieldRef = Schema.Schema.Type<
  typeof ContentRelationFieldRefSchema
>;

/**
 * The ContentModularComponentFieldRefSchema schema scopes the list of
 * permitted blocks to one field on one model.
 */
export const ContentModularComponentFieldRefSchema = Schema.TaggedStruct(
  "ContentModularComponentFieldRef",
  {
    model: ContentModelRefSchema,
    apiId: Schema.NonEmptyString,
  },
);

export type ContentModularComponentFieldRef = Schema.Schema.Type<
  typeof ContentModularComponentFieldRefSchema
>;

/**
 * The EntryRefSchema schema requires the collection as well as the entry ID
 * because a file stem can recur across directories.
 */
export const EntryRefSchema = Schema.TaggedStruct("EntryRef", {
  collection: ContentCollectionRefSchema,
  apiId: ContentEntryIdSchema,
});

export type EntryRef = Schema.Schema.Type<typeof EntryRefSchema>;

export type ContentReference =
  | ContentModelRef
  | ContentComponentRef
  | ContentCollectionRef
  | ContentSingletonRef
  | ContentRelationFieldRef
  | ContentModularComponentFieldRef
  | EntryRef;

/**
 * The contentReferenceString helper supplies the catalog key for a lookup. The
 * prefix distinguishes types of declaration, and the model or collection
 * qualifies names that can recur in other declarations.
 *
 * @see refs/effect/packages/effect/src/Match.ts (tag and exhaustive)
 */
export const contentReferenceString = (reference: ContentReference) =>
  Match.value(reference).pipe(
    Match.tag("ContentModelRef", ({ apiId }) => `model:${apiId}`),
    Match.tag("ContentComponentRef", ({ apiId }) => `component:${apiId}`),
    Match.tag("ContentCollectionRef", ({ apiId }) => `collection:${apiId}`),
    Match.tag("ContentSingletonRef", ({ apiId }) => `singleton:${apiId}`),
    Match.tag(
      "ContentRelationFieldRef",
      ({ apiId, model }) => `relation:${model.apiId}:${apiId}`,
    ),
    Match.tag(
      "ContentModularComponentFieldRef",
      ({ apiId, model }) => `modular-component:${model.apiId}:${apiId}`,
    ),
    Match.tag(
      "EntryRef",
      ({ apiId, collection }) => `entry:${collection.apiId}:${apiId}`,
    ),
    Match.exhaustive,
  );
