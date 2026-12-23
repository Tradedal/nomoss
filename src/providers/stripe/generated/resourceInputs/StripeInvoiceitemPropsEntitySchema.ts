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
import { StripeInvoiceitemResourceSchema } from "./StripeInvoiceitemPropsSchema.js";
import {
  StripeInvoiceitemPropsSchemaInputResourceInputAlternatives,
  StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_1,
  StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_2,
  StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3,
  StripeInvoiceitemPropsSchemaInputResourceInputItems,
  StripeInvoiceitemPropsSchemaInputResourceInputItems_1,
  StripeInvoiceitemPropsSchemaInputResourceInputProperties,
  StripeInvoiceitemPropsSchemaInputResourceInputProperties_1,
  StripeInvoiceitemPropsSchemaInputResourceInputProperties_2,
} from "./StripeInvoiceitemPropsValidators.js";

export type StripeInvoiceitemPropsEntity = {
  readonly amount?: number;
  readonly currency?: string;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly description?: string;
  readonly discountable?: boolean;
  readonly discounts?:
    | globalThis.ReadonlyArray<
        {
          readonly coupon?: string;
          readonly discount?: string;
          readonly promotion_code?: StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3;
        } & {
          readonly [x: string]:
            | ResourceInputJson
            | StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3;
        }
      >
    | "";
  readonly expand?: StripeInvoiceitemPropsSchemaInputResourceInputItems;
  readonly invoice?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "invoice";
  }>;
  readonly metadata?: StripeInvoiceitemPropsSchemaInputResourceInputAlternatives;
  readonly period?: StripeInvoiceitemPropsSchemaInputResourceInputProperties;
  readonly price_data?: StripeInvoiceitemPropsSchemaInputResourceInputProperties_1;
  readonly pricing?: StripeInvoiceitemPropsSchemaInputResourceInputProperties_2;
  readonly quantity?: number;
  readonly quantity_decimal?: string;
  readonly subscription?: string;
  readonly tax_behavior?: StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_1;
  readonly tax_code?: StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_2;
  readonly tax_rates?: StripeInvoiceitemPropsSchemaInputResourceInputItems_1;
  readonly unit_amount_decimal?: string;
};

export const StripeInvoiceitemPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. Passing in a negative `amount` will reduce the `amount_due` on the invoice.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
          "The ID of the account representing the customer to bill for this invoice item.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    discountable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.",
      }),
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
                StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3,
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Union([
                  ResourceInputJsonSchema,
                  StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3,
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
          "The coupons and promotion codes to redeem into discounts for the invoice item or invoice line item.",
      }),
    ),
    expand: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputItems,
    ),
    invoice: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("invoice"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InvoiceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    metadata: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputAlternatives,
    ),
    period: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputProperties,
    ),
    price_data: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputProperties_1,
    ),
    pricing: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputProperties_2,
    ),
    quantity: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    quantity_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.",
        format: "decimal",
      }),
    ),
    subscription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for subscriptions other than the specified subscription will ignore the invoice item. Use this when you want to express that an invoice item has been accrued within the context of a particular subscription. You can use this parameter with either `customer` or `customer_account`. The subscription must belong to the customer you specify.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    tax_behavior: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_1,
    ),
    tax_code: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_2,
    ),
    tax_rates: Schema.optionalKey(
      StripeInvoiceitemPropsSchemaInputResourceInputItems_1,
    ),
    unit_amount_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.",
        format: "decimal",
      }),
    ),
  }),
  StripeInvoiceitemResourceSchema,
);
