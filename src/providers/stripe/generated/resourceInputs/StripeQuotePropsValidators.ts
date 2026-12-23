// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeQuotePropsSchemaInputResourceInputAlternatives = number | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_1 =
  | number
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_2 =
  | "account"
  | "self";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_3 =
  | "charge_automatically"
  | "send_invoice";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_4 =
  | string
  | "";
export type StripeQuotePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeQuotePropsSchemaInputResourceInputAlternatives_5 =
  | string
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_6 =
  | string
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_7 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_8 =
  | string
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_9 =
  | string
  | "";
export type StripeQuotePropsSchemaInputResourceInputAlternatives_10 =
  | "account"
  | "self";
export type StripeQuotePropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<
    {
      readonly discounts?:
        | globalThis.ReadonlyArray<
            {
              readonly coupon?: string;
              readonly discount?: string;
              readonly promotion_code?: string;
            } & { readonly [x: string]: Schema.Json }
          >
        | "";
      readonly price?: string;
      readonly price_data?: {
        readonly currency: string;
        readonly product: string;
        readonly recurring?: {
          readonly interval: "day" | "month" | "week" | "year";
          readonly interval_count?: number;
        } & { readonly [x: string]: Schema.Json };
        readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
        readonly unit_amount?: number;
        readonly unit_amount_decimal?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly quantity?: number;
      readonly tax_rates?: globalThis.ReadonlyArray<string> | "";
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripeQuotePropsSchemaInputResourceInputProperties = {
  readonly [x: string]: string;
};
export type StripeQuotePropsSchemaInputResourceInputProperties_1 = {
  readonly billing_mode?: {
    readonly flexible?: {
      readonly proration_discounts?: "included" | "itemized";
    } & { readonly [x: string]: Schema.Json };
    readonly type: "classic" | "flexible";
  } & { readonly [x: string]: Schema.Json };
  readonly description?: string;
  readonly effective_date?: "current_period_end" | number | "";
  readonly metadata?: { readonly [x: string]: string };
  readonly trial_period_days?: number | "";
} & { readonly [x: string]: Schema.Json };
export type StripeQuotePropsSchemaInputResourceInputAlternatives_11 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeQuotePropsSchemaInputResourceInputProperties_2 = {
  readonly account?: StripeQuotePropsSchemaInputResourceInputAlternatives_11;
  readonly type: StripeQuotePropsSchemaInputResourceInputAlternatives_2;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeQuotePropsSchemaInputResourceInputAlternatives_11;
};
export type StripeQuotePropsSchemaInputResourceInputAlternatives_12 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "promotion-code";
  }>;
export type StripeQuotePropsSchemaInputResourceInputAlternatives_13 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "quote";
  }>;
export type StripeQuotePropsSchemaInputResourceInputAlternatives_14 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeQuotePropsSchemaInputResourceInputProperties_3 = {
  readonly account?: StripeQuotePropsSchemaInputResourceInputAlternatives_14;
  readonly type: StripeQuotePropsSchemaInputResourceInputAlternatives_10;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeQuotePropsSchemaInputResourceInputAlternatives_14;
};
export type StripeQuotePropsSchemaInputResourceInputAlternatives_15 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;

export const StripeQuotePropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. There cannot be any line items with recurring prices when using this field.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["account", "self"]);
export const StripeQuotePropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals(["charge_automatically", "send_invoice"]).annotate({
    description:
      "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or at invoice finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A description that will be displayed on the quote PDF. If no value is passed, the default description configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
  });
export const StripeQuotePropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeQuotePropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A footer that will be displayed on the quote PDF. If no value is passed, the default footer configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A header that will be displayed on the quote PDF. If no value is passed, the default header configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_7 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isMaxCodePoints(40).annotate({
              expected: "a string with at most 40 code points",
            }),
          ),
          value: Schema.String.check(
            Schema.isMaxCodePoints(140).annotate({
              expected: "a string with at most 140 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "custom_field_params" }),
    ).check(
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeQuotePropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeQuotePropsSchemaInputResourceInputAlternatives_9 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripeQuotePropsSchemaInputResourceInputAlternatives_10 =
  Schema.Literals(["account", "self"]);
export const StripeQuotePropsSchemaInputResourceInputItems_1 = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      discounts: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                coupon: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                discount: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                ),
                promotion_code: Schema.optionalKey(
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
            ).annotate({ title: "discounts_data_param" }),
          ).check(
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      price: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      price_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            currency: Schema.String.annotate({ format: "currency" }),
            product: Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
            recurring: Schema.optionalKey(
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
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "recurring_adhoc" }),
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
        ).annotate({ title: "price_data" }),
      ),
      quantity: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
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
  ).annotate({ title: "line_item_create_params" }),
).annotate({
  description:
    "A list of line items the customer is being quoted for. Each line item includes information about the product, the quantity, and the resulting cost.",
});
export const StripeQuotePropsSchemaInputResourceInputProperties = Schema.Record(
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
export const StripeQuotePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      billing_mode: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            flexible: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  proration_discounts: Schema.optionalKey(
                    Schema.Literals(["included", "itemized"]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "flexible_params" }),
            ),
            type: Schema.Literals(["classic", "flexible"]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "billing_mode" }),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        ),
      ),
      effective_date: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("current_period_end"),
          Schema.Number.annotate({ format: "unix-time" })
            .check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          Schema.Literal(""),
        ]),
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
      trial_period_days: Schema.optionalKey(
        Schema.Union([Schema.Int, Schema.Literal("")]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "subscription_data_create_params",
    description:
      "When creating a subscription or subscription schedule, the specified configuration data will be used. There must be at least one line item with a recurring price for a subscription or subscription schedule to be created. A subscription schedule is created if `subscription_data[effective_date]` is present and in the future, otherwise a subscription is created.",
  });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_11 =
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
export const StripeQuotePropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeQuotePropsSchemaInputResourceInputAlternatives_11,
      ),
      type: StripeQuotePropsSchemaInputResourceInputAlternatives_2,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeQuotePropsSchemaInputResourceInputAlternatives_11,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_12 =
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
export const StripeQuotePropsSchemaInputResourceInputAlternatives_13 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("quote"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["QuoteId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeQuotePropsSchemaInputResourceInputAlternatives_14 =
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
export const StripeQuotePropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeQuotePropsSchemaInputResourceInputAlternatives_14,
      ),
      type: StripeQuotePropsSchemaInputResourceInputAlternatives_10,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeQuotePropsSchemaInputResourceInputAlternatives_14,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeQuotePropsSchemaInputResourceInputAlternatives_15 =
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
