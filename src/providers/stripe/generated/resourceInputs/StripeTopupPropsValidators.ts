// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeTopupPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeTopupPropsSchemaInputResourceInputAlternatives =
  | { readonly [x: string]: string }
  | "";
export type StripeTopupPropsSchemaInputResourceInputProperties = {
  readonly us_bank_account?: { readonly network: "ach" } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };

export const StripeTopupPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeTopupPropsSchemaInputResourceInputAlternatives =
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
export const StripeTopupPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      us_bank_account: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ network: Schema.Literal("ach") }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "us_bank_account_param" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "payment_method_options_param",
    description: "Payment method-specific configuration for this top-up.",
  });
