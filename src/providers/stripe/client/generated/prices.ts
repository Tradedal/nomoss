// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeprice } from "./models/catalog.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_29 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPricesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
    created: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "range_query_specs" }),
        Schema.Number.check(Schema.isInt()),
      ]),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({ format: "currency" }),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    lookup_keys: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).check(
        Schema.isMaxLength(10),
      ),
    ),
    product: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    recurring: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          interval: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("day"),
              Schema.Literal("month"),
              Schema.Literal("week"),
              Schema.Literal("year"),
            ]),
          ),
          meter: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          usage_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("licensed"),
              Schema.Literal("metered"),
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "all_prices_recurring_params" }),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    type: Schema.optionalKey(
      Schema.Union([Schema.Literal("one_time"), Schema.Literal("recurring")]),
    ),
  }),
);
export type GetPricesInput = typeof GetPricesInput.Type;
export const PostPricesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the price can be used for new purchases. Defaults to `true`.",
      }),
    ),
    billing_scheme: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("per_unit"),
        Schema.Literal("tiered"),
      ]).annotate({
        description:
          "Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.",
      }),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
    }),
    currency_options: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.StructWithRest(
          Schema.Struct({
            custom_unit_amount: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  enabled: Schema.Boolean,
                  maximum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(999999999999).annotate({
                        expected: "a value less than or equal to 999999999999",
                      }),
                    ),
                  ),
                  minimum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(999999999999).annotate({
                        expected: "a value less than or equal to 999999999999",
                      }),
                    ),
                  ),
                  preset: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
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
              Schema.Union([
                Schema.Literal("exclusive"),
                Schema.Literal("inclusive"),
                Schema.Literal("unspecified"),
              ]),
            ),
            tiers: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    flat_amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(99999999999999).annotate({
                          expected:
                            "a value less than or equal to 99999999999999",
                        }),
                      ),
                    ),
                    flat_amount_decimal: Schema.optionalKey(
                      Schema.String.annotate({ format: "decimal" }),
                    ),
                    unit_amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(99999999999999).annotate({
                          expected:
                            "a value less than or equal to 99999999999999",
                        }),
                      ),
                    ),
                    unit_amount_decimal: Schema.optionalKey(
                      Schema.String.annotate({ format: "decimal" }),
                    ),
                    up_to: Schema.Union([
                      Schema.Literal("inf"),
                      Schema.Number.check(
                        Schema.isInt(),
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
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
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
        ),
    ),
    custom_unit_amount: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          maximum: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(999999999999).annotate({
                expected: "a value less than or equal to 999999999999",
              }),
            ),
          ),
          minimum: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(999999999999).annotate({
                expected: "a value less than or equal to 999999999999",
              }),
            ),
          ),
          preset: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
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
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    lookup_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.",
      }).check(Schema.isMaxCodePoints(200)),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description: "A brief description of the price, hidden from customers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    product: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    product_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          statement_descriptor: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(22)),
          ),
          tax_code: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          tax_details: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                performance_location: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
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
            Schema.String.check(Schema.isMaxCodePoints(12)),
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
      }),
    ),
    recurring: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          interval: Schema.Union([
            Schema.Literal("day"),
            Schema.Literal("month"),
            Schema.Literal("week"),
            Schema.Literal("year"),
          ]),
          interval_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ),
          ),
          meter: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          usage_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("licensed"),
              Schema.Literal("metered"),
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
        title: "recurring",
        description:
          "The recurring components of a price such as `interval` and `usage_type`.",
      }),
    ),
    tax_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("exclusive"),
        Schema.Literal("inclusive"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
      }),
    ),
    tiers: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            flat_amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                Schema.isLessThanOrEqualTo(99999999999999).annotate({
                  expected: "a value less than or equal to 99999999999999",
                }),
              ),
            ),
            flat_amount_decimal: Schema.optionalKey(
              Schema.String.annotate({ format: "decimal" }),
            ),
            unit_amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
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
              Schema.Number.check(
                Schema.isInt(),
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
      }),
    ),
    tiers_mode: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("graduated"),
        Schema.Literal("volume"),
      ]).annotate({
        description:
          "Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price, in `graduated` tiering pricing can successively change as the quantity grows.",
      }),
    ),
    transfer_lookup_key: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.",
      }),
    ),
    transform_quantity: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          divide_by: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
          ),
          round: Schema.Union([Schema.Literal("down"), Schema.Literal("up")]),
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
      }),
    ),
    unit_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge. One of `unit_amount`, `unit_amount_decimal`, or `custom_unit_amount` is required, unless `billing_scheme=tiered`.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(99999999999999).annotate({
          expected: "a value less than or equal to 99999999999999",
        }),
      ),
    ),
    unit_amount_decimal: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.",
        format: "decimal",
      }),
    ),
  }),
);
export type PostPricesInput = typeof PostPricesInput.Type;
export const GetPricesSearchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    page: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    query: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetPricesSearchInput = typeof GetPricesSearchInput.Type;
export const GetPricesPriceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    price: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetPricesPriceInput = typeof GetPricesPriceInput.Type;
export const PostPricesPriceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the price can be used for new purchases. Defaults to `true`.",
      }),
    ),
    currency_options: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.StructWithRest(
            Schema.Struct({
              custom_unit_amount: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    enabled: Schema.Boolean,
                    maximum: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(999999999999).annotate({
                          expected:
                            "a value less than or equal to 999999999999",
                        }),
                      ),
                    ),
                    minimum: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(999999999999).annotate({
                          expected:
                            "a value less than or equal to 999999999999",
                        }),
                      ),
                    ),
                    preset: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(999999999999).annotate({
                          expected:
                            "a value less than or equal to 999999999999",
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
                Schema.Union([
                  Schema.Literal("exclusive"),
                  Schema.Literal("inclusive"),
                  Schema.Literal("unspecified"),
                ]),
              ),
              tiers: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      flat_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                          Schema.isLessThanOrEqualTo(99999999999999).annotate({
                            expected:
                              "a value less than or equal to 99999999999999",
                          }),
                        ),
                      ),
                      flat_amount_decimal: Schema.optionalKey(
                        Schema.String.annotate({ format: "decimal" }),
                      ),
                      unit_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                          Schema.isLessThanOrEqualTo(99999999999999).annotate({
                            expected:
                              "a value less than or equal to 99999999999999",
                          }),
                        ),
                      ),
                      unit_amount_decimal: Schema.optionalKey(
                        Schema.String.annotate({ format: "decimal" }),
                      ),
                      up_to: Schema.Union([
                        Schema.Literal("inf"),
                        Schema.Number.check(
                          Schema.isInt(),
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
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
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
        ).check(
          Schema.isMinProperties(1).annotate({
            expected: "a value with at least 1 entry",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    lookup_key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.",
      }).check(Schema.isMaxCodePoints(200)),
    ),
    metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    nickname: Schema.optionalKey(
      Schema.String.annotate({
        description: "A brief description of the price, hidden from customers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    tax_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("exclusive"),
        Schema.Literal("inclusive"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.",
      }),
    ),
    transfer_lookup_key: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.",
      }),
    ),
    price: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostPricesPriceInput = typeof PostPricesPriceInput.Type;
