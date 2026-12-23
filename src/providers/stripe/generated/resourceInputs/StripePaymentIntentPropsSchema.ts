// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives,
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives_1,
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives_2,
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives_3,
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives_4,
  StripePaymentIntentPropsSchemaInputResourceInputAlternatives_5,
  StripePaymentIntentPropsSchemaInputResourceInputItems,
  StripePaymentIntentPropsSchemaInputResourceInputItems_1,
  StripePaymentIntentPropsSchemaInputResourceInputItems_2,
  StripePaymentIntentPropsSchemaInputResourceInputProperties,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_1,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_2,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_3,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_4,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_5,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_6,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_7,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_8,
  StripePaymentIntentPropsSchemaInputResourceInputProperties_9,
} from "./StripePaymentIntentPropsValidators.js";

export type StripePaymentIntentProps = {
  readonly allowed_payment_method_types?: StripePaymentIntentPropsSchemaInputResourceInputItems;
  readonly amount: number;
  readonly amount_details?: StripePaymentIntentPropsSchemaInputResourceInputProperties;
  readonly application_fee_amount?: number;
  readonly automatic_payment_methods?: StripePaymentIntentPropsSchemaInputResourceInputProperties_1;
  readonly capture_method?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives;
  readonly confirm?: boolean;
  readonly confirmation_method?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives_1;
  readonly confirmation_token?: string;
  readonly currency: string;
  readonly customer?: string;
  readonly customer_account?: string;
  readonly description?: string;
  readonly error_on_requires_action?: boolean;
  readonly excluded_payment_method_types?: StripePaymentIntentPropsSchemaInputResourceInputItems_1;
  readonly expand?: StripePaymentIntentPropsSchemaInputResourceInputItems_2;
  readonly hooks?: StripePaymentIntentPropsSchemaInputResourceInputProperties_2;
  readonly mandate?: string;
  readonly mandate_data?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives_2;
  readonly metadata?: StripePaymentIntentPropsSchemaInputResourceInputProperties_3;
  readonly off_session?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives_3;
  readonly on_behalf_of?: string;
  readonly payment_details?: StripePaymentIntentPropsSchemaInputResourceInputProperties_4;
  readonly payment_method?: string;
  readonly payment_method_configuration?: string;
  readonly payment_method_data?: StripePaymentIntentPropsSchemaInputResourceInputProperties_5;
  readonly payment_method_options?: StripePaymentIntentPropsSchemaInputResourceInputProperties_6;
  readonly radar_options?: StripePaymentIntentPropsSchemaInputResourceInputProperties_7;
  readonly receipt_email?: string;
  readonly return_url?: string;
  readonly setup_future_usage?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives_4;
  readonly shipping?: StripePaymentIntentPropsSchemaInputResourceInputProperties_8;
  readonly statement_descriptor?: string;
  readonly statement_descriptor_suffix?: string;
  readonly transfer_data?: {
    readonly amount?: number;
    readonly description?: string;
    readonly destination: string;
    readonly metadata?: StripePaymentIntentPropsSchemaInputResourceInputAlternatives_5;
    readonly payment_data?: StripePaymentIntentPropsSchemaInputResourceInputProperties_9;
  } & { readonly [x: string]: Schema.Json };
  readonly transfer_group?: string;
  readonly use_stripe_sdk?: boolean;
};

export const StripePaymentIntentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "payment-intent",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/PaymentIntentId"],
  });
export const StripePaymentIntentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    allowed_payment_method_types: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputItems,
    ),
    amount: Schema.Number.annotate({
      description:
        "Amount intended to be collected by this PaymentIntent. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    amount_details: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties,
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
    ),
    automatic_payment_methods: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_1,
    ),
    capture_method: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputAlternatives,
    ),
    confirm: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to attempt to [confirm this PaymentIntent](https://docs.stripe.com/api/payment_intents/confirm) immediately. This parameter defaults to `false`. When creating and confirming a PaymentIntent at the same time, you can also provide the parameters available in the [Confirm API](https://docs.stripe.com/api/payment_intents/confirm).",
      }),
    ),
    confirmation_method: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputAlternatives_1,
    ),
    confirmation_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the ConfirmationToken used to confirm this PaymentIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
    }),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Customer this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Customers cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Customer after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Customer instead.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Accounts cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Account after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Account instead.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ),
    error_on_requires_action: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to fail the payment attempt if the PaymentIntent transitions into `requires_action`. Use this parameter for simpler integrations that don't handle customer actions, such as [saving cards without authentication](https://docs.stripe.com/payments/save-card-without-authentication). This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }),
    ),
    excluded_payment_method_types: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputItems_1,
    ),
    expand: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputItems_2,
    ),
    hooks: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_2,
    ),
    mandate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the mandate that's used for this payment. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    mandate_data: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputAlternatives_2,
    ),
    metadata: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_3,
    ),
    off_session: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputAlternatives_3,
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Stripe account ID that these funds are intended for. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      }),
    ),
    payment_details: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_4,
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a PaymentMethod to attach to this PaymentIntent.\n\nIf you omit this parameter with `confirm=true`, `customer.default_source` attaches as this PaymentIntent's payment instrument to improve migration for users of the Charges API. We recommend that you explicitly provide the `payment_method` moving forward.\nIf the payment method is attached to a Customer, you must also provide the ID of that Customer as the [customer](https://docs.stripe.com/api#create_payment_intent-customer) parameter of this PaymentIntent.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this PaymentIntent.",
      }).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    payment_method_data: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_5,
    ),
    payment_method_options: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_6,
    ),
    radar_options: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_7,
    ),
    receipt_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Email address to send the receipt to. If you specify `receipt_email` for a payment in live mode, you send a receipt regardless of your [email settings](https://dashboard.stripe.com/account/emails).",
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
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
    ),
    setup_future_usage: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputAlternatives_4,
    ),
    shipping: Schema.optionalKey(
      StripePaymentIntentPropsSchemaInputResourceInputProperties_8,
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nSetting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
      }).check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      ),
    ),
    statement_descriptor_suffix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. A suffix longer than 22 characters returns an error. If a valid suffix makes the complete statement descriptor longer than 22 characters, Stripe truncates the descriptor instead of returning an error. Learn how to [fit the suffix in the complete descriptor](https://docs.stripe.com/get-started/account/statement-descriptors#suffix-length).",
      }).check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      ),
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
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          destination: Schema.String,
          metadata: Schema.optionalKey(
            StripePaymentIntentPropsSchemaInputResourceInputAlternatives_5,
          ),
          payment_data: Schema.optionalKey(
            StripePaymentIntentPropsSchemaInputResourceInputProperties_9,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "transfer_data_creation_params",
        description:
          "The parameters that you can use to automatically create a Transfer.\nLearn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      }),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies the resulting payment as part of a group. Learn more about the [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers).",
      }),
    ),
    use_stripe_sdk: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
      }),
    ),
  }),
  StripePaymentIntentResourceSchema,
);
