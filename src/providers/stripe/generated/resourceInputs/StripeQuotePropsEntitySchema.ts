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
import { StripeQuoteResourceSchema } from "./StripeQuotePropsSchema.js";
import {
  StripeQuotePropsSchemaInputResourceInputAlternatives,
  StripeQuotePropsSchemaInputResourceInputAlternatives_1,
  StripeQuotePropsSchemaInputResourceInputAlternatives_3,
  StripeQuotePropsSchemaInputResourceInputAlternatives_4,
  StripeQuotePropsSchemaInputResourceInputAlternatives_5,
  StripeQuotePropsSchemaInputResourceInputAlternatives_6,
  StripeQuotePropsSchemaInputResourceInputAlternatives_7,
  StripeQuotePropsSchemaInputResourceInputAlternatives_8,
  StripeQuotePropsSchemaInputResourceInputAlternatives_9,
  StripeQuotePropsSchemaInputResourceInputAlternatives_12,
  StripeQuotePropsSchemaInputResourceInputAlternatives_13,
  StripeQuotePropsSchemaInputResourceInputAlternatives_15,
  StripeQuotePropsSchemaInputResourceInputItems,
  StripeQuotePropsSchemaInputResourceInputItems_1,
  StripeQuotePropsSchemaInputResourceInputProperties,
  StripeQuotePropsSchemaInputResourceInputProperties_1,
  StripeQuotePropsSchemaInputResourceInputProperties_2,
  StripeQuotePropsSchemaInputResourceInputProperties_3,
} from "./StripeQuotePropsValidators.js";

export type StripeQuotePropsEntity = {
  readonly application_fee_amount?: StripeQuotePropsSchemaInputResourceInputAlternatives;
  readonly application_fee_percent?: StripeQuotePropsSchemaInputResourceInputAlternatives_1;
  readonly automatic_tax?: {
    readonly enabled: boolean;
    readonly liability?: StripeQuotePropsSchemaInputResourceInputProperties_2;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeQuotePropsSchemaInputResourceInputProperties_2;
  };
  readonly collection_method?: StripeQuotePropsSchemaInputResourceInputAlternatives_3;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly default_tax_rates?:
    | globalThis.ReadonlyArray<
        ResourceEntity<{
          readonly provider: "stripe";
          readonly service: "billing";
          readonly resource: "tax-rate";
        }>
      >
    | "";
  readonly description?: StripeQuotePropsSchemaInputResourceInputAlternatives_4;
  readonly discounts?:
    | globalThis.ReadonlyArray<
        {
          readonly coupon?: string;
          readonly discount?: string;
          readonly promotion_code?: StripeQuotePropsSchemaInputResourceInputAlternatives_12;
        } & {
          readonly [x: string]:
            | ResourceInputJson
            | StripeQuotePropsSchemaInputResourceInputAlternatives_12;
        }
      >
    | "";
  readonly expand?: StripeQuotePropsSchemaInputResourceInputItems;
  readonly expires_at?: number;
  readonly footer?: StripeQuotePropsSchemaInputResourceInputAlternatives_5;
  readonly from_quote?: {
    readonly is_revision?: boolean;
    readonly quote: StripeQuotePropsSchemaInputResourceInputAlternatives_13;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeQuotePropsSchemaInputResourceInputAlternatives_13;
  };
  readonly header?: StripeQuotePropsSchemaInputResourceInputAlternatives_6;
  readonly invoice_settings?: {
    readonly custom_fields?: StripeQuotePropsSchemaInputResourceInputAlternatives_7;
    readonly days_until_due?: number;
    readonly description?: StripeQuotePropsSchemaInputResourceInputAlternatives_8;
    readonly footer?: StripeQuotePropsSchemaInputResourceInputAlternatives_9;
    readonly issuer?: StripeQuotePropsSchemaInputResourceInputProperties_3;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeQuotePropsSchemaInputResourceInputProperties_3;
  };
  readonly line_items?: StripeQuotePropsSchemaInputResourceInputItems_1;
  readonly metadata?: StripeQuotePropsSchemaInputResourceInputProperties;
  readonly on_behalf_of?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
  readonly subscription_data?: StripeQuotePropsSchemaInputResourceInputProperties_1;
  readonly test_clock?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "test-helpers-test-clock";
  }>;
  readonly transfer_data?:
    | ({
        readonly amount?: number;
        readonly amount_percent?: number;
        readonly destination: StripeQuotePropsSchemaInputResourceInputAlternatives_15;
      } & {
        readonly [x: string]:
          | ResourceInputJson
          | StripeQuotePropsSchemaInputResourceInputAlternatives_15;
      })
    | "";
};

