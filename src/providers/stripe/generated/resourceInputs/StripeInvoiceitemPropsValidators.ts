// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeInvoiceitemPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeInvoiceitemPropsSchemaInputResourceInputAlternatives =
  | { readonly [x: string]: string }
  | "";
export type StripeInvoiceitemPropsSchemaInputResourceInputProperties = {
  readonly end: number;
  readonly start: number;
} & { readonly [x: string]: Schema.Json };
export type StripeInvoiceitemPropsSchemaInputResourceInputProperties_1 = {
  readonly currency: string;
  readonly product: string;
  readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
  readonly unit_amount?: number;
  readonly unit_amount_decimal?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeInvoiceitemPropsSchemaInputResourceInputProperties_2 = {
  readonly price?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_1 =
  | "exclusive"
  | "inclusive"
  | "unspecified";
export type StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_2 =
  | string
  | "";
export type StripeInvoiceitemPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<string>;
export type StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;

export const StripeInvoiceitemPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeInvoiceitemPropsSchemaInputResourceInputAlternatives =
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
export const StripeInvoiceitemPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      end: Schema.Number.annotate({ format: "unix-time" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      start: Schema.Number.annotate({ format: "unix-time" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "period",
    description:
      "The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      currency: Schema.String.annotate({ format: "currency" }),
      product: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      tax_behavior: Schema.optionalKey(
        Schema.Literals(["exclusive", "inclusive", "unspecified"]),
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
  ).annotate({
    title: "one_time_price_data",
    description:
      "Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      price: Schema.optionalKey(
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
  ).annotate({
    title: "pricing_param",
    description: "The pricing information for the invoice item.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["exclusive", "inclusive", "unspecified"]).annotate({
    description:
      "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([Schema.String, Schema.Literal("")]).annotate({
    description: "A [tax code](https://docs.stripe.com/tax/tax-categories) ID.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description:
      "The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.",
  });
export const StripeInvoiceitemPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
