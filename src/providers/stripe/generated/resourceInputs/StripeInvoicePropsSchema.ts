// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeInvoicePropsSchemaInputResourceInputAlternatives,
  StripeInvoicePropsSchemaInputResourceInputAlternatives_1,
  StripeInvoicePropsSchemaInputResourceInputAlternatives_2,
  StripeInvoicePropsSchemaInputResourceInputAlternatives_3,
  StripeInvoicePropsSchemaInputResourceInputAlternatives_4,
  StripeInvoicePropsSchemaInputResourceInputAlternatives_5,
  StripeInvoicePropsSchemaInputResourceInputItems,
  StripeInvoicePropsSchemaInputResourceInputItems_1,
  StripeInvoicePropsSchemaInputResourceInputProperties,
  StripeInvoicePropsSchemaInputResourceInputProperties_1,
  StripeInvoicePropsSchemaInputResourceInputProperties_2,
  StripeInvoicePropsSchemaInputResourceInputProperties_3,
  StripeInvoicePropsSchemaInputResourceInputProperties_4,
} from "./StripeInvoicePropsValidators.js";

export type StripeInvoiceProps = {
  readonly account_tax_ids?: globalThis.ReadonlyArray<string> | "";
  readonly application_fee_amount?: number;
  readonly auto_advance?: boolean;
  readonly automatic_tax?: {
    readonly enabled: boolean;
    readonly liability?: {
      readonly account?: string;
      readonly type: StripeInvoicePropsSchemaInputResourceInputAlternatives;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly automatically_finalizes_at?: number;
  readonly collection_method?: StripeInvoicePropsSchemaInputResourceInputAlternatives_1;
  readonly currency?: string;
  readonly custom_fields?: StripeInvoicePropsSchemaInputResourceInputAlternatives_2;
  readonly customer?: string;
  readonly customer_account?: string;
  readonly days_until_due?: number;
  readonly default_payment_method?: string;
  readonly default_source?: string;
  readonly default_tax_rates?: StripeInvoicePropsSchemaInputResourceInputItems;
  readonly description?: string;
  readonly discounts?:
    | globalThis.ReadonlyArray<
        {
          readonly coupon?: string;
          readonly discount?: string;
          readonly promotion_code?: string;
        } & { readonly [x: string]: Schema.Json }
      >
    | "";
  readonly due_date?: number;
  readonly effective_at?: number;
  readonly expand?: StripeInvoicePropsSchemaInputResourceInputItems_1;
  readonly footer?: string;
  readonly from_invoice?: {
    readonly action: "revision";
    readonly invoice: string;
  } & { readonly [x: string]: Schema.Json };
  readonly issuer?: {
    readonly account?: string;
    readonly type: StripeInvoicePropsSchemaInputResourceInputAlternatives_3;
  } & { readonly [x: string]: Schema.Json };
  readonly metadata?: StripeInvoicePropsSchemaInputResourceInputAlternatives_4;
  readonly number?: string;
  readonly on_behalf_of?: string;
  readonly payment_settings?: StripeInvoicePropsSchemaInputResourceInputProperties;
  readonly pending_invoice_items_behavior?: StripeInvoicePropsSchemaInputResourceInputAlternatives_5;
  readonly rendering?: StripeInvoicePropsSchemaInputResourceInputProperties_1;
  readonly shipping_cost?: {
    readonly shipping_rate?: string;
    readonly shipping_rate_data?: StripeInvoicePropsSchemaInputResourceInputProperties_2;
  } & { readonly [x: string]: Schema.Json };
  readonly shipping_details?: StripeInvoicePropsSchemaInputResourceInputProperties_3;
  readonly statement_descriptor?: string;
  readonly subscription?: string;
  readonly transfer_data?: StripeInvoicePropsSchemaInputResourceInputProperties_4;
};

export const StripeInvoiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "stripe",
  service: "billing",
  resource: "invoice",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/InvoiceId"],
});
export const StripeInvoicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    account_tax_ids: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ).check(
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The account tax IDs associated with the invoice. Only editable when the invoice is a draft.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(999999999999).annotate({
            expected: "a value less than or equal to 999999999999",
          }),
        ),
    ),
    auto_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action. Defaults to false.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: StripeInvoicePropsSchemaInputResourceInputAlternatives,
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description: "Settings for automatic tax lookup for this invoice.",
      }),
    ),
    automatically_finalizes_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    collection_method: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputAlternatives_1,
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The currency to create this invoice in. Defaults to that of `customer` if not specified.",
        format: "currency",
      }),
    ),
    custom_fields: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputAlternatives_2,
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the customer to bill.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of the account to bill.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    days_until_due: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.",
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
      Schema.String.annotate({
        description:
          "ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    default_source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    default_tax_rates: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputItems,
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
      }).check(
        Schema.isMaxCodePoints(1500).annotate({
          expected: "a string with at most 1500 code points",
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
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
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
          "The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.",
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    effective_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    expand: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputItems_1,
    ),
    footer: Schema.optionalKey(
      Schema.String.annotate({
        description: "Footer to be displayed on the invoice.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    from_invoice: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          action: Schema.Literal("revision"),
          invoice: Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "from_invoice",
        description:
          "Revise an existing invoice. The new invoice will be created in `status=draft`. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.",
      }),
    ),
    issuer: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          type: StripeInvoicePropsSchemaInputResourceInputAlternatives_3,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
      }),
    ),
    metadata: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputAlternatives_4,
    ),
    number: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.",
      }).check(
        Schema.isMaxCodePoints(26).annotate({
          expected: "a string with at most 26 code points",
        }),
      ),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.",
      }),
    ),
    payment_settings: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputProperties,
    ),
    pending_invoice_items_behavior: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputAlternatives_5,
    ),
    rendering: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputProperties_1,
    ),
    shipping_cost: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          shipping_rate: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          shipping_rate_data: Schema.optionalKey(
            StripeInvoicePropsSchemaInputResourceInputProperties_2,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "shipping_cost",
        description: "Settings for the cost of shipping for this invoice.",
      }),
    ),
    shipping_details: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputProperties_3,
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.",
      }).check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      ),
    ),
    subscription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the subscription to invoice, if any. If set, the created invoice will only include pending invoice items for that subscription. The subscription's billing cycle and regular subscription events won't be affected.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    transfer_data: Schema.optionalKey(
      StripeInvoicePropsSchemaInputResourceInputProperties_4,
    ),
  }),
  StripeInvoiceResourceSchema,
);
