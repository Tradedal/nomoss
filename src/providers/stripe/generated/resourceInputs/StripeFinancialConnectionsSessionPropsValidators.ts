// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives =
  | "account"
  | "customer";
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties =
  {
    readonly account_subcategories?: globalThis.ReadonlyArray<
      "checking" | "credit_card" | "line_of_credit" | "mortgage" | "savings"
    >;
    readonly country?: string;
    readonly require_payment_method_support?: "all" | "at_least_one" | "none";
  } & { readonly [x: string]: Schema.Json };
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_1 =
  { readonly accounts: number | "" } & { readonly [x: string]: Schema.Json };
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_2 =
  { readonly mode?: "automatic" | "disabled" } & {
    readonly [x: string]: Schema.Json;
  };
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    "balances" | "ownership" | "payment_method" | "transactions"
  >;
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_2 =
  globalThis.ReadonlyArray<"balances" | "ownership" | "transactions">;
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives_1 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives_2 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;

export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["account", "customer"]);
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      account_subcategories: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            "checking",
            "credit_card",
            "line_of_credit",
            "mortgage",
            "savings",
          ]),
        ),
      ),
      country: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      require_payment_method_support: Schema.optionalKey(
        Schema.Literals(["all", "at_least_one", "none"]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "filters_params",
    description: "Filters to restrict the kinds of accounts to collect.",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      accounts: Schema.Union([
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Literal(""),
      ]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "limits_params",
    description: "Settings for configuring Session-specific limits.",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      mode: Schema.optionalKey(Schema.Literals(["automatic", "disabled"])),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "manual_entry_params",
    description: "Customize manual entry behavior",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.Literals([
      "balances",
      "ownership",
      "payment_method",
      "transactions",
    ]),
  ).annotate({
    description:
      "List of data features that you would like to request access to.\n\nPossible values are `balances`, `transactions`, `ownership`, and `payment_method`.",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputItems_2 =
  Schema.Array(
    Schema.Literals(["balances", "ownership", "transactions"]),
  ).annotate({
    description:
      "List of data features that you would like to retrieve upon account creation.",
  });
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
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
  ]);
export const StripeFinancialConnectionsSessionPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("customer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CustomerId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
