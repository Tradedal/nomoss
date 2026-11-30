// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";
import { StripeThreeDSecureAuthenticationResourceSchema } from "./StripeThreeDSecureAuthenticationPropsSchema.js";
import {
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_1,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_2,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_3,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_4,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputItems,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_1,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_2,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_3,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_4,
  StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_5,
} from "./StripeThreeDSecureAuthenticationPropsValidators.js";

export type StripeThreeDSecureAuthenticationPropsEntity = {
  readonly acquirer_details?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties;
  readonly amount?: number;
  readonly channel: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_1;
  readonly currency?: string;
  readonly directory_server?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives;
  readonly expand?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputItems;
  readonly flow_preference?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_2;
  readonly future_usage?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_3;
  readonly message_category: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_1;
  readonly metadata?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_2;
  readonly payment_method?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
  readonly payment_method_data?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_4;
  readonly reason?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_3;
  readonly shipping_address?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_5;
  readonly submit?: StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_4;
};

export const StripeThreeDSecureAuthenticationPropsEntitySchema =
  annotateResourceSchema(
    Schema.Struct({
      acquirer_details: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties,
      ),
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A non-negative integer representing the amount in the [smallest currency unit](/currencies#zero-decimal). You can't include this parameter if `message_category` is `non_payment_authentication`",
        }).check(Schema.isInt().annotate({ expected: "an integer" })),
      ),
      channel:
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_1,
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
      ),
      directory_server: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives,
      ),
      expand: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputItems,
      ),
      flow_preference: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_2,
      ),
      future_usage: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_3,
      ),
      message_category:
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_1,
      metadata: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_2,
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
      payment_method_data: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_4,
      ),
      reason: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_3,
      ),
      shipping_address: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputProperties_5,
      ),
      submit: Schema.optionalKey(
        StripeThreeDSecureAuthenticationPropsSchemaInputResourceInputAlternatives_4,
      ),
    }),
    StripeThreeDSecureAuthenticationResourceSchema,
  );
