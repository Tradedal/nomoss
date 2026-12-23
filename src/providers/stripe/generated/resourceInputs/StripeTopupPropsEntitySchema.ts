// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeTopupResourceSchema } from "./StripeTopupPropsSchema.js";
import {
  StripeTopupPropsSchemaInputResourceInputAlternatives,
  StripeTopupPropsSchemaInputResourceInputItems,
  StripeTopupPropsSchemaInputResourceInputProperties,
} from "./StripeTopupPropsValidators.js";

export type StripeTopupPropsEntity = {
  readonly amount: number;
  readonly currency: string;
  readonly description?: string;
  readonly expand?: StripeTopupPropsSchemaInputResourceInputItems;
  readonly metadata?: StripeTopupPropsSchemaInputResourceInputAlternatives;
  readonly payment_method?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;
  readonly payment_method_options?: StripeTopupPropsSchemaInputResourceInputProperties;
  readonly source?: string;
  readonly statement_descriptor?: string;
  readonly transfer_group?: string;
};

export const StripeTopupPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.Number.annotate({
      description: "A positive integer representing how much to transfer.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    expand: Schema.optionalKey(StripeTopupPropsSchemaInputResourceInputItems),
    metadata: Schema.optionalKey(
      StripeTopupPropsSchemaInputResourceInputAlternatives,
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
    payment_method_options: Schema.optionalKey(
      StripeTopupPropsSchemaInputResourceInputProperties,
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a source to transfer funds from. For most users, this should be left unspecified which will use the bank account that was set up in the dashboard for the specified currency. While testing, this can be a test bank token (see [Testing Top-ups](https://docs.stripe.com/connect/testing#testing-top-ups)).",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Extra information about a top-up for the source's bank statement. Limited to 15 ASCII characters.",
      }).check(
        Schema.isMaxCodePoints(15).annotate({
          expected: "a string with at most 15 code points",
        }),
      ),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description: "A string that identifies this top-up as part of a group.",
      }),
    ),
  }),
  StripeTopupResourceSchema,
);
