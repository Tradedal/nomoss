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
import { StripeSubscriptionResourceSchema } from "./StripeSubscriptionPropsSchema.js";
import {
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_2,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_3,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_4,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_5,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_6,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_8,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_9,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_10,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_11,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_12,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_15,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_16,
  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_18,
  StripeSubscriptionPropsSchemaInputResourceInputItems,
  StripeSubscriptionPropsSchemaInputResourceInputItems_1,
  StripeSubscriptionPropsSchemaInputResourceInputItems_2,
  StripeSubscriptionPropsSchemaInputResourceInputItems_3,
  StripeSubscriptionPropsSchemaInputResourceInputProperties,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_1,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_2,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_3,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_4,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_5,
  StripeSubscriptionPropsSchemaInputResourceInputProperties_6,
} from "./StripeSubscriptionPropsValidators.js";

export type StripeSubscriptionPropsEntity = {
  readonly add_invoice_items?: StripeSubscriptionPropsSchemaInputResourceInputItems;
  readonly application_fee_percent?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives;
  readonly automatic_tax?: {
    readonly enabled: boolean;
    readonly liability?: StripeSubscriptionPropsSchemaInputResourceInputProperties_5;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionPropsSchemaInputResourceInputProperties_5;
  };
  readonly backdate_start_date?: number;
  readonly billing_cycle_anchor?: number;
  readonly billing_cycle_anchor_config?: StripeSubscriptionPropsSchemaInputResourceInputProperties;
  readonly billing_mode?: StripeSubscriptionPropsSchemaInputResourceInputProperties_1;
  readonly billing_schedules?: globalThis.ReadonlyArray<
    {
      readonly applies_to?: StripeSubscriptionPropsSchemaInputResourceInputItems_3;
      readonly bill_until: StripeSubscriptionPropsSchemaInputResourceInputProperties_2;
      readonly key?: string;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripeSubscriptionPropsSchemaInputResourceInputItems_3;
    }
  >;
  readonly billing_thresholds?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_2;
  readonly cancel_at?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_3;
  readonly cancel_at_period_end?: boolean;
  readonly collection_method?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_4;
  readonly currency?: string;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly days_until_due?: number;
  readonly default_payment_method?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
  readonly default_source?:
    | ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "bank-account";
      }>
    | ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "card";
      }>
    | ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "source";
      }>;
  readonly default_tax_rates?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_5;
  readonly description?: string;
  readonly discounts?:
    | globalThis.ReadonlyArray<
        {
          readonly coupon?: string;
          readonly discount?: string;
          readonly promotion_code?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_15;
        } & {
          readonly [x: string]:
            | ResourceInputJson
            | StripeSubscriptionPropsSchemaInputResourceInputAlternatives_15;
        }
      >
    | "";
  readonly expand?: StripeSubscriptionPropsSchemaInputResourceInputItems_1;
  readonly invoice_settings?: {
    readonly account_tax_ids?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_16;
    readonly custom_fields?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_6;
    readonly description?: string;
    readonly footer?: string;
    readonly issuer?: StripeSubscriptionPropsSchemaInputResourceInputProperties_6;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionPropsSchemaInputResourceInputAlternatives_16
      | StripeSubscriptionPropsSchemaInputResourceInputProperties_6;
  };
  readonly items?: StripeSubscriptionPropsSchemaInputResourceInputItems_2;
  readonly metadata?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_8;
  readonly off_session?: boolean;
  readonly on_behalf_of?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
  readonly payment_behavior?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_9;
  readonly payment_settings?: StripeSubscriptionPropsSchemaInputResourceInputProperties_3;
  readonly pending_invoice_item_interval?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_10;
  readonly proration_behavior?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_11;
  readonly transfer_data?: {
    readonly amount_percent?: number;
    readonly destination: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_18;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripeSubscriptionPropsSchemaInputResourceInputAlternatives_18;
  };
  readonly trial_end?: StripeSubscriptionPropsSchemaInputResourceInputAlternatives_12;
  readonly trial_from_plan?: boolean;
  readonly trial_period_days?: number;
  readonly trial_settings?: StripeSubscriptionPropsSchemaInputResourceInputProperties_4;
};

