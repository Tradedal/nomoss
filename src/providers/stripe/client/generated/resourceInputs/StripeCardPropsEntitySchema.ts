// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";
import { StripeCardResourceSchema } from "./StripeCardPropsSchema.js";
import {
  StripeCardPropsSchemaInputResourceInputAlternatives,
  StripeCardPropsSchemaInputResourceInputItems,
  StripeCardPropsSchemaInputResourceInputProperties,
} from "./StripeCardPropsValidators.js";

export type StripeCardPropsEntity = {
  readonly bank_account?: StripeCardPropsSchemaInputResourceInputAlternatives;
  readonly default_for_currency?: boolean;
  readonly expand?: StripeCardPropsSchemaInputResourceInputItems;
  readonly external_account?: string;
  readonly metadata?: StripeCardPropsSchemaInputResourceInputProperties;
  readonly account: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
};

export const StripeCardPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    bank_account: Schema.optionalKey(
      StripeCardPropsSchemaInputResourceInputAlternatives,
    ),
    default_for_currency: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When set to true, or if this is the first external account added in this currency, this account becomes the default external account for its currency.",
      }),
    ),
    expand: Schema.optionalKey(StripeCardPropsSchemaInputResourceInputItems),
    external_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A token, like the ones returned by [Stripe.js](https://docs.stripe.com/js) or a dictionary containing a user's external account details (with the options shown below). Please refer to full [documentation](https://stripe.com/docs/api/external_accounts) instead.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    metadata: Schema.optionalKey(
      StripeCardPropsSchemaInputResourceInputProperties,
    ),
    account: Schema.Union([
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
  }),
  StripeCardResourceSchema,
);
