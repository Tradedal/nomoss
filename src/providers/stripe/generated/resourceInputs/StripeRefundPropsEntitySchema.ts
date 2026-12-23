// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeRefundResourceSchema } from "./StripeRefundPropsSchema.js";
import {
  StripeRefundPropsSchemaInputResourceInputAlternatives,
  StripeRefundPropsSchemaInputResourceInputAlternatives_1,
  StripeRefundPropsSchemaInputResourceInputItems,
} from "./StripeRefundPropsValidators.js";

export type StripeRefundPropsEntity = {
  readonly amount?: number;
  readonly charge?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "charge";
  }>;
  readonly currency?: string;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly expand?: StripeRefundPropsSchemaInputResourceInputItems;
  readonly instructions_email?: string;
  readonly metadata?: StripeRefundPropsSchemaInputResourceInputAlternatives;
  readonly origin?: "customer_balance";
  readonly payment_intent?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-intent";
  }>;
  readonly reason?: StripeRefundPropsSchemaInputResourceInputAlternatives_1;
  readonly refund_application_fee?: boolean;
  readonly reverse_transfer?: boolean;
};

export const StripeRefundPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    charge: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("charge"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ChargeId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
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
    expand: Schema.optionalKey(StripeRefundPropsSchemaInputResourceInputItems),
    instructions_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For payment methods without native refund support (e.g., Konbini, PromptPay), use this email from the customer to receive refund instructions.",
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
    metadata: Schema.optionalKey(
      StripeRefundPropsSchemaInputResourceInputAlternatives,
    ),
    origin: Schema.optionalKey(
      Schema.Literal("customer_balance").annotate({
        description: "Origin of the refund",
      }),
    ),
    payment_intent: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("payment-intent"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["PaymentIntentId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    reason: Schema.optionalKey(
      StripeRefundPropsSchemaInputResourceInputAlternatives_1,
    ),
    refund_application_fee: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.",
      }),
    ),
    reverse_transfer: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount).<br><br>A transfer can be reversed only by the application that created the charge.",
      }),
    ),
  }),
  StripeRefundResourceSchema,
);
