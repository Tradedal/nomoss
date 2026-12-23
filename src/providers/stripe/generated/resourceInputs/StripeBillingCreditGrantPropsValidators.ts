// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripeBillingCreditGrantPropsSchemaInputResourceInputProperties = {
  readonly monetary?: { readonly currency: string; readonly value: number } & {
    readonly [x: string]: Schema.Json;
  };
  readonly type: "monetary";
} & { readonly [x: string]: Schema.Json };
export type StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_1 =
  {
    readonly scope: {
      readonly price_type?: "metered";
      readonly prices?: globalThis.ReadonlyArray<
        { readonly id: string } & { readonly [x: string]: Schema.Json }
      >;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
export type StripeBillingCreditGrantPropsSchemaInputResourceInputAlternatives =
  | "paid"
  | "promotional";
export type StripeBillingCreditGrantPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_2 =
  { readonly [x: string]: string };

export const StripeBillingCreditGrantPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      monetary: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({ format: "currency" }),
            value: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ).check(
              Schema.isLessThanOrEqualTo(999999999999).annotate({
                expected: "a value less than or equal to 999999999999",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "monetary_amount_param" }),
      ),
      type: Schema.Literal("monetary"),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "amount_param",
    description: "Amount of this credit grant.",
  });
export const StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      scope: Schema.StructWithRest(
        Schema.Struct({
          price_type: Schema.optionalKey(Schema.Literal("metered")),
          prices: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "applicable_price_param" }),
            ),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "scope_param" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "applicability_config_param",
    description:
      "Configuration specifying what this credit grant applies to. We currently only support `metered` prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them.",
  });
export const StripeBillingCreditGrantPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["paid", "promotional"]).annotate({
    description:
      "The category of this credit grant. It defaults to `paid` if not specified.",
  });
export const StripeBillingCreditGrantPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeBillingCreditGrantPropsSchemaInputResourceInputProperties_2 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of key-value pairs that you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.",
  });
