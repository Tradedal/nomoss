// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripePayoutResourceSchema } from "./StripePayoutPropsSchema.js";
import {
  StripePayoutPropsSchemaInputResourceInputAlternatives,
  StripePayoutPropsSchemaInputResourceInputAlternatives_1,
  StripePayoutPropsSchemaInputResourceInputItems,
  StripePayoutPropsSchemaInputResourceInputProperties,
} from "./StripePayoutPropsValidators.js";

export type StripePayoutPropsEntity = {
  readonly amount: number;
  readonly currency: string;
  readonly description?: string;
  readonly destination?:
    | ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "bank-account";
      }>
    | ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "card";
      }>;
  readonly expand?: StripePayoutPropsSchemaInputResourceInputItems;
  readonly metadata?: StripePayoutPropsSchemaInputResourceInputProperties;
  readonly method?: StripePayoutPropsSchemaInputResourceInputAlternatives;
  readonly payout_method?: string;
  readonly source_type?: StripePayoutPropsSchemaInputResourceInputAlternatives_1;
  readonly statement_descriptor?: string;
};

export const StripePayoutPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: Schema.Number.annotate({
      description:
        "A positive integer in cents representing how much to pay out.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(99999999999999).annotate({
          expected: "a value less than or equal to 99999999999999",
        }),
      ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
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
    destination: Schema.optionalKey(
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
        ]),
      ]),
    ),
    expand: Schema.optionalKey(StripePayoutPropsSchemaInputResourceInputItems),
    metadata: Schema.optionalKey(
      StripePayoutPropsSchemaInputResourceInputProperties,
    ),
    method: Schema.optionalKey(
      StripePayoutPropsSchemaInputResourceInputAlternatives,
    ),
    payout_method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of a v2 FinancialAccount to send funds to.",
      }),
    ),
    source_type: Schema.optionalKey(
      StripePayoutPropsSchemaInputResourceInputAlternatives_1,
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that displays on the recipient's bank or card statement (up to 22 characters). A `statement_descriptor` that's longer than 22 characters return an error. Most banks truncate this information and display it inconsistently. Some banks might not display it at all. For US ACH payouts, this maps to the ACH Company Entry Description field, which the NACHA standard limits to 10 characters. Stripe truncates descriptors longer than 10 characters for US ACH payouts.",
      }).check(
        Schema.isMaxCodePoints(22).annotate({
          expected: "a string with at most 22 code points",
        }),
      ),
    ),
  }),
  StripePayoutResourceSchema,
);
