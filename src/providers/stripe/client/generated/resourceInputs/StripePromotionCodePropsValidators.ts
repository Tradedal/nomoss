// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";

export type StripePromotionCodePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripePromotionCodePropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripePromotionCodePropsSchemaInputResourceInputProperties_1 = {
  readonly currency_options?: {
    readonly [x: string]: { readonly minimum_amount?: number } & {
      readonly [x: string]: Schema.Json;
    };
  };
  readonly first_time_transaction?: boolean;
  readonly minimum_amount?: number;
  readonly minimum_amount_currency?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePromotionCodePropsSchemaInputResourceInputAlternatives =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "coupon";
  }>;

export const StripePromotionCodePropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripePromotionCodePropsSchemaInputResourceInputProperties =
  Schema.Record(Schema.String, Schema.String).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripePromotionCodePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      currency_options: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.StructWithRest(
            Schema.Struct({ minimum_amount: Schema.optionalKey(Schema.Int) }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "currency_option" }),
        ),
      ),
      first_time_transaction: Schema.optionalKey(Schema.Boolean),
      minimum_amount: Schema.optionalKey(Schema.Int),
      minimum_amount_currency: Schema.optionalKey(
        Schema.String.annotate({ format: "currency" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "restrictions_params",
    description: "Settings that restrict the redemption of the promotion code.",
  });
export const StripePromotionCodePropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("coupon"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CouponId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
