// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripePricePropsSchemaInputResourceInputAlternatives =
  | "per_unit"
  | "tiered";
export type StripePricePropsSchemaInputResourceInputProperties = {
  readonly [x: string]: {
    readonly custom_unit_amount?: {
      readonly enabled: boolean;
      readonly maximum?: number;
      readonly minimum?: number;
      readonly preset?: number;
    } & { readonly [x: string]: Schema.Json };
    readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
    readonly tiers?: globalThis.ReadonlyArray<
      {
        readonly flat_amount?: number;
        readonly flat_amount_decimal?: string;
        readonly unit_amount?: number;
        readonly unit_amount_decimal?: string;
        readonly up_to: "inf" | number;
      } & { readonly [x: string]: Schema.Json }
    >;
    readonly unit_amount?: number;
    readonly unit_amount_decimal?: string;
  } & { readonly [x: string]: Schema.Json };
};
export type StripePricePropsSchemaInputResourceInputProperties_1 = {
  readonly enabled: boolean;
  readonly maximum?: number;
  readonly minimum?: number;
  readonly preset?: number;
} & { readonly [x: string]: Schema.Json };
export type StripePricePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripePricePropsSchemaInputResourceInputProperties_2 = {
  readonly [x: string]: string;
};
export type StripePricePropsSchemaInputResourceInputProperties_3 = {
  readonly active?: boolean;
  readonly id?: string;
  readonly metadata?: { readonly [x: string]: string };
  readonly name: string;
  readonly statement_descriptor?: string;
  readonly tax_code?: string;
  readonly tax_details?: {
    readonly performance_location?: string;
    readonly tax_code?: string | "";
  } & { readonly [x: string]: Schema.Json };
  readonly unit_label?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePricePropsSchemaInputResourceInputProperties_4 = {
  readonly interval: "day" | "month" | "week" | "year";
  readonly interval_count?: number;
  readonly meter?: string;
  readonly usage_type?: "licensed" | "metered";
} & { readonly [x: string]: Schema.Json };
export type StripePricePropsSchemaInputResourceInputAlternatives_1 =
  | "exclusive"
  | "inclusive"
  | "unspecified";
export type StripePricePropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly flat_amount?: number;
      readonly flat_amount_decimal?: string;
      readonly unit_amount?: number;
      readonly unit_amount_decimal?: string;
      readonly up_to: "inf" | number;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripePricePropsSchemaInputResourceInputAlternatives_2 =
  | "graduated"
  | "volume";
export type StripePricePropsSchemaInputResourceInputProperties_5 = {
  readonly divide_by: number;
  readonly round: "down" | "up";
} & { readonly [x: string]: Schema.Json };

export const StripePricePropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["per_unit", "tiered"]).annotate({
    description:
      "Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.",
  });
export const StripePricePropsSchemaInputResourceInputProperties = Schema.Record(
  Schema.String,
  Schema.StructWithRest(
    Schema.Struct({
      custom_unit_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            maximum: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            minimum: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            preset: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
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
        ).annotate({ title: "custom_unit_amount" }),
      ),
      tax_behavior: Schema.optionalKey(
        Schema.Literals(["exclusive", "inclusive", "unspecified"]),
      ),
      tiers: Schema.optionalKey(
        Schema.Array(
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
        ),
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
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "currency_option" }),
)
  .annotate({
    description:
      "Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).",
  })
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  );
export const StripePricePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      maximum: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(999999999999).annotate({
            expected: "a value less than or equal to 999999999999",
          }),
        ),
      ),
      minimum: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(999999999999).annotate({
            expected: "a value less than or equal to 999999999999",
          }),
        ),
      ),
      preset: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(999999999999).annotate({
            expected: "a value less than or equal to 999999999999",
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
  ).annotate({
    title: "custom_unit_amount",
    description:
      "When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.",
  });
export const StripePricePropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripePricePropsSchemaInputResourceInputProperties_2 =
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
export const StripePricePropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({
      active: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isMaxCodePoints(500).annotate({
              expected: "a string with at most 500 code points",
            }),
          ),
        ),
      ),
      name: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
          }),
        ),
      ),
      tax_code: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      tax_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            performance_location: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
            ),
            tax_code: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Literal("")]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "tax_details" }),
      ),
      unit_label: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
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
  ).annotate({
    title: "inline_product_params",
    description:
      "These fields can be used to create a new product that this price will belong to.",
  });
export const StripePricePropsSchemaInputResourceInputProperties_4 =
  Schema.StructWithRest(
    Schema.Struct({
      interval: Schema.Literals(["day", "month", "week", "year"]),
      interval_count: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      meter: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      usage_type: Schema.optionalKey(Schema.Literals(["licensed", "metered"])),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "recurring",
    description:
      "The recurring components of a price such as `interval` and `usage_type`.",
  });
export const StripePricePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["exclusive", "inclusive", "unspecified"]).annotate({
    description:
      "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
  });
export const StripePricePropsSchemaInputResourceInputItems_1 = Schema.Array(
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
export const StripePricePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["graduated", "volume"]).annotate({
    description:
      "Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price, in `graduated` tiering pricing can successively change as the quantity grows.",
  });
export const StripePricePropsSchemaInputResourceInputProperties_5 =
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
