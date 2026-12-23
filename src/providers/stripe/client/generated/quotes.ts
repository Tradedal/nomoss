// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeitem, Stripequote } from "./models/common.js";
import { schemaPattern_32 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetQuotesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    customer: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("accepted"),
        Schema.Literal("canceled"),
        Schema.Literal("draft"),
        Schema.Literal("open"),
      ]),
    ),
    test_clock: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetQuotesInput = typeof GetQuotesInput.Type;
export const PostQuotesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    application_fee_amount: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. There cannot be any line items with recurring prices when using this field.",
      }),
    ),
    application_fee_percent: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description:
          "Settings for automatic tax lookup for this quote and resulting invoices and subscriptions.",
      }),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]).annotate({
        description:
          "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or at invoice finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer for which this quote belongs to. A customer is required before finalizing the quote. Once specified, it cannot be changed.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account for which this quote belongs to. A customer or account is required before finalizing the quote. Once specified, it cannot be changed.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The tax rates that will apply to any line item that does not have `tax_rates` set.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(500)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A description that will be displayed on the quote PDF. If no value is passed, the default description configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
      }),
    ),
    discounts: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              coupon: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              discount: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              promotion_code: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "discounts_data_param" }),
        ).check(Schema.isMaxLength(20)),
        Schema.Literal(""),
      ]).annotate({ description: "The discounts applied to the quote." }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch. If no value is passed, the default expiration date configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    footer: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(500)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A footer that will be displayed on the quote PDF. If no value is passed, the default footer configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
      }),
    ),
    from_quote: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_revision: Schema.optionalKey(Schema.Boolean),
          quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "from_quote_params",
        description:
          "Clone an existing quote. The new quote will be created in `status=draft`. When using this parameter, you cannot specify any other parameters except for `expires_at`.",
      }),
    ),
    header: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(50)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A header that will be displayed on the quote PDF. If no value is passed, the default header configured in your [quote template settings](https://dashboard.stripe.com/settings/billing/quote) will be used.",
      }),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isMaxCodePoints(40)),
                    value: Schema.String.check(Schema.isMaxCodePoints(140)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_field_params" }),
              ).check(Schema.isMaxLength(4)),
              Schema.Literal(""),
            ]),
          ),
          days_until_due: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(1826).annotate({
                expected: "a value less than or equal to 1826",
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(500)),
              Schema.Literal(""),
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          issuer: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "quote_param",
        description:
          "All invoices will be billed using the specified settings.",
      }),
    ),
    line_items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            discounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      coupon: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      discount: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      promotion_code: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "discounts_data_param" }),
                ).check(Schema.isMaxLength(20)),
                Schema.Literal(""),
              ]),
            ),
            price: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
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
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ),
            ),
            tax_rates: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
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
      }),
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
    on_behalf_of: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description: "The account on behalf of which to charge.",
      }),
    ),
    subscription_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          billing_mode: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                flexible: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      proration_discounts: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("included"),
                          Schema.Literal("itemized"),
                        ]),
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
                type: Schema.Union([
                  Schema.Literal("classic"),
                  Schema.Literal("flexible"),
                ]),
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
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ),
          effective_date: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("current_period_end"),
              Schema.Number.annotate({ format: "unix-time" }).check(
                Schema.isInt(),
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
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          trial_period_days: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()),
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
        title: "subscription_data_create_params",
        description:
          "When creating a subscription or subscription schedule, the specified configuration data will be used. There must be at least one line item with a recurring price for a subscription or subscription schedule to be created. A subscription schedule is created if `subscription_data[effective_date]` is present and in the future, otherwise a subscription is created.",
      }),
    ),
    test_clock: Schema.optionalKey(
      Schema.String.annotate({
        description: "ID of the test clock to attach to the quote.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    transfer_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            amount_percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isFinite(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            ),
            destination: Schema.String,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "transfer_data_specs" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The data with which to automatically create a Transfer for each of the invoices.",
      }),
    ),
  }),
);
export type PostQuotesInput = typeof PostQuotesInput.Type;
export const GetQuotesQuoteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetQuotesQuoteInput = typeof GetQuotesQuoteInput.Type;
export const PostQuotesQuoteInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    application_fee_amount: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. There cannot be any line items with recurring prices when using this field.",
      }),
    ),
    application_fee_percent: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          liability: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_tax_param",
        description:
          "Settings for automatic tax lookup for this quote and resulting invoices and subscriptions.",
      }),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]).annotate({
        description:
          "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay invoices at the end of the subscription cycle or at invoice finalization using the default payment method attached to the subscription or customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer for which this quote belongs to. A customer is required before finalizing the quote. Once specified, it cannot be changed.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The account for which this quote belongs to. A customer or account is required before finalizing the quote. Once specified, it cannot be changed.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The tax rates that will apply to any line item that does not have `tax_rates` set.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(500)),
        Schema.Literal(""),
      ]).annotate({
        description: "A description that will be displayed on the quote PDF.",
      }),
    ),
    discounts: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              coupon: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              discount: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              promotion_code: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "discounts_data_param" }),
        ).check(Schema.isMaxLength(20)),
        Schema.Literal(""),
      ]).annotate({ description: "The discounts applied to the quote." }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    footer: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(500)),
        Schema.Literal(""),
      ]).annotate({
        description: "A footer that will be displayed on the quote PDF.",
      }),
    ),
    header: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(50)),
        Schema.Literal(""),
      ]).annotate({
        description: "A header that will be displayed on the quote PDF.",
      }),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isMaxCodePoints(40)),
                    value: Schema.String.check(Schema.isMaxCodePoints(140)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_field_params" }),
              ).check(Schema.isMaxLength(4)),
              Schema.Literal(""),
            ]),
          ),
          days_until_due: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(1826).annotate({
                expected: "a value less than or equal to 1826",
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(500)),
              Schema.Literal(""),
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          issuer: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("account"),
                  Schema.Literal("self"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "quote_param",
        description:
          "All invoices will be billed using the specified settings.",
      }),
    ),
    line_items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            discounts: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      coupon: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      discount: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      promotion_code: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "discounts_data_param" }),
                ).check(Schema.isMaxLength(20)),
                Schema.Literal(""),
              ]),
            ),
            id: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            price: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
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
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ),
            ),
            tax_rates: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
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
        ).annotate({ title: "line_item_update_params" }),
      ).annotate({
        description:
          "A list of line items the customer is being quoted for. Each line item includes information about the product, the quantity, and the resulting cost.",
      }),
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
    on_behalf_of: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description: "The account on behalf of which to charge.",
      }),
    ),
    subscription_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(500)),
              Schema.Literal(""),
            ]),
          ),
          effective_date: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("current_period_end"),
              Schema.Number.annotate({ format: "unix-time" }).check(
                Schema.isInt(),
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
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          trial_period_days: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt()),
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
        title: "subscription_data_update_params",
        description:
          "When creating a subscription or subscription schedule, the specified configuration data will be used. There must be at least one line item with a recurring price for a subscription or subscription schedule to be created. A subscription schedule is created if `subscription_data[effective_date]` is present and in the future, otherwise a subscription is created.",
      }),
    ),
    transfer_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema.isLessThanOrEqualTo(999999999999).annotate({
                  expected: "a value less than or equal to 999999999999",
                }),
              ),
            ),
            amount_percent: Schema.optionalKey(
              Schema.Number.check(
                Schema.isFinite(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            ),
            destination: Schema.String,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "transfer_data_specs" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The data with which to automatically create a Transfer for each of the invoices.",
      }),
    ),
    quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostQuotesQuoteInput = typeof PostQuotesQuoteInput.Type;
export const PostQuotesQuoteAcceptInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostQuotesQuoteAcceptInput = typeof PostQuotesQuoteAcceptInput.Type;
export const PostQuotesQuoteCancelInput = PostQuotesQuoteAcceptInput;
export type PostQuotesQuoteCancelInput = typeof PostQuotesQuoteCancelInput.Type;
export const GetQuotesQuoteComputedUpfrontLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetQuotesQuoteComputedUpfrontLineItemsInput =
  typeof GetQuotesQuoteComputedUpfrontLineItemsInput.Type;
export const PostQuotesQuoteFinalizeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A future timestamp on which the quote will be canceled if in `open` or `draft` status. Measured in seconds since the Unix epoch.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      quote: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostQuotesQuoteFinalizeInput =
  typeof PostQuotesQuoteFinalizeInput.Type;
export const GetQuotesQuoteLineItemsInput =
  GetQuotesQuoteComputedUpfrontLineItemsInput;
export type GetQuotesQuoteLineItemsInput =
  typeof GetQuotesQuoteLineItemsInput.Type;
export const GetQuotesQuoteComputedUpfrontLineItemsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeitem).annotate({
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
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "QuotesResourceListLineItems", description: "" }),
  );
export type GetQuotesQuoteComputedUpfrontLineItemsOutput =
  typeof GetQuotesQuoteComputedUpfrontLineItemsOutput.Type;
