// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripeBillingCreditGrantResourceSchema } from "./StripeBillingCreditGrantPropsSchema.js";
import {
  StripeBillingCreditGrantPropsSchemaInputResourceInputAlternatives,
  StripeBillingCreditGrantPropsSchemaInputResourceInputItems,
  StripeBillingCreditGrantPropsSchemaInputResourceInputProperties,
  StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_1,
  StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_2,
} from "./StripeBillingCreditGrantPropsValidators.js";

export type StripeBillingCreditGrantPropsEntity = {
  readonly amount: StripeBillingCreditGrantPropsSchemaInputResourceInputProperties;
  readonly applicability_config: StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_1;
  readonly category?: StripeBillingCreditGrantPropsSchemaInputResourceInputAlternatives;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_account?: string;
  readonly effective_at?: number;
  readonly expand?: StripeBillingCreditGrantPropsSchemaInputResourceInputItems;
  readonly expires_at?: number;
  readonly metadata?: StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_2;
  readonly name?: string;
  readonly priority?: number;
};

export const StripeBillingCreditGrantPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    amount: StripeBillingCreditGrantPropsSchemaInputResourceInputProperties,
    applicability_config:
      StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_1,
    category: Schema.optionalKey(
      StripeBillingCreditGrantPropsSchemaInputResourceInputAlternatives,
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
          "ID of the account representing the customer receiving the billing credits.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    effective_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time when the billing credits become effective-when they're eligible for use. It defaults to the current timestamp if not specified.",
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
      StripeBillingCreditGrantPropsSchemaInputResourceInputItems,
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The time when the billing credits expire. If not specified, the billing credits don't expire.",
        format: "unix-time",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
    metadata: Schema.optionalKey(
      StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_2,
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "A descriptive name shown in the Dashboard.",
      }).check(
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
    ),
    priority: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The desired priority for applying this credit grant. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
  }),
  StripeBillingCreditGrantResourceSchema,
);
