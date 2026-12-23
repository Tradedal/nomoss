// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeRefundPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeRefundPropsSchemaInputResourceInputAlternatives =
  | { readonly [x: string]: string }
  | "";
export type StripeRefundPropsSchemaInputResourceInputAlternatives_1 =
  | "duplicate"
  | "fraudulent"
  | "requested_by_customer";

export const StripeRefundPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeRefundPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeRefundPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals([
    "duplicate",
    "fraudulent",
    "requested_by_customer",
  ]).annotate({
    description:
      "String indicating the reason for the refund. If set, possible values are `duplicate`, `fraudulent`, and `requested_by_customer`. If you believe the charge to be fraudulent, specifying `fraudulent` as the reason will add the associated card and email to your [block lists](https://docs.stripe.com/radar/lists), and will also help us improve our fraud detection algorithms.",
  });