export const StripeSubscriptionPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    add_invoice_items: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputItems,
    ),
    application_fee_percent: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives,
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            StripeSubscriptionPropsSchemaInputResourceInputProperties_5,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeSubscriptionPropsSchemaInputResourceInputProperties_5,
            ]),
          ),
        ],
      ).annotate({
        title: "automatic_tax_config",
        description: "Automatic tax settings for this subscription.",
      }),
    ),
    backdate_start_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A past timestamp to backdate the subscription's start date to. If set, the first invoice will contain line items for the timespan between the start date and the current time. Can be combined with trials and the billing cycle anchor.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    billing_cycle_anchor: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A future timestamp in UTC format to anchor the subscription's [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle). The anchor is the reference point that aligns future billing cycle dates. It sets the day of week for `week` intervals, the day of month for `month` and `year` intervals, and the month of year for `year` intervals.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    billing_cycle_anchor_config: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputProperties,
    ),
    billing_mode: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputProperties_1,
    ),
    billing_schedules: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            applies_to: Schema.optionalKey(
              StripeSubscriptionPropsSchemaInputResourceInputItems_3,
            ),
            bill_until:
              StripeSubscriptionPropsSchemaInputResourceInputProperties_2,
            key: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(200).annotate({
                  expected: "a string with at most 200 code points",
                }),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripeSubscriptionPropsSchemaInputResourceInputItems_3,
              ]),
            ),
          ],
        ).annotate({ title: "billing_schedules_create_params" }),
      )
        .annotate({
          description:
            "An array of billing schedules, which allow you to bill customers in advance for multiple service periods. Requires flexible billing mode and API version 2026-05-27.dahlia or later. Learn more about [prebilling](https://docs.stripe.com/billing/subscriptions/prebilling).",
        })
        .check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
    ),
    billing_thresholds: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_2,
    ),
    cancel_at: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_3,
    ),
    cancel_at_period_end: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicate whether this subscription should cancel at the end of the current period (`current_period_end`). Defaults to `false`.",
      }),
    ),
    collection_method: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_4,
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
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
          "The identifier of the account representing the customer to subscribe.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    days_until_due: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Number of days a customer has to pay invoices generated by this subscription. Valid only for subscriptions where `collection_method` is set to `send_invoice`.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
    ),
    default_payment_method: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("payment-method"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["PaymentMethodId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    default_source: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("bank-account"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["BankAccountId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("card"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["CardId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("source"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SourceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    default_tax_rates: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_5,
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
      }).check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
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
                StripeSubscriptionPropsSchemaInputResourceInputAlternatives_15,
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Union([
                  ResourceInputJsonSchema,
                  StripeSubscriptionPropsSchemaInputResourceInputAlternatives_15,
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
          "The coupons to redeem into discounts for the subscription. If not specified or empty, inherits the discount from the subscription's customer.",
      }),
    ),
    expand: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputItems_1,
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_tax_ids: Schema.optionalKey(
            StripeSubscriptionPropsSchemaInputResourceInputAlternatives_16,
          ),
          custom_fields: Schema.optionalKey(
            StripeSubscriptionPropsSchemaInputResourceInputAlternatives_6,
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(1500).annotate({
                expected: "a string with at most 1500 code points",
              }),
            ),
          ),
          footer: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          issuer: Schema.optionalKey(
            StripeSubscriptionPropsSchemaInputResourceInputProperties_6,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeSubscriptionPropsSchemaInputResourceInputAlternatives_16,
              StripeSubscriptionPropsSchemaInputResourceInputProperties_6,
            ]),
          ),
        ],
      ).annotate({
        title: "invoice_settings_param",
        description:
          "All invoices will be billed using the specified settings.",
      }),
    ),
    items: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputItems_2,
    ),
    metadata: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_8,
    ),
    off_session: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).",
      }),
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
    payment_behavior: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_9,
    ),
    payment_settings: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputProperties_3,
    ),
    pending_invoice_item_interval: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_10,
    ),
    proration_behavior: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_11,
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
            StripeSubscriptionPropsSchemaInputResourceInputAlternatives_18,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripeSubscriptionPropsSchemaInputResourceInputAlternatives_18,
            ]),
          ),
        ],
      ).annotate({
        title: "transfer_data_specs",
        description:
          "If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges.",
      }),
    ),
    trial_end: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputAlternatives_12,
    ),
    trial_from_plan: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
      }),
    ),
    trial_period_days: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Integer representing the number of trial period days before the customer is charged for the first time. This will always overwrite any trials that might apply via a subscribed plan. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    trial_settings: Schema.optionalKey(
      StripeSubscriptionPropsSchemaInputResourceInputProperties_4,
    ),
  }),
  StripeSubscriptionResourceSchema,
);
