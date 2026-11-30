// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";
import { StripeIssuingCardResourceSchema } from "./StripeIssuingCardPropsSchema.js";
import {
  StripeIssuingCardPropsSchemaInputResourceInputAlternatives,
  StripeIssuingCardPropsSchemaInputResourceInputAlternatives_1,
  StripeIssuingCardPropsSchemaInputResourceInputAlternatives_2,
  StripeIssuingCardPropsSchemaInputResourceInputAlternatives_3,
  StripeIssuingCardPropsSchemaInputResourceInputItems,
  StripeIssuingCardPropsSchemaInputResourceInputProperties,
  StripeIssuingCardPropsSchemaInputResourceInputProperties_1,
  StripeIssuingCardPropsSchemaInputResourceInputProperties_2,
  StripeIssuingCardPropsSchemaInputResourceInputProperties_3,
  StripeIssuingCardPropsSchemaInputResourceInputProperties_4,
} from "./StripeIssuingCardPropsValidators.js";

export type StripeIssuingCardPropsEntity = {
  readonly cardholder?: string;
  readonly currency: string;
  readonly exp_month?: number;
  readonly exp_year?: number;
  readonly expand?: StripeIssuingCardPropsSchemaInputResourceInputItems;
  readonly financial_account?: string;
  readonly lifecycle_controls?: StripeIssuingCardPropsSchemaInputResourceInputProperties;
  readonly metadata?: StripeIssuingCardPropsSchemaInputResourceInputProperties_1;
  readonly personalization_design?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "issuing-personalization-design";
  }>;
  readonly pin?: StripeIssuingCardPropsSchemaInputResourceInputProperties_2;
  readonly replacement_for?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "issuing-card";
  }>;
  readonly replacement_reason?: StripeIssuingCardPropsSchemaInputResourceInputAlternatives;
  readonly second_line?: StripeIssuingCardPropsSchemaInputResourceInputAlternatives_1;
  readonly shipping?: StripeIssuingCardPropsSchemaInputResourceInputProperties_3;
  readonly spending_controls?: StripeIssuingCardPropsSchemaInputResourceInputProperties_4;
  readonly status?: StripeIssuingCardPropsSchemaInputResourceInputAlternatives_2;
  readonly type: StripeIssuingCardPropsSchemaInputResourceInputAlternatives_3;
};

export const StripeIssuingCardPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    cardholder: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The [Cardholder](https://docs.stripe.com/api#issuing_cardholder_object) object with which the card will be associated.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    currency: Schema.String.annotate({
      description: "The currency for the card.",
    }),
    exp_month: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The desired expiration month (1-12) for this card if [specifying a custom expiration date](/issuing/cards/virtual/issue-cards?testing-method=with-code#exp-dates).",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    exp_year: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The desired 4-digit expiration year for this card if [specifying a custom expiration date](/issuing/cards/virtual/issue-cards?testing-method=with-code#exp-dates).",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    expand: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputItems,
    ),
    financial_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The new financial account ID the card will be associated with. This field allows a card to be reassigned to a different financial account.",
      }),
    ),
    lifecycle_controls: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputProperties,
    ),
    metadata: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputProperties_1,
    ),
    personalization_design: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("issuing-personalization-design"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["IssuingPersonalizationDesignId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    pin: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputProperties_2,
    ),
    replacement_for: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("issuing-card"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["IssuingCardId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    replacement_reason: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputAlternatives,
    ),
    second_line: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputAlternatives_1,
    ),
    shipping: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputProperties_3,
    ),
    spending_controls: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputProperties_4,
    ),
    status: Schema.optionalKey(
      StripeIssuingCardPropsSchemaInputResourceInputAlternatives_2,
    ),
    type: StripeIssuingCardPropsSchemaInputResourceInputAlternatives_3,
  }),
  StripeIssuingCardResourceSchema,
);
