// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceInputJson,
  ResourceInputJsonSchema,
} from "nomoss/core/resource/model";
import { StripeSubscriptionItemResourceSchema } from "./StripeSubscriptionItemPropsSchema.js";
import {
  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives,
  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_1,
  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_2,
  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_3,
  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4,
  StripeSubscriptionItemPropsSchemaInputResourceInputItems,
  StripeSubscriptionItemPropsSchemaInputResourceInputProperties,
  StripeSubscriptionItemPropsSchemaInputResourceInputProperties_1,
  StripeSubscriptionItemPropsSchemaInputResourceInputProperties_2,
} from "./StripeSubscriptionItemPropsValidators.js";

export type StripeSubscriptionItemPropsEntity = {
  readonly billing_thresholds?: StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives;
  readonly current_trial?: StripeSubscriptionItemPropsSchemaInputResourceInputProperties;
  readonly discounts?:
    | globalThis.ReadonlyArray<
        {
          readonly coupon?: string;
          readonly discount?: string;
          readonly promotion_code?: StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4;
        } & {
          readonly [x: string]:
            | ResourceInputJson
            | StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4;
        }
      >
    | "";
  readonly expand?: StripeSubscriptionItemPropsSchemaInputResourceInputItems;
  readonly metadata?: StripeSubscriptionItemPropsSchemaInputResourceInputProperties_1;
  readonly payment_behavior?: StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_1;
  readonly price?: string;
  readonly price_data?: StripeSubscriptionItemPropsSchemaInputResourceInputProperties_2;
  readonly proration_behavior?: StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_2;
  readonly proration_date?: number;
  readonly quantity?: number;
  readonly subscription: string;
  readonly tax_rates?: StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_3;
};

export const StripeSubscriptionItemPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    billing_thresholds: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives,
    ),
    current_trial: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputProperties,
    ),
    discounts: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              coupon: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              discount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              promotion_code: Schema.optionalKey(
                StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4,
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Union([
                  ResourceInputJsonSchema,
                  StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_4,
                ]),
              ),
            ],
          ).annotate({ title: "discounts_data_param" }),
        ).check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The coupons to redeem into discounts for the subscription item.",
      }),
    ),
    expand: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputItems,
    ),
    metadata: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputProperties_1,
    ),
    payment_behavior: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_1,
    ),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the price object.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    price_data: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputProperties_2,
    ),
    proration_behavior: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_2,
    ),
    proration_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "If set, the proration will be calculated as though the subscription was updated at the given time. This can be used to apply the same proration that was previewed with the [upcoming invoice](/api/invoices/create_preview) endpoint.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The quantity you'd like to apply to the subscription item you're creating.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    subscription: Schema.String.annotate({
      description: "The identifier of the subscription to modify.",
    }).check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    tax_rates: Schema.optionalKey(
      StripeSubscriptionItemPropsSchemaInputResourceInputAlternatives_3,
    ),
  }),
  StripeSubscriptionItemResourceSchema,
);
