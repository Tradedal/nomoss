// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeSetupIntentResourceSchema } from "./StripeSetupIntentPropsSchema.js";
import {
  StripeSetupIntentPropsSchemaInputResourceInputAlternatives,
  StripeSetupIntentPropsSchemaInputResourceInputAlternatives_1,
  StripeSetupIntentPropsSchemaInputResourceInputItems,
  StripeSetupIntentPropsSchemaInputResourceInputItems_1,
  StripeSetupIntentPropsSchemaInputResourceInputItems_2,
  StripeSetupIntentPropsSchemaInputResourceInputItems_3,
  StripeSetupIntentPropsSchemaInputResourceInputProperties,
  StripeSetupIntentPropsSchemaInputResourceInputProperties_1,
  StripeSetupIntentPropsSchemaInputResourceInputProperties_2,
  StripeSetupIntentPropsSchemaInputResourceInputProperties_3,
  StripeSetupIntentPropsSchemaInputResourceInputProperties_4,
  StripeSetupIntentPropsSchemaInputResourceInputProperties_5,
} from "./StripeSetupIntentPropsValidators.js";

export type StripeSetupIntentPropsEntity = {
  readonly allowed_payment_method_types?: StripeSetupIntentPropsSchemaInputResourceInputItems;
  readonly attach_to_self?: boolean;
  readonly automatic_payment_methods?: StripeSetupIntentPropsSchemaInputResourceInputProperties;
  readonly confirm?: boolean;
  readonly confirmation_token?: string;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly description?: string;
  readonly excluded_payment_method_types?: StripeSetupIntentPropsSchemaInputResourceInputItems_1;
  readonly expand?: StripeSetupIntentPropsSchemaInputResourceInputItems_2;
  readonly flow_directions?: StripeSetupIntentPropsSchemaInputResourceInputItems_3;
  readonly mandate_data?: StripeSetupIntentPropsSchemaInputResourceInputAlternatives;
  readonly metadata?: StripeSetupIntentPropsSchemaInputResourceInputProperties_1;
  readonly on_behalf_of?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
  readonly payment_method?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
  readonly payment_method_configuration?: string;
  readonly payment_method_data?: StripeSetupIntentPropsSchemaInputResourceInputProperties_2;
  readonly payment_method_options?: StripeSetupIntentPropsSchemaInputResourceInputProperties_3;
  readonly radar_options?: StripeSetupIntentPropsSchemaInputResourceInputProperties_4;
  readonly return_url?: string;
  readonly single_use?: StripeSetupIntentPropsSchemaInputResourceInputProperties_5;
  readonly usage?: StripeSetupIntentPropsSchemaInputResourceInputAlternatives_1;
  readonly use_stripe_sdk?: boolean;
};

export const StripeSetupIntentPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    allowed_payment_method_types: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputItems,
    ),
    attach_to_self: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If present, the SetupIntent's payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account’s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
      }),
    ),
    automatic_payment_methods: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties,
    ),
    confirm: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to attempt to confirm this SetupIntent immediately. This parameter defaults to `false`. If a card is the attached payment method, you can provide a `return_url` in case further authentication is necessary.",
      }),
    ),
    confirmation_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the ConfirmationToken used to confirm this SetupIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
          "ID of the Account this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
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
    excluded_payment_method_types: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputItems_1,
    ),
    expand: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputItems_2,
    ),
    flow_directions: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputItems_3,
    ),
    mandate_data: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputAlternatives,
    ),
    metadata: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties_1,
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
    payment_method: Schema.optionalKey(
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
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this SetupIntent.",
      }).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    payment_method_data: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties_2,
    ),
    payment_method_options: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties_3,
    ),
    radar_options: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties_4,
    ),
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. To redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/setup_intents/create#create_setup_intent-confirm).",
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
    single_use: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputProperties_5,
    ),
    usage: Schema.optionalKey(
      StripeSetupIntentPropsSchemaInputResourceInputAlternatives_1,
    ),
    use_stripe_sdk: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
      }),
    ),
  }),
  StripeSetupIntentResourceSchema,
);
