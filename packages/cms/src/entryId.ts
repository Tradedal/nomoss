import { Brand, Schema } from "effect";

export type ContentEntryId = string & Brand.Brand<"ContentEntryId">;

/**
 * The ContentEntryId constructor marks a known file stem for use in a
 * collection. Use ContentEntryIdSchema to check untrusted input first.
 *
 * @see refs/effect/packages/effect/src/Brand.ts (nominal)
 */
export const ContentEntryId = Brand.nominal<ContentEntryId>();

/**
 * The ContentEntryIdSchema schema rejects empty names before the catalog uses
 * a file stem to resolve a link within its collection.
 */
export const ContentEntryIdSchema = Schema.NonEmptyString.pipe(
  Schema.fromBrand("ContentEntryId", ContentEntryId),
);