export const GetPricesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeprice).annotate({
        description: "Details about each object.",
      }),
      has_more: Schema.Boolean.annotate({
        description:
          "True if this list has another page of items after this one that can be fetched.",
      }),
      object: Schema.Literal("list").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      }),
      url: Schema.String.annotate({
        description: "The URL where this list can be accessed.",
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_29),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PriceList", description: "" }),
);
export type GetPricesOutput = typeof GetPricesOutput.Type;
export const PostPricesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeprice,
);
export type PostPricesOutput = typeof PostPricesOutput.Type;
export const GetPricesSearchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeprice),
      has_more: Schema.Boolean,
      next_page: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      object: Schema.Literal("search_result").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      total_count: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The total number of objects that match the query, only accurate up to 10,000.",
        }).check(Schema.isInt()),
      ),
      url: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "SearchResult", description: "" }),
);
export type GetPricesSearchOutput = typeof GetPricesSearchOutput.Type;
export const GetPricesPriceOutput = PostPricesOutput;
export type GetPricesPriceOutput = typeof GetPricesPriceOutput.Type;
export const PostPricesPriceOutput = PostPricesOutput;
export type PostPricesPriceOutput = typeof PostPricesPriceOutput.Type;
export const GetPricesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPricesError = typeof GetPricesError.Type;
export const PostPricesError = GetPricesError;
export type PostPricesError = typeof PostPricesError.Type;
export const GetPricesSearchError = GetPricesError;
export type GetPricesSearchError = typeof GetPricesSearchError.Type;
export const GetPricesPriceError = GetPricesError;
export type GetPricesPriceError = typeof GetPricesPriceError.Type;
export const PostPricesPriceError = GetPricesError;
export type PostPricesPriceError = typeof PostPricesPriceError.Type;

