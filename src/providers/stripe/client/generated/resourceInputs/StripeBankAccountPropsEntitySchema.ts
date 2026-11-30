// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "../../../../../core/resource/model.js";
import { StripeBankAccountResourceSchema } from "./StripeBankAccountPropsSchema.js";
import {
  StripeBankAccountPropsSchemaInputResourceInputAlternatives,
  StripeBankAccountPropsSchemaInputResourceInputItems,
  StripeBankAccountPropsSchemaInputResourceInputProperties,
} from "./StripeBankAccountPropsValidators.js";

export type StripeBankAccountPropsEntity = {
  readonly bank_account?: StripeBankAccountPropsSchemaInputResourceInputAlternatives;
  readonly default_for_currency?: boolean;
  readonly expand?: StripeBankAccountPropsSchemaInputResourceInputItems;
  readonly external_account?: string;
  readonly metadata?: StripeBankAccountPropsSchemaInputResourceInputProperties;
  readonly account: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
};

export const StripeBankAccountPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    bank_account: Schema.optionalKey(
      StripeBankAccountPropsSchemaInputResourceInputAlternatives,
    ),
    default_for_currency: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When set to true, or if this is the first external account added in this currency, this account becomes the default external account for its currency.",
      }),
    ),
    expand: Schema.optionalKey(
      StripeBankAccountPropsSchemaInputResourceInputItems,
    ),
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
      StripeBankAccountPropsSchemaInputResourceInputProperties,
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
  StripeBankAccountResourceSchema,
);
