// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripePriceResourceSchema } from "./StripePricePropsSchema.js";
import {
  StripePricePropsSchemaInputResourceInputAlternatives,
  StripePricePropsSchemaInputResourceInputAlternatives_1,
  StripePricePropsSchemaInputResourceInputAlternatives_2,
  StripePricePropsSchemaInputResourceInputItems,
  StripePricePropsSchemaInputResourceInputItems_1,
  StripePricePropsSchemaInputResourceInputProperties,
  StripePricePropsSchemaInputResourceInputProperties_1,
  StripePricePropsSchemaInputResourceInputProperties_2,
  StripePricePropsSchemaInputResourceInputProperties_3,
  StripePricePropsSchemaInputResourceInputProperties_4,
  StripePricePropsSchemaInputResourceInputProperties_5,
} from "./StripePricePropsValidators.js";

export type StripePricePropsEntity = {
  readonly active?: boolean;
  readonly billing_scheme?: StripePricePropsSchemaInputResourceInputAlternatives;
  readonly currency: string;
  readonly currency_options?: StripePricePropsSchemaInputResourceInputProperties;
  readonly custom_unit_amount?: StripePricePropsSchemaInputResourceInputProperties_1;
  readonly expand?: StripePricePropsSchemaInputResourceInputItems;
  readonly lookup_key?: string;
  readonly metadata?: StripePricePropsSchemaInputResourceInputProperties_2;
  readonly nickname?: string;
  readonly product?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "product";
  }>;
  readonly product_data?: StripePricePropsSchemaInputResourceInputProperties_3;
  readonly recurring?: StripePricePropsSchemaInputResourceInputProperties_4;
  readonly tax_behavior?: StripePricePropsSchemaInputResourceInputAlternatives_1;
  readonly tiers?: StripePricePropsSchemaInputResourceInputItems_1;
  readonly tiers_mode?: StripePricePropsSchemaInputResourceInputAlternatives_2;
  readonly transfer_lookup_key?: boolean;
  readonly transform_quantity?: StripePricePropsSchemaInputResourceInputProperties_5;
  readonly unit_amount?: number;
  readonly unit_amount_decimal?: string;
};

export const StripePricePropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the price can be used for new purchases. Defaults to `true`.",
      }),
    ),
    billing_scheme: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputAlternatives,
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
    }),
    currency_options: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties,
    ),
    custom_unit_amount: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties_1,
    ),
    expand: Schema.optionalKey(StripePricePropsSchemaInputResourceInputItems),
    lookup_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.",
      }).check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      ),
    ),
    metadata: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties_2,
    ),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description: "A brief description of the price, hidden from customers.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    product: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("product"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ProductId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    product_data: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties_3,
    ),
    recurring: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties_4,
    ),
    tax_behavior: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputAlternatives_1,
    ),
    tiers: Schema.optionalKey(StripePricePropsSchemaInputResourceInputItems_1),
    tiers_mode: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputAlternatives_2,
    ),
    transfer_lookup_key: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.",
      }),
    ),
    transform_quantity: Schema.optionalKey(
      StripePricePropsSchemaInputResourceInputProperties_5,
    ),
    unit_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge. One of `unit_amount`, `unit_amount_decimal`, or `custom_unit_amount` is required, unless `billing_scheme=tiered`.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
    ),
    unit_amount_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.",
        format: "decimal",
      }),
    ),
  }),
  StripePriceResourceSchema,
);
