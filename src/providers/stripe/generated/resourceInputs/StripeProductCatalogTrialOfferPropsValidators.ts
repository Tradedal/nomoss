// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties =
  {
    readonly relative?: { readonly iterations: number } & {
      readonly [x: string]: Schema.Json;
    };
    readonly type: "relative";
  } & { readonly [x: string]: Schema.Json };
export type StripeProductCatalogTrialOfferPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "price";
  }>;
export type StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1 =
  {
    readonly price: StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives;
  };

export const StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      relative: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            iterations: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "trial_offer_duration_relative_param" }),
      ),
      type: Schema.Literal("relative"),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "trial_offer_duration_param",
    description: "Duration of one service period of the trial.",
  });
export const StripeProductCatalogTrialOfferPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("price"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PriceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeProductCatalogTrialOfferPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      price:
        StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeProductCatalogTrialOfferPropsSchemaInputResourceInputAlternatives,
        ]),
      ),
    ],
  ).annotate({ title: "trial_offer_end_behavior_transition_param" });
