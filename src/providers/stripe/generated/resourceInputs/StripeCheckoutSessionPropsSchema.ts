// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_1,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_2,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_3,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_4,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_5,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_6,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_7,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_8,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_9,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_10,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_11,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_12,
  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_13,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems_1,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems_2,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems_3,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems_4,
  StripeCheckoutSessionPropsSchemaInputResourceInputItems_5,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_1,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_2,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_3,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_4,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_5,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_6,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_7,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_8,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_9,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_10,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_11,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_12,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_13,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_14,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_15,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_16,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_17,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_18,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_19,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_20,
  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_21,
} from "./StripeCheckoutSessionPropsValidators.js";

export type StripeCheckoutSessionProps = {
  readonly adaptive_pricing?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties;
  readonly after_expiration?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_1;
  readonly allow_promotion_codes?: boolean;
  readonly allowed_payment_method_types?: StripeCheckoutSessionPropsSchemaInputResourceInputItems;
  readonly automatic_tax?: {
    readonly address_collection_precision?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives;
    readonly enabled: boolean;
    readonly liability?: {
      readonly account?: string;
      readonly type: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_1;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly billing_address_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_2;
  readonly branding_settings?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_2;
  readonly cancel_url?: string;
  readonly client_reference_id?: string;
  readonly consent_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_3;
  readonly currency?: string;
  readonly custom_fields?: StripeCheckoutSessionPropsSchemaInputResourceInputItems_1;
  readonly custom_text?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_4;
  readonly customer?: string;
  readonly customer_account?: string;
  readonly customer_creation?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_3;
  readonly customer_email?: string;
  readonly customer_update?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_5;
  readonly discounts?: globalThis.ReadonlyArray<
    { readonly coupon?: string; readonly promotion_code?: string } & {
      readonly [x: string]: Schema.Json;
    }
  >;
  readonly excluded_payment_method_types?: StripeCheckoutSessionPropsSchemaInputResourceInputItems_2;
  readonly expand?: StripeCheckoutSessionPropsSchemaInputResourceInputItems_3;
  readonly expires_at?: number;
  readonly integration_identifier?: string;
  readonly invoice_creation?: {
    readonly enabled: boolean;
    readonly invoice_data?: {
      readonly account_tax_ids?: globalThis.ReadonlyArray<string> | "";
      readonly custom_fields?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_4;
      readonly description?: string;
      readonly footer?: string;
      readonly issuer?: {
        readonly account?: string;
        readonly type: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_5;
      } & { readonly [x: string]: Schema.Json };
      readonly metadata?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_6;
      readonly rendering_options?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_6;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly line_items?: StripeCheckoutSessionPropsSchemaInputResourceInputItems_4;
  readonly locale?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_7;
  readonly managed_payments?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_7;
  readonly metadata?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_8;
  readonly mode?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_8;
  readonly name_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_9;
  readonly optional_items?: StripeCheckoutSessionPropsSchemaInputResourceInputItems_5;
  readonly origin_context?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_9;
  readonly payment_intent_data?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_10;
  readonly payment_method_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_10;
  readonly payment_method_configuration?: string;
  readonly payment_method_data?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_11;
  readonly payment_method_options?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_12;
  readonly permissions?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_13;
  readonly phone_number_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_14;
  readonly redirect_on_completion?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_11;
  readonly return_url?: string;
  readonly saved_payment_method_options?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_15;
  readonly setup_intent_data?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_16;
  readonly shipping_address_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_17;
  readonly shipping_options?: globalThis.ReadonlyArray<
    {
      readonly shipping_rate?: string;
      readonly shipping_rate_data?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_18;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly submit_type?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_12;
  readonly subscription_data?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_19;
  readonly success_url?: string;
  readonly tax_id_collection?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_20;
  readonly ui_mode?: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_13;
  readonly wallet_options?: StripeCheckoutSessionPropsSchemaInputResourceInputProperties_21;
};

export const StripeCheckoutSessionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "checkout-session",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/CheckoutSessionId"],
  });
export const StripeCheckoutSessionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    adaptive_pricing: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties,
    ),
    after_expiration: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_1,
    ),
    allow_promotion_codes: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Enables user redeemable promotion codes.",
      }),
    ),
    allowed_payment_method_types: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems,
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address_collection_precision: Schema.optionalKey(
            StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives,
          ),
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_1,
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
        title: "automatic_tax_api_params",
        description:
          "Settings for automatic tax lookup for this session and resulting payments, invoices, and subscriptions.",
      }),
    ),
    billing_address_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_2,
    ),
    branding_settings: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_2,
    ),
    cancel_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website. This parameter is not allowed if ui_mode is `embedded_page` or `elements`.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
    ),
    client_reference_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique string to reference the Checkout Session. This can be a\ncustomer ID, a cart ID, or similar, and can be used to reconcile the\nsession with your internal systems.",
      }).check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      ),
    ),
    consent_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_3,
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Required in `setup` mode when `allowed_payment_method_types` is not set.",
        format: "currency",
      }),
    ),
    custom_fields: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems_1,
    ),
    custom_text: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_4,
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of an existing Customer, if one exists. In `payment` mode, the customer’s most recently saved card\npayment method will be used to prefill the email, name, card details, and billing address\non the Checkout page. In `subscription` mode, the customer’s [default payment method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method)\nwill be used if it’s a card, otherwise the most recently saved card will be used. A valid billing address, billing name and billing email are required on the payment method for Checkout to prefill the customer's card details.\n\nIf the Customer already has a valid [email](https://docs.stripe.com/api/customers/object#customer_object-email) set, the email will be prefilled and not editable in Checkout.\nIf the Customer does not have a valid `email`, Checkout will set the email entered during the session on the Customer.\n\nIf blank for Checkout Sessions in `subscription` mode or with `customer_creation` set as `always` in `payment` mode, Checkout will create a new Customer object based on information provided during the payment flow.\n\nYou can set [`payment_intent_data.setup_future_usage`](https://docs.stripe.com/api/checkout/sessions/create#create_checkout_session-payment_intent_data-setup_future_usage) to have Checkout automatically attach the payment method to the Customer you pass in for future reuse.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of an existing Account, if one exists. Has the same behavior as `customer`.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    customer_creation: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_3,
    ),
    customer_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If provided, this value will be used when the Customer object is created.\nIf not provided, customers will be asked to enter their email address.\nUse this parameter to prefill customer data if you already have an email\non file. To access information about the customer once a session is\ncomplete, use the `customer` field.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(800).annotate({
            expected: "a string with at most 800 code points",
          }),
        ),
    ),
    customer_update: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_5,
    ),
    discounts: Schema.optionalKey(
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
        ).annotate({ title: "discount_api_params" }),
      )
        .annotate({
          description:
            "The coupon or promotion code to apply to this Session. Currently, only up to one may be specified.",
        })
        .check(
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
    ),
    excluded_payment_method_types: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems_2,
    ),
    expand: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems_3,
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The Epoch time in seconds at which the Checkout Session will expire. It can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    integration_identifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.",
      }).check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      ),
    ),
    invoice_creation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          invoice_data: Schema.optionalKey(
            Schema.StructWithRest(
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
                  ]),
                ),
                custom_fields: Schema.optionalKey(
                  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_4,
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
                  Schema.StructWithRest(
                    Schema.Struct({
                      account: Schema.optionalKey(Schema.String),
                      type: StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_5,
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "param" }),
                ),
                metadata: Schema.optionalKey(
                  StripeCheckoutSessionPropsSchemaInputResourceInputProperties_6,
                ),
                rendering_options: Schema.optionalKey(
                  StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_6,
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "invoice_data_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "invoice_creation_params",
        description: "Generate a post-purchase Invoice for one-time payments.",
      }),
    ),
    line_items: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems_4,
    ),
    locale: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_7,
    ),
    managed_payments: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_7,
    ),
    metadata: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_8,
    ),
    mode: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_8,
    ),
    name_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_9,
    ),
    optional_items: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputItems_5,
    ),
    origin_context: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_9,
    ),
    payment_intent_data: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_10,
    ),
    payment_method_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_10,
    ),
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the payment method configuration to use with this Checkout session.",
      }).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    payment_method_data: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_11,
    ),
    payment_method_options: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_12,
    ),
    permissions: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_13,
    ),
    phone_number_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_14,
    ),
    redirect_on_completion: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_11,
    ),
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the\npayment method's app or site. This parameter is required if `ui_mode` is `embedded_page` or `elements`\nand redirect-based payment methods are enabled on the session.",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
    ),
    saved_payment_method_options: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_15,
    ),
    setup_intent_data: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_16,
    ),
    shipping_address_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_17,
    ),
    shipping_options: Schema.optionalKey(
      Schema.Array(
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
              StripeCheckoutSessionPropsSchemaInputResourceInputProperties_18,
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "shipping_option_api_params" }),
      )
        .annotate({
          description:
            "The shipping rate options to apply to this Session. Up to a maximum of 5.",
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
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_12,
    ),
    subscription_data: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_19,
    ),
    success_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to which Stripe should send customers when payment or setup\nis complete.\nThis parameter is not allowed if ui_mode is `embedded_page` or `elements`. If you'd like to use\ninformation from the successful Checkout Session on your page, read the\nguide on [customizing your success page](https://docs.stripe.com/payments/checkout/custom-success-page).",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
    ),
    tax_id_collection: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_20,
    ),
    ui_mode: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputAlternatives_13,
    ),
    wallet_options: Schema.optionalKey(
      StripeCheckoutSessionPropsSchemaInputResourceInputProperties_21,
    ),
  }),
  StripeCheckoutSessionResourceSchema,
);
