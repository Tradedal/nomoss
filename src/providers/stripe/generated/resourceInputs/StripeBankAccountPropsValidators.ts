// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeBankAccountPropsSchemaInputResourceInputAlternatives =
  | ({
      readonly account_holder_name?: string;
      readonly account_holder_type?: "company" | "individual";
      readonly account_number: string;
      readonly account_type?: "checking" | "futsu" | "savings" | "toza";
      readonly country: string;
      readonly currency?: string;
      readonly documents?: {
        readonly bank_account_ownership_verification?: {
          readonly files?: globalThis.ReadonlyArray<string>;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
      readonly object?: "bank_account";
      readonly routing_number?: string;
    } & { readonly [x: string]: Schema.Json })
  | string;
export type StripeBankAccountPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeBankAccountPropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};

export const StripeBankAccountPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_name: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        account_holder_type: Schema.optionalKey(
          Schema.Literals(["company", "individual"]),
        ),
        account_number: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        account_type: Schema.optionalKey(
          Schema.Literals(["checking", "futsu", "savings", "toza"]),
        ),
        country: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({ format: "currency" }),
        ),
        documents: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              bank_account_ownership_verification: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
                          }),
                        ),
                      ),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "documents_param" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "external_account_documents_param" }),
        ),
        object: Schema.optionalKey(Schema.Literal("bank_account")),
        routing_number: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "external_account_payout_bank_account" }),
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ]).annotate({
    description:
      "Either a token, like the ones returned by [Stripe.js](https://stripe.com/docs/js), or a dictionary containing a user's bank account details.",
  });
export const StripeBankAccountPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeBankAccountPropsSchemaInputResourceInputProperties =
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