/**
 * The GetPricesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPricesOperation: StripeOperation & {
  readonly input: typeof GetPricesInput;
  readonly output: typeof GetPricesOutput;
  readonly error: typeof GetPricesError;
} = {
  name: "GetPrices",
  method: "GET",
  path: "/v1/prices",
  pathParameters: [],
  queryParameters: [
    "active",
    "created",
    "currency",
    "ending_before",
    "expand",
    "limit",
    "lookup_keys",
    "product",
    "recurring",
    "starting_after",
    "type",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPricesInput,
  output: GetPricesOutput,
  error: GetPricesError,
};
/**
 * The PostPricesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPricesOperation: StripeOperation & {
  readonly input: typeof PostPricesInput;
  readonly output: typeof PostPricesOutput;
  readonly error: typeof PostPricesError;
} = {
  name: "PostPrices",
  method: "POST",
  path: "/v1/prices",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPricesInput,
  output: PostPricesOutput,
  error: PostPricesError,
};
/**
 * The GetPricesSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPricesSearchOperation: StripeOperation & {
  readonly input: typeof GetPricesSearchInput;
  readonly output: typeof GetPricesSearchOutput;
  readonly error: typeof GetPricesSearchError;
} = {
  name: "GetPricesSearch",
  method: "GET",
  path: "/v1/prices/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPricesSearchInput,
  output: GetPricesSearchOutput,
  error: GetPricesSearchError,
};
/**
 * The GetPricesPriceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPricesPriceOperation: StripeOperation & {
  readonly input: typeof GetPricesPriceInput;
  readonly output: typeof GetPricesPriceOutput;
  readonly error: typeof GetPricesPriceError;
} = {
  name: "GetPricesPrice",
  method: "GET",
  path: "/v1/prices/{price}",
  pathParameters: ["price"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPricesPriceInput,
  output: GetPricesPriceOutput,
  error: GetPricesPriceError,
};
/**
 * The PostPricesPriceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPricesPriceOperation: StripeOperation & {
  readonly input: typeof PostPricesPriceInput;
  readonly output: typeof PostPricesPriceOutput;
  readonly error: typeof PostPricesPriceError;
} = {
  name: "PostPricesPrice",
  method: "POST",
  path: "/v1/prices/{price}",
  pathParameters: ["price"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPricesPriceInput,
  output: PostPricesPriceOutput,
  error: PostPricesPriceError,
};
/**
 * The makePricesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePricesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetPrices function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPrices = Effect.fn("prices.GetPrices")(function* (
    input: GetPricesInput,
  ) {
    const response: GetPricesOutput = yield* client.invoke(
      GetPricesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPrices function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPrices = Effect.fn("prices.PostPrices")(function* (
    input: PostPricesInput,
  ) {
    const response: PostPricesOutput = yield* client.invoke(
      PostPricesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetPricesSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPricesSearch = Effect.fn("prices.GetPricesSearch")(function* (
    input: GetPricesSearchInput,
  ) {
    const response: GetPricesSearchOutput = yield* client.invoke(
      GetPricesSearchOperation,
      input,
    );
    return response;
  });
  /**
   * The GetPricesPrice function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPricesPrice = Effect.fn("prices.GetPricesPrice")(function* (
    input: GetPricesPriceInput,
  ) {
    const response: GetPricesPriceOutput = yield* client.invoke(
      GetPricesPriceOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPricesPrice function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPricesPrice = Effect.fn("prices.PostPricesPrice")(function* (
    input: PostPricesPriceInput,
  ) {
    const response: PostPricesPriceOutput = yield* client.invoke(
      PostPricesPriceOperation,
      input,
    );
    return response;
  });
  return {
    GetPrices,
    PostPrices,
    GetPricesSearch,
    GetPricesPrice,
    PostPricesPrice,
  };
});
