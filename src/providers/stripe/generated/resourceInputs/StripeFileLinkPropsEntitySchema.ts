// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeFileLinkResourceSchema } from "./StripeFileLinkPropsSchema.js";
import {
  StripeFileLinkPropsSchemaInputResourceInputAlternatives,
  StripeFileLinkPropsSchemaInputResourceInputItems,
} from "./StripeFileLinkPropsValidators.js";

export type StripeFileLinkPropsEntity = {
  readonly expand?: StripeFileLinkPropsSchemaInputResourceInputItems;
  readonly expires_at?: number;
  readonly file: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
  readonly metadata?: StripeFileLinkPropsSchemaInputResourceInputAlternatives;
};

export const StripeFileLinkPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    expand: Schema.optionalKey(
      StripeFileLinkPropsSchemaInputResourceInputItems,
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The link isn't usable after this future timestamp.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    file: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("stripe"),
            service: Schema.Literal("billing"),
            resource: Schema.Literal("file"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FileId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
    ]),
    metadata: Schema.optionalKey(
      StripeFileLinkPropsSchemaInputResourceInputAlternatives,
    ),
  }),
  StripeFileLinkResourceSchema,
);
