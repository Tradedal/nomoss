// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripePromotionCodeResourceSchema } from "./StripePromotionCodePropsSchema.js";
import {
  StripePromotionCodePropsSchemaInputResourceInputAlternatives,
  StripePromotionCodePropsSchemaInputResourceInputItems,
  StripePromotionCodePropsSchemaInputResourceInputProperties,
  StripePromotionCodePropsSchemaInputResourceInputProperties_1,
} from "./StripePromotionCodePropsValidators.js";

export type StripePromotionCodePropsEntity = {
  readonly active?: boolean;
  readonly code?: string;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly expand?: StripePromotionCodePropsSchemaInputResourceInputItems;
  readonly expires_at?: number;
  readonly max_redemptions?: number;
  readonly metadata?: StripePromotionCodePropsSchemaInputResourceInputProperties;
  readonly promotion: {
    readonly coupon?: StripePromotionCodePropsSchemaInputResourceInputAlternatives;
    readonly type: "coupon";
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripePromotionCodePropsSchemaInputResourceInputAlternatives;
  };
  readonly restrictions?: StripePromotionCodePropsSchemaInputResourceInputProperties_1;
};

export const StripePromotionCodePropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Whether the promotion code is currently active.",
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer-facing code. Regardless of case, this code must be unique across all active promotion codes for a specific customer. Valid characters are lower case letters (a-z), upper case letters (A-Z), digits (0-9), dashes (-), and underscores (_).\n\nIf left blank, we will generate one automatically.",
      }).check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    customer: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("customer"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["CustomerId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account representing the customer who can use this promotion code. If not set, all customers can use the promotion code.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    expand: Schema.optionalKey(
      StripePromotionCodePropsSchemaInputResourceInputItems,
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The timestamp at which this promotion code will expire. If the coupon has specified a `redeem_by`, then this value cannot be after the coupon's `redeem_by`.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    max_redemptions: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer specifying the number of times the promotion code can be redeemed. If the coupon has specified a `max_redemptions`, then this value cannot be greater than the coupon's `max_redemptions`.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    metadata: Schema.optionalKey(
      StripePromotionCodePropsSchemaInputResourceInputProperties,
    ),
    promotion: Schema.StructWithRest(
      Schema.Struct({
        coupon: Schema.optionalKey(
          StripePromotionCodePropsSchemaInputResourceInputAlternatives,
        ),
        type: Schema.Literal("coupon"),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Union([
            ResourceInputJsonSchema,
            StripePromotionCodePropsSchemaInputResourceInputAlternatives,
          ]),
        ),
      ],
    ).annotate({
      title: "promotion",
      description: "The promotion referenced by this promotion code.",
    }),
    restrictions: Schema.optionalKey(
      StripePromotionCodePropsSchemaInputResourceInputProperties_1,
    ),
  }),
  StripePromotionCodeResourceSchema,
);
