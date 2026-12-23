// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTransferPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeTransferPropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripeTransferPropsSchemaInputResourceInputAlternatives =
  | "bank_account"
  | "card"
  | "fpx";

export const StripeTransferPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeTransferPropsSchemaInputResourceInputProperties =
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
export const StripeTransferPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["bank_account", "card", "fpx"]).annotate({
    description:
      "The source balance to use for this transfer. One of `bank_account`, `card`, or `fpx`. For most users, this will default to `card`.",
  });