export const GetQuotesQuoteLineItemsOutput =
  GetQuotesQuoteComputedUpfrontLineItemsOutput;
export type GetQuotesQuoteLineItemsOutput =
  typeof GetQuotesQuoteLineItemsOutput.Type;
export const GetQuotesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetQuotesError = typeof GetQuotesError.Type;
export const PostQuotesError = GetQuotesError;
export type PostQuotesError = typeof PostQuotesError.Type;
export const GetQuotesQuoteError = GetQuotesError;
export type GetQuotesQuoteError = typeof GetQuotesQuoteError.Type;
export const PostQuotesQuoteError = GetQuotesError;
export type PostQuotesQuoteError = typeof PostQuotesQuoteError.Type;
export const PostQuotesQuoteAcceptError = GetQuotesError;
export type PostQuotesQuoteAcceptError = typeof PostQuotesQuoteAcceptError.Type;
export const PostQuotesQuoteCancelError = GetQuotesError;
export type PostQuotesQuoteCancelError = typeof PostQuotesQuoteCancelError.Type;
export const GetQuotesQuoteComputedUpfrontLineItemsError = GetQuotesError;
export type GetQuotesQuoteComputedUpfrontLineItemsError =
  typeof GetQuotesQuoteComputedUpfrontLineItemsError.Type;
export const PostQuotesQuoteFinalizeError = GetQuotesError;
export type PostQuotesQuoteFinalizeError =
  typeof PostQuotesQuoteFinalizeError.Type;
export const GetQuotesQuoteLineItemsError = GetQuotesError;
export type GetQuotesQuoteLineItemsError =
  typeof GetQuotesQuoteLineItemsError.Type;
export const GetQuotesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripequote),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_32),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "QuotesResourceQuoteList", description: "" }),
);
export type GetQuotesOutput = typeof GetQuotesOutput.Type;
export const PostQuotesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripequote,
);
export type PostQuotesOutput = typeof PostQuotesOutput.Type;
export const GetQuotesQuoteOutput = PostQuotesOutput;
export type GetQuotesQuoteOutput = typeof GetQuotesQuoteOutput.Type;
export const PostQuotesQuoteOutput = PostQuotesOutput;
export type PostQuotesQuoteOutput = typeof PostQuotesQuoteOutput.Type;
export const PostQuotesQuoteAcceptOutput = PostQuotesOutput;
export type PostQuotesQuoteAcceptOutput =
  typeof PostQuotesQuoteAcceptOutput.Type;
export const PostQuotesQuoteCancelOutput = PostQuotesOutput;
export type PostQuotesQuoteCancelOutput =
  typeof PostQuotesQuoteCancelOutput.Type;
export const PostQuotesQuoteFinalizeOutput = PostQuotesOutput;
export type PostQuotesQuoteFinalizeOutput =
  typeof PostQuotesQuoteFinalizeOutput.Type;

