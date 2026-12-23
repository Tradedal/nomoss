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
import { StripePaymentLinkResourceSchema } from "./StripePaymentLinkPropsSchema.js";
import {
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_1,
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_2,
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_7,
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_8,
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14,
  StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17,
  StripePaymentLinkPropsSchemaInputResourceInputItems,
  StripePaymentLinkPropsSchemaInputResourceInputItems_1,
  StripePaymentLinkPropsSchemaInputResourceInputItems_2,
  StripePaymentLinkPropsSchemaInputResourceInputItems_3,
  StripePaymentLinkPropsSchemaInputResourceInputItems_4,
  StripePaymentLinkPropsSchemaInputResourceInputProperties,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_1,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_2,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_3,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_4,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_5,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_6,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_7,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_8,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_9,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_10,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_11,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_12,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_13,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_14,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_15,
  StripePaymentLinkPropsSchemaInputResourceInputProperties_17,
} from "./StripePaymentLinkPropsValidators.js";

export type StripePaymentLinkPropsEntity = {
  readonly after_completion?: StripePaymentLinkPropsSchemaInputResourceInputProperties;
  readonly allow_promotion_codes?: boolean;
  readonly application_fee_amount?: number;
  readonly application_fee_percent?: number;
  readonly automatic_tax?: {
    readonly enabled: boolean;
    readonly liability?: StripePaymentLinkPropsSchemaInputResourceInputProperties_14;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripePaymentLinkPropsSchemaInputResourceInputProperties_14;
  };
  readonly billing_address_collection?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_1;
  readonly consent_collection?: StripePaymentLinkPropsSchemaInputResourceInputProperties_1;
  readonly currency?: string;
  readonly custom_fields?: StripePaymentLinkPropsSchemaInputResourceInputItems;
  readonly custom_text?: StripePaymentLinkPropsSchemaInputResourceInputProperties_2;
  readonly customer_creation?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_2;
  readonly expand?: StripePaymentLinkPropsSchemaInputResourceInputItems_1;
  readonly inactive_message?: string;
  readonly invoice_creation?: {
    readonly enabled: boolean;
    readonly invoice_data?: StripePaymentLinkPropsSchemaInputResourceInputProperties_15;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripePaymentLinkPropsSchemaInputResourceInputProperties_15;
  };
  readonly line_items: StripePaymentLinkPropsSchemaInputResourceInputItems_2;
  readonly managed_payments?: StripePaymentLinkPropsSchemaInputResourceInputProperties_3;
  readonly metadata?: StripePaymentLinkPropsSchemaInputResourceInputProperties_4;
  readonly name_collection?: StripePaymentLinkPropsSchemaInputResourceInputProperties_5;
  readonly on_behalf_of?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
  readonly optional_items?: StripePaymentLinkPropsSchemaInputResourceInputItems_3;
  readonly payment_intent_data?: StripePaymentLinkPropsSchemaInputResourceInputProperties_6;
  readonly payment_method_collection?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_7;
  readonly payment_method_options?: StripePaymentLinkPropsSchemaInputResourceInputProperties_7;
  readonly payment_method_types?: StripePaymentLinkPropsSchemaInputResourceInputItems_4;
  readonly phone_number_collection?: StripePaymentLinkPropsSchemaInputResourceInputProperties_8;
  readonly restrictions?: StripePaymentLinkPropsSchemaInputResourceInputProperties_9;
  readonly shipping_address_collection?: StripePaymentLinkPropsSchemaInputResourceInputProperties_10;
  readonly shipping_options?: globalThis.ReadonlyArray<
    {
      readonly shipping_rate?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14;
    } & {
      readonly [x: string]:
        | ResourceInputJson
        | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14;
    }
  >;
  readonly submit_type?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_8;
  readonly subscription_data?: {
    readonly description?: string;
    readonly invoice_settings?: StripePaymentLinkPropsSchemaInputResourceInputProperties_17;
    readonly metadata?: StripePaymentLinkPropsSchemaInputResourceInputProperties_11;
    readonly trial_period_days?: number;
    readonly trial_settings?: StripePaymentLinkPropsSchemaInputResourceInputProperties_12;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripePaymentLinkPropsSchemaInputResourceInputProperties_17;
  };
  readonly tax_id_collection?: StripePaymentLinkPropsSchemaInputResourceInputProperties_13;
  readonly transfer_data?: {
    readonly amount?: number;
    readonly destination: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17;
  } & {
    readonly [x: string]:
      | ResourceInputJson
      | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17;
  };
};

