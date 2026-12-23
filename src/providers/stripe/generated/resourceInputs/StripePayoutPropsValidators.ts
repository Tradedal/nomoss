// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripePayoutPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripePayoutPropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripePayoutPropsSchemaInputResourceInputAlternatives =
  | "instant"
  | "standard";
export type StripePayoutPropsSchemaInputResourceInputAlternatives_1 =
  | "bank_account"
  | "card"
  | "fpx";

export const StripePayoutPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripePayoutPropsSchemaInputResourceInputProperties =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripePayoutPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["instant", "standard"]).annotate({
    description:
      "The method used to send this payout, which is `standard` or `instant`. We support `instant` for payouts to debit cards and bank accounts in certain countries. Learn more about [bank support for Instant Payouts](https://stripe.com/docs/payouts/instant-payouts-banks).",
  });
export const StripePayoutPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["bank_account", "card", "fpx"]).annotate({
    description:
      "The balance type of your Stripe balance to draw this payout from. Balances for different payment sources are kept separately. You can find the amounts with the Balances API. One of `bank_account`, `card`, or `fpx`.",
  });
