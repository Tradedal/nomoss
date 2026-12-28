import { Option, Schema, SchemaAST } from "effect";

import {
  type ContentComponentSchemaAnnotation,
  ContentComponentSchemaAnnotationSchema,
  type ContentModelSchemaAnnotation,
  ContentModelSchemaAnnotationSchema,
} from "./schemaDeclarations.js";

export const ContentModelSchemaAnnotationId =
  "@nomoss/cms/contentModelSchemaAnnotation";

export const ContentComponentSchemaAnnotationId =
  "@nomoss/cms/contentComponentSchemaAnnotation";

export type ContentModelDefinition<
  ModelSchema extends Schema.Codec<unknown, unknown>,
> = ContentModelSchemaAnnotation & { readonly schema: ModelSchema };

/**
 * The contentModel helper associates a collection model with its document
 * decoder. Pass the annotated schema to declareModel in each new build.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (annotate)
 */
export const contentModel = <
  ModelSchema extends Schema.Codec<unknown, unknown>,
>({
  schema,
  ...annotation
}: ContentModelDefinition<ModelSchema>) =>
  schema.annotate({ [ContentModelSchemaAnnotationId]: annotation });

export type ContentComponentDefinition<
  ComponentSchema extends Schema.Codec<unknown, unknown>,
> = ContentComponentSchemaAnnotation & { readonly schema: ComponentSchema };

/**
 * The contentComponent helper attaches the name authors use for a block to the
 * schema that checks its properties. Pass the result to declareComponent
 * before you permit the block on a model.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (annotate)
 */
export const contentComponent = <
  ComponentSchema extends Schema.Codec<unknown, unknown>,
>({
  schema,
  ...annotation
}: ContentComponentDefinition<ComponentSchema>) =>
  schema.annotate({ [ContentComponentSchemaAnnotationId]: annotation });

/**
 * The readContentModelSchemaAnnotation helper returns None when the schema has
 * no model annotation or the annotation fails validation.
 *
 * @see refs/effect/packages/effect/src/SchemaAST.ts (resolveAt)
 */
export const readContentModelSchemaAnnotation = (schema: Schema.Top) =>
  Option.fromNullishOr(
    SchemaAST.resolveAt<ContentModelSchemaAnnotation>(
      ContentModelSchemaAnnotationId,
    )(schema.ast),
  ).pipe(Option.filter(Schema.is(ContentModelSchemaAnnotationSchema)));

/**
 * The readContentComponentSchemaAnnotation helper returns None when the schema
 * has no component annotation or the annotation fails validation.
 *
 * @see refs/effect/packages/effect/src/SchemaAST.ts (resolveAt)
 */
export const readContentComponentSchemaAnnotation = (schema: Schema.Top) =>
  Option.fromNullishOr(
    SchemaAST.resolveAt<ContentComponentSchemaAnnotation>(
      ContentComponentSchemaAnnotationId,
    )(schema.ast),
  ).pipe(Option.filter(Schema.is(ContentComponentSchemaAnnotationSchema)));