export const StripePaymentLinkPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    after_completion: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties,
    ),
    allow_promotion_codes: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Enables user redeemable promotion codes.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Can only be applied when there are no line items with recurring prices.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    application_fee_percent: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
      })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            StripePaymentLinkPropsSchemaInputResourceInputProperties_14,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripePaymentLinkPropsSchemaInputResourceInputProperties_14,
            ]),
          ),
        ],
      ).annotate({
        title: "automatic_tax_params",
        description: "Configuration for automatic tax collection.",
      }),
    ),
    billing_address_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputAlternatives_1,
    ),
    consent_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_1,
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies) and supported by each line item's price.",
        format: "currency",
      }),
    ),
    custom_fields: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputItems,
    ),
    custom_text: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_2,
    ),
    customer_creation: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputAlternatives_2,
    ),
    expand: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputItems_1,
    ),
    inactive_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The custom message to be displayed to a customer when a payment link is no longer active.",
      }).check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    invoice_creation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          invoice_data: Schema.optionalKey(
            StripePaymentLinkPropsSchemaInputResourceInputProperties_15,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripePaymentLinkPropsSchemaInputResourceInputProperties_15,
            ]),
          ),
        ],
      ).annotate({
        title: "invoice_creation_create_params",
        description: "Generate a post-purchase Invoice for one-time payments.",
      }),
    ),
    line_items: StripePaymentLinkPropsSchemaInputResourceInputItems_2,
    managed_payments: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_3,
    ),
    metadata: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_4,
    ),
    name_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_5,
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
    optional_items: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputItems_3,
    ),
    payment_intent_data: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_6,
    ),
    payment_method_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputAlternatives_7,
    ),
    payment_method_options: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_7,
    ),
    payment_method_types: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputItems_4,
    ),
    phone_number_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_8,
    ),
    restrictions: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_9,
    ),
    shipping_address_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_10,
    ),
    shipping_options: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            shipping_rate: Schema.optionalKey(
              StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Union([
                ResourceInputJsonSchema,
                StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14,
              ]),
            ),
          ],
        ).annotate({ title: "shipping_option_params" }),
      )
        .annotate({
          description:
            "The shipping rate options to apply to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
        })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
    submit_type: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputAlternatives_8,
    ),
    subscription_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(500).annotate({
                expected: "a string with at most 500 code points",
              }),
            ),
          ),
          invoice_settings: Schema.optionalKey(
            StripePaymentLinkPropsSchemaInputResourceInputProperties_17,
          ),
          metadata: Schema.optionalKey(
            StripePaymentLinkPropsSchemaInputResourceInputProperties_11,
          ),
          trial_period_days: Schema.optionalKey(Schema.Int),
          trial_settings: Schema.optionalKey(
            StripePaymentLinkPropsSchemaInputResourceInputProperties_12,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripePaymentLinkPropsSchemaInputResourceInputProperties_17,
            ]),
          ),
        ],
      ).annotate({
        title: "subscription_data_params",
        description:
          "When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.",
      }),
    ),
    tax_id_collection: Schema.optionalKey(
      StripePaymentLinkPropsSchemaInputResourceInputProperties_13,
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
          destination:
            StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Union([
              ResourceInputJsonSchema,
              StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17,
            ]),
          ),
        ],
      ).annotate({
        title: "transfer_data_params",
        description:
          "The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.",
      }),
    ),
  }),
  StripePaymentLinkResourceSchema,
);