export const StripeQuotePropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    application_fee_amount: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives,
    ),
    application_fee_percent: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives_1,
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            StripeQuotePropsSchemaInputResourceInputProperties_2,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeQuotePropsSchemaInputResourceInputProperties_2,
            ]),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description:
          "Settings for automatic tax lookup for this quote and resulting invoices and subscriptions.",
      }),
    ),
    collection_method: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives_3,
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
          "The account for which this quote belongs to. A customer or account is required before finalizing the quote. Once specified, it cannot be changed.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.Union([
            Schema.Union([
              ResourceReferenceSchema(
                Schema.Struct({
                  provider: Schema.Literal("stripe"),
                  service: Schema.Literal("billing"),
                  resource: Schema.Literal("tax-rate"),
                }),
                {
                  value: null,
                  outputs: [
                    {
                      source: ["TaxRateId"],
                      target: [],
                    },
                  ],
                },
              ).annotate({ expected: "ResourceEntity" }),
            ]),
          ]),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The tax rates that will apply to any line item that does not have `tax_rates` set.",
      }),
    ),
    description: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives_4,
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
                StripeQuotePropsSchemaInputResourceInputAlternatives_12,
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Union([
                  ResourceInputJsonSchema,
                  StripeQuotePropsSchemaInputResourceInputAlternatives_12,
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
      ]).annotate({ description: "The discounts applied to the quote." }),
    ),
    expand: Schema.optionalKey(StripeQuotePropsSchemaInputResourceInputItems),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch. If no value is passed, the default expiration date configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    footer: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives_5,
    ),
    from_quote: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_revision: Schema.optionalKey(Schema.Boolean),
          quote: StripeQuotePropsSchemaInputResourceInputAlternatives_13,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeQuotePropsSchemaInputResourceInputAlternatives_13,
            ]),
          ),
        ],
      ).annotate({
        title: "from_quote_params",
        description:
          "Clone an existing quote. The new quote will be created in `status=draft`. When using this parameter, you cannot specify any other parameters except for `expires_at`.",
      }),
    ),
    header: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputAlternatives_6,
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            StripeQuotePropsSchemaInputResourceInputAlternatives_7,
          ),
          days_until_due: Schema.optionalKey(
            Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ).check(
              Schema.isLessThanOrEqualTo(1826).annotate({
                expected: "a value less than or equal to 1826",
              }),
            ),
          ),
          description: Schema.optionalKey(
            StripeQuotePropsSchemaInputResourceInputAlternatives_8,
          ),
          footer: Schema.optionalKey(
            StripeQuotePropsSchemaInputResourceInputAlternatives_9,
          ),
          issuer: Schema.optionalKey(
            StripeQuotePropsSchemaInputResourceInputProperties_3,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeQuotePropsSchemaInputResourceInputProperties_3,
            ]),
          ),
        ],
      ).annotate({
        title: "quote_param",
        description:
          "All invoices will be billed using the specified settings.",
      }),
    ),
    line_items: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputItems_1,
    ),
    metadata: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputProperties,
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("v1-account"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["V1AccountId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    subscription_data: Schema.optionalKey(
      StripeQuotePropsSchemaInputResourceInputProperties_1,
    ),
    test_clock: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("test-helpers-test-clock"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TestHelpersTestClockId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    transfer_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            amount_percent: Schema.optionalKey(
              Schema.Finite.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            ),
            destination:
              StripeQuotePropsSchemaInputResourceInputAlternatives_15,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeQuotePropsSchemaInputResourceInputAlternatives_15,
              ]),
            ),
          ],
        ).annotate({ title: "transfer_data_specs" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The data with which to automatically create a Transfer for each of the invoices.",
      }),
    ),
  }),
  StripeQuoteResourceSchema,
);
