// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties =
  {
    readonly footer_body?: string | "";
    readonly footer_title?: string | "";
    readonly header_body?: string | "";
    readonly header_title?: string | "";
  } & { readonly [x: string]: Schema.Json };
export type StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_1 =
  { readonly [x: string]: string };
export type StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_2 =
  { readonly is_default: boolean } & { readonly [x: string]: Schema.Json };

export const StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      footer_body: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      footer_title: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      header_body: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      header_title: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "carrier_text_param",
    description:
      "Hash containing carrier text, for use with physical bundles that support carrier text.",
  });
export const StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_1 =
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
export const StripeIssuingPersonalizationDesignPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(Schema.Struct({ is_default: Schema.Boolean }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    title: "preferences_param",
    description:
      "Information on whether this personalization design is used to create cards when one is not specified.",
  });
