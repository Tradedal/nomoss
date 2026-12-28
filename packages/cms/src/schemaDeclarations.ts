import { Schema } from "effect";

/**
 * The ContentModelSchemaAnnotationSchema schema requires an identity for the
 * model before collections can select its decoder. Both identifiers must be
 * present even when a model serves a single file.
 */
export const ContentModelSchemaAnnotationSchema = Schema.Struct({
  apiId: Schema.NonEmptyString,
  apiIdPlural: Schema.NonEmptyString,
  displayName: Schema.NonEmptyString,
  description: Schema.optionalKey(Schema.UndefinedOr(Schema.String)),
});

export type ContentModelSchemaAnnotation = Schema.Schema.Type<
  typeof ContentModelSchemaAnnotationSchema
>;

/**
 * The ContentComponentSchemaAnnotationSchema schema requires a name for the
 * block that authors can use in a document. Components share the same identity
 * and display requirements as models.
 */
export const ContentComponentSchemaAnnotationSchema =
  ContentModelSchemaAnnotationSchema;

export type ContentComponentSchemaAnnotation = Schema.Schema.Type<
  typeof ContentComponentSchemaAnnotationSchema
>;
