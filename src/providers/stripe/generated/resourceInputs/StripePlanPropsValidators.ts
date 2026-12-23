// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripePlanPropsSchemaInputResourceInputAlternatives =
  | "per_unit"
  | "tiered";
export type StripePlanPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripePlanPropsSchemaInputResourceInputAlternatives_1 =
  | "day"
  | "month"
  | "week"
  | "year";
export type StripePlanPropsSchemaInputResourceInputAlternatives_2 =
  | { readonly [x: string]: string }
  | "";
export type StripePlanPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly flat_amount?: number;
      readonly flat_amount_decimal?: string;
      readonly unit_amount?: number;
      readonly unit_amount_decimal?: string;
      readonly up_to: "inf" | number;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripePlanPropsSchemaInputResourceInputAlternatives_3 =
  | "graduated"
  | "volume";
export type StripePlanPropsSchemaInputResourceInputProperties = {
  readonly divide_by: number;
  readonly round: "down" | "up";
} & { readonly [x: string]: Schema.Json };
export type StripePlanPropsSchemaInputResourceInputAlternatives_4 =
  | "licensed"
  | "metered";

export const StripePlanPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["per_unit", "tiered"]).annotate({
    description:
      "Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `amount`) will be charged per unit in `quantity` (for plans with `usage_type=licensed`), or per unit of total usage (for plans with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.",
  });
export const StripePlanPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripePlanPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["day", "month", "week", "year"]).annotate({
    description:
      "Specifies billing frequency. Either `day`, `week`, `month` or `year`.",
  });
export const StripePlanPropsSchemaInputResourceInputAlternatives_2 =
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
export const StripePlanPropsSchemaInputResourceInputItems_1 = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      flat_amount: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
      ),
      flat_amount_decimal: Schema.optionalKey(
        Schema.String.annotate({ format: "decimal" }),
      ),
      unit_amount: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(99999999999999).annotate({
            expected: "a value less than or equal to 99999999999999",
          }),
        ),
      ),
      unit_amount_decimal: Schema.optionalKey(
        Schema.String.annotate({ format: "decimal" }),
      ),
      up_to: Schema.Union([
        Schema.Literal("inf"),
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "tier" }),
).annotate({
  description:
    "Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.",
});
export const StripePlanPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals(["graduated", "volume"]).annotate({
    description:
      "Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price, in `graduated` tiering pricing can successively change as the quantity grows.",
  });
export const StripePlanPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      divide_by: Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
      round: Schema.Literals(["down", "up"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "transform_usage_param",
    description:
      "Apply a transformation to the reported usage or set quantity before computing the billed price. Cannot be combined with `tiers`.",
  });
export const StripePlanPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Literals(["licensed", "metered"]).annotate({
    description:
      "Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` bills the total usage reported for the period, such as meter events sent to the [meter](https://docs.stripe.com/api/billing/meter) attached to the price. Defaults to `licensed`.",
  });