/**
 * The GetQuotesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetQuotesOperation: StripeOperation & {
  readonly input: typeof GetQuotesInput;
  readonly output: typeof GetQuotesOutput;
  readonly error: typeof GetQuotesError;
} = {
  name: "GetQuotes",
  method: "GET",
  path: "/v1/quotes",
  pathParameters: [],
  queryParameters: [
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
    "test_clock",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetQuotesInput,
  output: GetQuotesOutput,
  error: GetQuotesError,
};
/**
 * The PostQuotesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostQuotesOperation: StripeOperation & {
  readonly input: typeof PostQuotesInput;
  readonly output: typeof PostQuotesOutput;
  readonly error: typeof PostQuotesError;
} = {
  name: "PostQuotes",
  method: "POST",
  path: "/v1/quotes",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostQuotesInput,
  output: PostQuotesOutput,
  error: PostQuotesError,
};
/**
 * The GetQuotesQuoteOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetQuotesQuoteOperation: StripeOperation & {
  readonly input: typeof GetQuotesQuoteInput;
  readonly output: typeof GetQuotesQuoteOutput;
  readonly error: typeof GetQuotesQuoteError;
} = {
  name: "GetQuotesQuote",
  method: "GET",
  path: "/v1/quotes/{quote}",
  pathParameters: ["quote"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetQuotesQuoteInput,
  output: GetQuotesQuoteOutput,
  error: GetQuotesQuoteError,
};
/**
 * The PostQuotesQuoteOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostQuotesQuoteOperation: StripeOperation & {
  readonly input: typeof PostQuotesQuoteInput;
  readonly output: typeof PostQuotesQuoteOutput;
  readonly error: typeof PostQuotesQuoteError;
} = {
  name: "PostQuotesQuote",
  method: "POST",
  path: "/v1/quotes/{quote}",
  pathParameters: ["quote"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostQuotesQuoteInput,
  output: PostQuotesQuoteOutput,
  error: PostQuotesQuoteError,
};
/**
 * The PostQuotesQuoteAcceptOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostQuotesQuoteAcceptOperation: StripeOperation & {
  readonly input: typeof PostQuotesQuoteAcceptInput;
  readonly output: typeof PostQuotesQuoteAcceptOutput;
  readonly error: typeof PostQuotesQuoteAcceptError;
} = {
  name: "PostQuotesQuoteAccept",
  method: "POST",
  path: "/v1/quotes/{quote}/accept",
  pathParameters: ["quote"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostQuotesQuoteAcceptInput,
  output: PostQuotesQuoteAcceptOutput,
  error: PostQuotesQuoteAcceptError,
};
/**
 * The PostQuotesQuoteCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostQuotesQuoteCancelOperation: StripeOperation & {
  readonly input: typeof PostQuotesQuoteCancelInput;
  readonly output: typeof PostQuotesQuoteCancelOutput;
  readonly error: typeof PostQuotesQuoteCancelError;
} = {
  name: "PostQuotesQuoteCancel",
  method: "POST",
  path: "/v1/quotes/{quote}/cancel",
  pathParameters: ["quote"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostQuotesQuoteCancelInput,
  output: PostQuotesQuoteCancelOutput,
  error: PostQuotesQuoteCancelError,
};
/**
 * The GetQuotesQuoteComputedUpfrontLineItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetQuotesQuoteComputedUpfrontLineItemsOperation: StripeOperation & {
  readonly input: typeof GetQuotesQuoteComputedUpfrontLineItemsInput;
  readonly output: typeof GetQuotesQuoteComputedUpfrontLineItemsOutput;
  readonly error: typeof GetQuotesQuoteComputedUpfrontLineItemsError;
} = {
  name: "GetQuotesQuoteComputedUpfrontLineItems",
  method: "GET",
  path: "/v1/quotes/{quote}/computed_upfront_line_items",
  pathParameters: ["quote"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetQuotesQuoteComputedUpfrontLineItemsInput,
  output: GetQuotesQuoteComputedUpfrontLineItemsOutput,
  error: GetQuotesQuoteComputedUpfrontLineItemsError,
};
/**
 * The PostQuotesQuoteFinalizeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostQuotesQuoteFinalizeOperation: StripeOperation & {
  readonly input: typeof PostQuotesQuoteFinalizeInput;
  readonly output: typeof PostQuotesQuoteFinalizeOutput;
  readonly error: typeof PostQuotesQuoteFinalizeError;
} = {
  name: "PostQuotesQuoteFinalize",
  method: "POST",
  path: "/v1/quotes/{quote}/finalize",
  pathParameters: ["quote"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostQuotesQuoteFinalizeInput,
  output: PostQuotesQuoteFinalizeOutput,
  error: PostQuotesQuoteFinalizeError,
};
/**
 * The GetQuotesQuoteLineItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetQuotesQuoteLineItemsOperation: StripeOperation & {
  readonly input: typeof GetQuotesQuoteLineItemsInput;
  readonly output: typeof GetQuotesQuoteLineItemsOutput;
  readonly error: typeof GetQuotesQuoteLineItemsError;
} = {
  name: "GetQuotesQuoteLineItems",
  method: "GET",
  path: "/v1/quotes/{quote}/line_items",
  pathParameters: ["quote"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetQuotesQuoteLineItemsInput,
  output: GetQuotesQuoteLineItemsOutput,
  error: GetQuotesQuoteLineItemsError,
};
/**
 * The makeQuotesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeQuotesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetQuotes function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetQuotes = Effect.fn("quotes.GetQuotes")(function* (
    input: GetQuotesInput,
  ) {
    const response: GetQuotesOutput = yield* client.invoke(
      GetQuotesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostQuotes function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostQuotes = Effect.fn("quotes.PostQuotes")(function* (
    input: PostQuotesInput,
  ) {
    const response: PostQuotesOutput = yield* client.invoke(
      PostQuotesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetQuotesQuote function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetQuotesQuote = Effect.fn("quotes.GetQuotesQuote")(function* (
    input: GetQuotesQuoteInput,
  ) {
    const response: GetQuotesQuoteOutput = yield* client.invoke(
      GetQuotesQuoteOperation,
      input,
    );
    return response;
  });
  /**
   * The PostQuotesQuote function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostQuotesQuote = Effect.fn("quotes.PostQuotesQuote")(function* (
    input: PostQuotesQuoteInput,
  ) {
    const response: PostQuotesQuoteOutput = yield* client.invoke(
      PostQuotesQuoteOperation,
      input,
    );
    return response;
  });
  /**
   * The PostQuotesQuoteAccept function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostQuotesQuoteAccept = Effect.fn("quotes.PostQuotesQuoteAccept")(
    function* (input: PostQuotesQuoteAcceptInput) {
      const response: PostQuotesQuoteAcceptOutput = yield* client.invoke(
        PostQuotesQuoteAcceptOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostQuotesQuoteCancel function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostQuotesQuoteCancel = Effect.fn("quotes.PostQuotesQuoteCancel")(
    function* (input: PostQuotesQuoteCancelInput) {
      const response: PostQuotesQuoteCancelOutput = yield* client.invoke(
        PostQuotesQuoteCancelOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetQuotesQuoteComputedUpfrontLineItems function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetQuotesQuoteComputedUpfrontLineItems = Effect.fn(
    "quotes.GetQuotesQuoteComputedUpfrontLineItems",
  )(function* (input: GetQuotesQuoteComputedUpfrontLineItemsInput) {
    const response: GetQuotesQuoteComputedUpfrontLineItemsOutput =
      yield* client.invoke(
        GetQuotesQuoteComputedUpfrontLineItemsOperation,
        input,
      );
    return response;
  });
  /**
   * The PostQuotesQuoteFinalize function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostQuotesQuoteFinalize = Effect.fn("quotes.PostQuotesQuoteFinalize")(
    function* (input: PostQuotesQuoteFinalizeInput) {
      const response: PostQuotesQuoteFinalizeOutput = yield* client.invoke(
        PostQuotesQuoteFinalizeOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetQuotesQuoteLineItems function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetQuotesQuoteLineItems = Effect.fn("quotes.GetQuotesQuoteLineItems")(
    function* (input: GetQuotesQuoteLineItemsInput) {
      const response: GetQuotesQuoteLineItemsOutput = yield* client.invoke(
        GetQuotesQuoteLineItemsOperation,
        input,
      );
      return response;
    },
  );
  return {
    GetQuotes,
    PostQuotes,
    GetQuotesQuote,
    PostQuotesQuote,
    PostQuotesQuoteAccept,
    PostQuotesQuoteCancel,
    GetQuotesQuoteComputedUpfrontLineItems,
    PostQuotesQuoteFinalize,
    GetQuotesQuoteLineItems,
  };
});
