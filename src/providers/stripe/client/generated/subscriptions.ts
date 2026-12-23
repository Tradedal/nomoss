// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripedeleted_discount, Stripeerror } from "./models/common.js";
import { Stripesubscription } from "./models/subscriptions.js";
import { schemaPattern_41 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "automatic_tax_filter_params" }),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]),
    ),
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
    current_period_end: Schema.optionalKey(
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
    current_period_start: Schema.optionalKey(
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
    price: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("active"),
        Schema.Literal("all"),
        Schema.Literal("canceled"),
        Schema.Literal("ended"),
        Schema.Literal("incomplete"),
        Schema.Literal("incomplete_expired"),
        Schema.Literal("past_due"),
        Schema.Literal("paused"),
        Schema.Literal("trialing"),
        Schema.Literal("unpaid"),
      ]),
    ),
    test_clock: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetSubscriptionsInput = typeof GetSubscriptionsInput.Type;
export const PostSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    add_invoice_items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            discountable: Schema.optionalKey(Schema.Boolean),
            discounts: Schema.optionalKey(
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
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            period: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  end: Schema.StructWithRest(
                    Schema.Struct({
                      timestamp: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      type: Schema.Union([
                        Schema.Literal("min_item_period_end"),
                        Schema.Literal("timestamp"),
                      ]),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "invoice_item_period_end" }),
                  start: Schema.StructWithRest(
                    Schema.Struct({
                      timestamp: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      type: Schema.Union([
                        Schema.Literal("max_item_period_start"),
                        Schema.Literal("now"),
                        Schema.Literal("timestamp"),
                      ]),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "invoice_item_period_start" }),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "invoice_item_period" }),
            ),
            price: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({
                title: "one_time_price_data_with_negative_amounts",
              }),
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
        ).annotate({ title: "add_invoice_item_entry" }),
      )
        .annotate({
          description:
            "A list of prices and quantities that will generate invoice items appended to the next invoice for this subscription. You may pass up to 20 items.",
        })
        .check(Schema.isMaxLength(20)),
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
          "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://docs.stripe.com/connect/subscriptions#collect-fees).",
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
        title: "automatic_tax_config",
        description: "Automatic tax settings for this subscription.",
      }),
    ),
    backdate_start_date: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A past timestamp to backdate the subscription's start date to. If set, the first invoice will contain line items for the timespan between the start date and the current time. Can be combined with trials and the billing cycle anchor.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    billing_cycle_anchor: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A future timestamp in UTC format to anchor the subscription's [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle). The anchor is the reference point that aligns future billing cycle dates. It sets the day of week for `week` intervals, the day of month for `month` and `year` intervals, and the month of year for `year` intervals.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    billing_cycle_anchor_config: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          day_of_month: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(31).annotate({
              expected: "a value less than or equal to 31",
            }),
          ),
          hour: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(23).annotate({
                expected: "a value less than or equal to 23",
              }),
            ),
          ),
          minute: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(59).annotate({
                expected: "a value less than or equal to 59",
              }),
            ),
          ),
          month: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(12).annotate({
                expected: "a value less than or equal to 12",
              }),
            ),
          ),
          second: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
              Schema.isLessThanOrEqualTo(59).annotate({
                expected: "a value less than or equal to 59",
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
        title: "cycle_anchor_config_param",
        description:
          "Mutually exclusive with billing_cycle_anchor and only valid with monthly and yearly price intervals. When provided, the billing_cycle_anchor is set to the next occurrence of the day_of_month at the hour, minute, and second UTC.",
      }),
    ),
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
      ).annotate({
        title: "billing_mode",
        description:
          "Controls how prorations and invoices for subscriptions are calculated and orchestrated.",
      }),
    ),
    billing_schedules: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            applies_to: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    price: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    type: Schema.Literal("price"),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "billing_schedules_applies_to" }),
              ).check(Schema.isMaxLength(20)),
            ),
            bill_until: Schema.StructWithRest(
              Schema.Struct({
                duration: Schema.optionalKey(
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
                  ).annotate({
                    title: "billing_schedules_bill_until_duration",
                  }),
                ),
                timestamp: Schema.optionalKey(
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                ),
                type: Schema.Union([
                  Schema.Literal("duration"),
                  Schema.Literal("timestamp"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "billing_schedules_bill_until" }),
            key: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(200)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "billing_schedules_create_params" }),
      )
        .annotate({
          description:
            "An array of billing schedules, which allow you to bill customers in advance for multiple service periods. Requires flexible billing mode and API version 2026-05-27.dahlia or later. Learn more about [prebilling](https://docs.stripe.com/billing/subscriptions/prebilling).",
        })
        .check(Schema.isMaxLength(20)),
    ),
    billing_thresholds: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            amount_gte: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(50).annotate({
                  expected: "a value greater than or equal to 50",
                }),
                Schema.isLessThanOrEqualTo(99999999999999).annotate({
                  expected: "a value less than or equal to 99999999999999",
                }),
              ),
            ),
            reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "billing_thresholds_param" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. When updating, pass an empty string to remove previously-defined thresholds.",
      }),
    ),
    cancel_at: Schema.optionalKey(
      Schema.Union([
        Schema.Number.annotate({ format: "unix-time" }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Union([
          Schema.Literal("max_billed_until"),
          Schema.Literal("max_period_end"),
          Schema.Literal("min_period_end"),
        ]),
      ]).annotate({
        description:
          "A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.",
      }),
    ),
    cancel_at_period_end: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicate whether this subscription should cancel at the end of the current period (`current_period_end`). Defaults to `false`.",
      }),
    ),
    collection_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("charge_automatically"),
        Schema.Literal("send_invoice"),
      ]).annotate({
        description:
          "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description: "The identifier of the customer to subscribe.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the account representing the customer to subscribe.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    days_until_due: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Number of days a customer has to pay invoices generated by this subscription. Valid only for subscriptions where `collection_method` is set to `send_invoice`.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1826).annotate({
          expected: "a value less than or equal to 1826",
        }),
      ),
    ),
    default_payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If `default_payment_method` is also set, `default_payment_method` will take precedence. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    default_tax_rates: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
      }).check(Schema.isMaxCodePoints(500)),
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
      ]).annotate({
        description:
          "The coupons to redeem into discounts for the subscription. If not specified or empty, inherits the discount from the subscription's customer.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).check(Schema.isMaxLength(100)),
              Schema.Literal(""),
            ]),
          ),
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
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(1500)),
          ),
          footer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
        title: "invoice_settings_param",
        description:
          "All invoices will be billed using the specified settings.",
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            billing_thresholds: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    usage_gte: Schema.Number.check(
                      Schema.isInt(),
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
                ).annotate({ title: "item_billing_thresholds_param" }),
                Schema.Literal(""),
              ]),
            ),
            current_trial: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  trial_offer: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "current_trial_param" }),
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
              ]),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            price: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            price_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.String.annotate({ format: "currency" }),
                  product: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  recurring: Schema.StructWithRest(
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
              ).annotate({ title: "recurring_price_data" }),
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
        ).annotate({ title: "subscription_item_create_params" }),
      )
        .annotate({
          description:
            "A list of up to 20 subscription items, each with an attached price.",
        })
        .check(Schema.isMaxLength(100)),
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
    off_session: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).",
      }),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Literal("")]).annotate({
        description:
          "The account on behalf of which to charge, for each of the subscription's invoices.",
      }),
    ),
    payment_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("allow_incomplete"),
        Schema.Literal("default_incomplete"),
        Schema.Literal("error_if_incomplete"),
        Schema.Literal("pending_if_incomplete"),
      ]).annotate({
        description:
          "Controls how Stripe handles the first invoice when payment is required and `collection_method=charge_automatically`. Subscriptions with `collection_method=send_invoice` are automatically activated regardless of the first Invoice status.",
      }),
    ),
    payment_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          payment_method_options: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                acss_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              transaction_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("personal"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                bancontact: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        preferred_language: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("de"),
                            Schema.Literal("en"),
                            Schema.Literal("fr"),
                            Schema.Literal("nl"),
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
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                billie: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        company_details: Schema.optionalKey(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                registered_address: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        city: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        country: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line1: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        line2: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        postal_code: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                        state: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                        ),
                                      }),
                                      [
                                        Schema.Record(
                                          Schema.String,
                                          Schema.Json.annotate({
                                            expected: "JSON value",
                                          }),
                                        ),
                                      ],
                                    ).annotate({
                                      title: "registered_address_param",
                                    }),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                registered_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                registration_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal(""),
                                    Schema.Literal("ch_ein"),
                                    Schema.Literal("de_hrb"),
                                    Schema.Literal("dk_cvr"),
                                    Schema.Literal("es_cif"),
                                    Schema.Literal("fi_tunnus"),
                                    Schema.Literal("fr_siren"),
                                    Schema.Literal("fr_siret"),
                                    Schema.Literal("it_rea"),
                                    Schema.Literal("nl_kvk"),
                                    Schema.Literal("no_org_number"),
                                    Schema.Literal("no_pno"),
                                    Schema.Literal("se_org_number"),
                                    Schema.Literal("se_pno"),
                                    Schema.Literal("uk_crn"),
                                  ]),
                                ),
                                vat: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "company_details_param" }),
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
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                blik: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              expires_at: Schema.optionalKey(
                                Schema.Number.annotate({
                                  format: "unix-time",
                                }).check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title:
                              "subscription_payment_method_options_mandate_options_param",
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
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                card: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              amount_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("fixed"),
                                  Schema.Literal("maximum"),
                                ]),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(200),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                        network: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("amex"),
                            Schema.Literal("cartes_bancaires"),
                            Schema.Literal("diners"),
                            Schema.Literal("discover"),
                            Schema.Literal("eftpos_au"),
                            Schema.Literal("girocard"),
                            Schema.Literal("interac"),
                            Schema.Literal("jcb"),
                            Schema.Literal("link"),
                            Schema.Literal("mastercard"),
                            Schema.Literal("unionpay"),
                            Schema.Literal("unknown"),
                            Schema.Literal("visa"),
                          ]),
                        ),
                        request_three_d_secure: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("any"),
                            Schema.Literal("automatic"),
                            Schema.Literal("challenge"),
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
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                customer_balance: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        bank_transfer: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              eu_bank_transfer: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({ title: "eu_bank_transfer_param" }),
                              ),
                              type: Schema.optionalKey(Schema.String),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "bank_transfer_param" }),
                        ),
                        funding_type: Schema.optionalKey(Schema.String),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                konbini: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                payto: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              purpose: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("dependant_support"),
                                  Schema.Literal("government"),
                                  Schema.Literal("loan"),
                                  Schema.Literal("mortgage"),
                                  Schema.Literal("other"),
                                  Schema.Literal("pension"),
                                  Schema.Literal("personal"),
                                  Schema.Literal("retail"),
                                  Schema.Literal("salary"),
                                  Schema.Literal("tax"),
                                  Schema.Literal("utility"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "mandate_options_param" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "invoice_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                pix: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        expires_after_seconds: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(60).annotate({
                              expected: "a value greater than or equal to 60",
                            }),
                            Schema.isLessThanOrEqualTo(1209600).annotate({
                              expected: "a value less than or equal to 1209600",
                            }),
                          ),
                        ),
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              amount_includes_iof: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("always"),
                                  Schema.Literal("never"),
                                ]),
                              ),
                              end_date: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              payment_schedule: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("halfyearly"),
                                  Schema.Literal("monthly"),
                                  Schema.Literal("quarterly"),
                                  Schema.Literal("weekly"),
                                  Schema.Literal("yearly"),
                                ]),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title:
                              "subscription_payment_method_options_mandate_options_param",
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
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                sepa_debit: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                upi: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        mandate_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              amount_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("fixed"),
                                  Schema.Literal("maximum"),
                                ]),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              end_date: Schema.optionalKey(
                                Schema.Number.annotate({
                                  format: "unix-time",
                                }).check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title:
                              "invoice_payment_method_options_mandate_options_param",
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
                      title: "subscription_payment_method_options_param",
                    }),
                    Schema.Literal(""),
                  ]),
                ),
                us_bank_account: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        financial_connections: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              filters: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    account_subcategories: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Union([
                                          Schema.Literal("checking"),
                                          Schema.Literal("savings"),
                                        ]),
                                      ),
                                    ),
                                  }),
                                  [
                                    Schema.Record(
                                      Schema.String,
                                      Schema.Json.annotate({
                                        expected: "JSON value",
                                      }),
                                    ),
                                  ],
                                ).annotate({
                                  title:
                                    "invoice_linked_account_options_filters_param",
                                }),
                              ),
                              permissions: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("payment_method"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                              prefetch: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Union([
                                    Schema.Literal("balances"),
                                    Schema.Literal("ownership"),
                                    Schema.Literal("transactions"),
                                  ]),
                                ),
                              ),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({
                            title: "invoice_linked_account_options_param",
                          }),
                        ),
                        verification_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("automatic"),
                            Schema.Literal("instant"),
                            Schema.Literal("microdeposits"),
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
                      title: "invoice_payment_method_options_param",
                    }),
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
            ).annotate({ title: "payment_method_options" }),
          ),
          payment_method_types: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("ach_credit_transfer"),
                  Schema.Literal("ach_debit"),
                  Schema.Literal("acss_debit"),
                  Schema.Literal("affirm"),
                  Schema.Literal("alipay"),
                  Schema.Literal("amazon_pay"),
                  Schema.Literal("au_becs_debit"),
                  Schema.Literal("bacs_debit"),
                  Schema.Literal("bancontact"),
                  Schema.Literal("billie"),
                  Schema.Literal("blik"),
                  Schema.Literal("boleto"),
                  Schema.Literal("card"),
                  Schema.Literal("cashapp"),
                  Schema.Literal("crypto"),
                  Schema.Literal("custom"),
                  Schema.Literal("customer_balance"),
                  Schema.Literal("eps"),
                  Schema.Literal("fpx"),
                  Schema.Literal("giropay"),
                  Schema.Literal("grabpay"),
                  Schema.Literal("ideal"),
                  Schema.Literal("jp_credit_transfer"),
                  Schema.Literal("kakao_pay"),
                  Schema.Literal("klarna"),
                  Schema.Literal("konbini"),
                  Schema.Literal("kr_card"),
                  Schema.Literal("link"),
                  Schema.Literal("mb_way"),
                  Schema.Literal("multibanco"),
                  Schema.Literal("naver_pay"),
                  Schema.Literal("nz_bank_account"),
                  Schema.Literal("p24"),
                  Schema.Literal("pay_by_bank"),
                  Schema.Literal("payco"),
                  Schema.Literal("paynow"),
                  Schema.Literal("paypal"),
                  Schema.Literal("payto"),
                  Schema.Literal("pix"),
                  Schema.Literal("promptpay"),
                  Schema.Literal("revolut_pay"),
                  Schema.Literal("satispay"),
                  Schema.Literal("sepa_credit_transfer"),
                  Schema.Literal("sepa_debit"),
                  Schema.Literal("sequra"),
                  Schema.Literal("sofort"),
                  Schema.Literal("swish"),
                  Schema.Literal("twint"),
                  Schema.Literal("upi"),
                  Schema.Literal("us_bank_account"),
                  Schema.Literal("wechat_pay"),
                ]),
              ),
              Schema.Literal(""),
            ]),
          ),
          save_default_payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("off"),
              Schema.Literal("on_subscription"),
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
        title: "payment_settings",
        description:
          "Payment settings to pass to invoices created by the subscription.",
      }),
    ),
    pending_invoice_item_interval: Schema.optionalKey(
      Schema.Union([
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
        ).annotate({ title: "pending_invoice_item_interval_params" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](/api/invoices/create) for the given subscription at the specified interval.",
      }),
    ),
    proration_behavior: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always_invoice"),
        Schema.Literal("create_prorations"),
        Schema.Literal("none"),
      ]).annotate({
        description:
          "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) resulting from the `billing_cycle_anchor`. If no value is passed, the default is `create_prorations`.",
      }),
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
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
      ).annotate({
        title: "transfer_data_specs",
        description:
          "If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges.",
      }),
    ),
    trial_end: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("now"),
        Schema.Number.annotate({ format: "unix-time" }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ]).annotate({
        description:
          "Unix timestamp representing the end of the trial period the customer will get before being charged for the first time. If set, trial_end will override the default trial period of the plan the customer is being subscribed to. The special value `now` can be provided to end the customer's trial immediately. Can be at most two years from `billing_cycle_anchor`. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
      }),
    ),
    trial_from_plan: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
      }),
    ),
    trial_period_days: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Integer representing the number of trial period days before the customer is charged for the first time. This will always overwrite any trials that might apply via a subscribed plan. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
      }).check(Schema.isInt()),
    ),
    trial_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          end_behavior: Schema.StructWithRest(
            Schema.Struct({
              billing_cycle_anchor: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("now"),
                  Schema.Literal("unchanged"),
                ]),
              ),
              missing_payment_method: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("cancel"),
                  Schema.Literal("create_invoice"),
                  Schema.Literal("pause"),
                ]),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "end_behavior" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "trial_settings_config",
        description: "Settings related to subscription trials.",
      }),
    ),
  }),
);
export type PostSubscriptionsInput = typeof PostSubscriptionsInput.Type;
export const GetSubscriptionsSearchInput = /* @__PURE__ */ initializeSchema(
  () =>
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
      page: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      query: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetSubscriptionsSearchInput =
  typeof GetSubscriptionsSearchInput.Type;
export const GetSubscriptionsSubscriptionExposedIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type GetSubscriptionsSubscriptionExposedIdInput =
  typeof GetSubscriptionsSubscriptionExposedIdInput.Type;
export const PostSubscriptionsSubscriptionExposedIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      add_invoice_items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              discountable: Schema.optionalKey(Schema.Boolean),
              discounts: Schema.optionalKey(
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
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              period: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    end: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("min_item_period_end"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_end" }),
                    start: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("max_item_period_start"),
                          Schema.Literal("now"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_start" }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_item_period" }),
              ),
              price: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              price_data: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    currency: Schema.String.annotate({ format: "currency" }),
                    product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                ).annotate({
                  title: "one_time_price_data_with_negative_amounts",
                }),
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
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
          ).annotate({ title: "add_invoice_item_entry" }),
        )
          .annotate({
            description:
              "A list of prices and quantities that will generate invoice items appended to the next invoice for this subscription. You may pass up to 20 items.",
          })
          .check(Schema.isMaxLength(20)),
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
            "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://docs.stripe.com/connect/subscriptions#collect-fees).",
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
          title: "automatic_tax_config",
          description:
            "Automatic tax settings for this subscription. We recommend you only include this parameter when the existing value is being changed.",
        }),
      ),
      billing_cycle_anchor: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Union([
              Schema.Literal("now"),
              Schema.Literal("unchanged"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "billing_cycle_anchor_param",
          description:
            "Controls how the subscription's billing cycle anchor changes. Set `type` to `now` to reset the billing cycle anchor to the current time (in UTC), or `unchanged` to preserve it. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
        }),
      ),
      billing_schedules: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                applies_to: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        price: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        type: Schema.Literal("price"),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "billing_schedules_applies_to" }),
                  ).check(Schema.isMaxLength(20)),
                ),
                bill_until: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      duration: Schema.optionalKey(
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
                                  expected:
                                    "a value greater than or equal to 1",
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
                          title: "billing_schedules_bill_until_duration",
                        }),
                      ),
                      timestamp: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      type: Schema.Union([
                        Schema.Literal("duration"),
                        Schema.Literal("timestamp"),
                      ]),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "billing_schedules_bill_until" }),
                ),
                key: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "billing_schedules_update_params" }),
          ).check(Schema.isMaxLength(20)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "An array of billing schedules, which allow you to bill customers in advance for multiple service periods. Requires flexible billing mode and API version 2026-05-27.dahlia or later. Learn more about [prebilling](https://docs.stripe.com/billing/subscriptions/prebilling).",
        }),
      ),
      billing_thresholds: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              amount_gte: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(50).annotate({
                    expected: "a value greater than or equal to 50",
                  }),
                  Schema.isLessThanOrEqualTo(99999999999999).annotate({
                    expected: "a value less than or equal to 99999999999999",
                  }),
                ),
              ),
              reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "billing_thresholds_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. When updating, pass an empty string to remove previously-defined thresholds.",
        }),
      ),
      cancel_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Literal(""),
          Schema.Union([
            Schema.Literal("max_billed_until"),
            Schema.Literal("max_period_end"),
            Schema.Literal("min_period_end"),
          ]),
        ]).annotate({
          description:
            "A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.",
        }),
      ),
      cancel_at_period_end: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicate whether this subscription should cancel at the end of the current period (`current_period_end`).",
        }),
      ),
      cancellation_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            feedback: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("customer_service"),
                Schema.Literal("low_quality"),
                Schema.Literal("missing_features"),
                Schema.Literal("other"),
                Schema.Literal("switched_service"),
                Schema.Literal("too_complex"),
                Schema.Literal("too_expensive"),
                Schema.Literal("unused"),
              ]),
            ),
            feedback_option: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "cancellation_details_param",
          description: "Details about why this subscription was cancelled",
        }),
      ),
      collection_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("charge_automatically"),
          Schema.Literal("send_invoice"),
        ]).annotate({
          description:
            "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
        }),
      ),
      days_until_due: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Number of days a customer has to pay invoices generated by this subscription. Valid only for subscriptions where `collection_method` is set to `send_invoice`.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
      ),
      default_payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source). For subscriptions created by Checkout Sessions with Managed Payments enabled, you can't update this field directly through the API. Customers can update it through the Customer Portal.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      default_source: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If `default_payment_method` is also set, `default_payment_method` will take precedence. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
        }),
      ),
      default_tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription. Pass an empty string to remove previously-defined tax rates.",
        }),
      ),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(500)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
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
        ]).annotate({
          description:
            "The coupons to redeem into discounts for the subscription. A populated array overwrites the existing discounts on the subscription. If not specified or empty array, it leaves the subscription's discounts unchanged. If empty string, it clears the subscription's discounts.",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      invoice_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_tax_ids: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ).check(Schema.isMaxLength(100)),
                Schema.Literal(""),
              ]),
            ),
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
            description: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(1500)),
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
          title: "invoice_settings_update_param",
          description:
            "All invoices will be billed using the specified settings.",
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              billing_thresholds: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      usage_gte: Schema.Number.check(
                        Schema.isInt(),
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
                  ).annotate({ title: "item_billing_thresholds_param" }),
                  Schema.Literal(""),
                ]),
              ),
              clear_usage: Schema.optionalKey(Schema.Boolean),
              current_trial: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    trial_offer: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "current_trial_param" }),
              ),
              deleted: Schema.optionalKey(Schema.Boolean),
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
              metadata: Schema.optionalKey(
                Schema.Union([
                  Schema.Record(
                    Schema.String,
                    Schema.String.check(Schema.isMaxCodePoints(500)),
                  ),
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
                    recurring: Schema.StructWithRest(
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
                ).annotate({ title: "recurring_price_data" }),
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
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
          ).annotate({ title: "subscription_item_update_params" }),
        )
          .annotate({
            description:
              "A list of up to 20 subscription items, each with an attached price.",
          })
          .check(Schema.isMaxLength(100)),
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
      off_session: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).",
        }),
      ),
      on_behalf_of: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal("")]).annotate({
          description:
            "The account on behalf of which to charge, for each of the subscription's invoices.",
        }),
      ),
      pause_collection: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              behavior: Schema.Union([
                Schema.Literal("keep_as_draft"),
                Schema.Literal("mark_uncollectible"),
                Schema.Literal("void"),
              ]),
              resumes_at: Schema.optionalKey(
                Schema.Number.annotate({ format: "unix-time" }).check(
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
          ).annotate({ title: "pause_collection_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).",
        }),
      ),
      payment_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("allow_incomplete"),
          Schema.Literal("default_incomplete"),
          Schema.Literal("error_if_incomplete"),
          Schema.Literal("pending_if_incomplete"),
        ]).annotate({
          description:
            "Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.",
        }),
      ),
      payment_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            payment_method_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  acss_debit: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                transaction_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("business"),
                                    Schema.Literal("personal"),
                                  ]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "mandate_options_param" }),
                          ),
                          verification_method: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("automatic"),
                              Schema.Literal("instant"),
                              Schema.Literal("microdeposits"),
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
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  bancontact: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          preferred_language: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("de"),
                              Schema.Literal("en"),
                              Schema.Literal("fr"),
                              Schema.Literal("nl"),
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
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  billie: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          company_details: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  registered_address: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          city: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                          country: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                          line1: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                          line2: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                          postal_code: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                          state: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                          ),
                                        }),
                                        [
                                          Schema.Record(
                                            Schema.String,
                                            Schema.Json.annotate({
                                              expected: "JSON value",
                                            }),
                                          ),
                                        ],
                                      ).annotate({
                                        title: "registered_address_param",
                                      }),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  registered_name: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  ),
                                  registration_number: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  ),
                                  registration_type: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal(""),
                                      Schema.Literal("ch_ein"),
                                      Schema.Literal("de_hrb"),
                                      Schema.Literal("dk_cvr"),
                                      Schema.Literal("es_cif"),
                                      Schema.Literal("fi_tunnus"),
                                      Schema.Literal("fr_siren"),
                                      Schema.Literal("fr_siret"),
                                      Schema.Literal("it_rea"),
                                      Schema.Literal("nl_kvk"),
                                      Schema.Literal("no_org_number"),
                                      Schema.Literal("no_pno"),
                                      Schema.Literal("se_org_number"),
                                      Schema.Literal("se_pno"),
                                      Schema.Literal("uk_crn"),
                                    ]),
                                  ),
                                  vat: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({ title: "company_details_param" }),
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  blik: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                expires_at: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    format: "unix-time",
                                  }).check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title:
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  card: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                amount_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("fixed"),
                                    Schema.Literal("maximum"),
                                  ]),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(200),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "mandate_options_param" }),
                          ),
                          network: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("amex"),
                              Schema.Literal("cartes_bancaires"),
                              Schema.Literal("diners"),
                              Schema.Literal("discover"),
                              Schema.Literal("eftpos_au"),
                              Schema.Literal("girocard"),
                              Schema.Literal("interac"),
                              Schema.Literal("jcb"),
                              Schema.Literal("link"),
                              Schema.Literal("mastercard"),
                              Schema.Literal("unionpay"),
                              Schema.Literal("unknown"),
                              Schema.Literal("visa"),
                            ]),
                          ),
                          request_three_d_secure: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("any"),
                              Schema.Literal("automatic"),
                              Schema.Literal("challenge"),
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  customer_balance: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          bank_transfer: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                eu_bank_transfer: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      country: Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({
                                    title: "eu_bank_transfer_param",
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.String),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "bank_transfer_param" }),
                          ),
                          funding_type: Schema.optionalKey(Schema.String),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  konbini: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  payto: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                purpose: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("dependant_support"),
                                    Schema.Literal("government"),
                                    Schema.Literal("loan"),
                                    Schema.Literal("mortgage"),
                                    Schema.Literal("other"),
                                    Schema.Literal("pension"),
                                    Schema.Literal("personal"),
                                    Schema.Literal("retail"),
                                    Schema.Literal("salary"),
                                    Schema.Literal("tax"),
                                    Schema.Literal("utility"),
                                  ]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "mandate_options_param" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  pix: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          expires_after_seconds: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(60).annotate({
                                expected: "a value greater than or equal to 60",
                              }),
                              Schema.isLessThanOrEqualTo(1209600).annotate({
                                expected:
                                  "a value less than or equal to 1209600",
                              }),
                            ),
                          ),
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                amount_includes_iof: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("always"),
                                    Schema.Literal("never"),
                                  ]),
                                ),
                                end_date: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                payment_schedule: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("halfyearly"),
                                    Schema.Literal("monthly"),
                                    Schema.Literal("quarterly"),
                                    Schema.Literal("weekly"),
                                    Schema.Literal("yearly"),
                                  ]),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title:
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  sepa_debit: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  upi: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                amount_type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("fixed"),
                                    Schema.Literal("maximum"),
                                  ]),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                end_date: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    format: "unix-time",
                                  }).check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title:
                                "invoice_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  us_bank_account: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          financial_connections: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                filters: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      account_subcategories: Schema.optionalKey(
                                        Schema.Array(
                                          Schema.Union([
                                            Schema.Literal("checking"),
                                            Schema.Literal("savings"),
                                          ]),
                                        ),
                                      ),
                                    }),
                                    [
                                      Schema.Record(
                                        Schema.String,
                                        Schema.Json.annotate({
                                          expected: "JSON value",
                                        }),
                                      ),
                                    ],
                                  ).annotate({
                                    title:
                                      "invoice_linked_account_options_filters_param",
                                  }),
                                ),
                                permissions: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Union([
                                      Schema.Literal("balances"),
                                      Schema.Literal("ownership"),
                                      Schema.Literal("payment_method"),
                                      Schema.Literal("transactions"),
                                    ]),
                                  ),
                                ),
                                prefetch: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Union([
                                      Schema.Literal("balances"),
                                      Schema.Literal("ownership"),
                                      Schema.Literal("transactions"),
                                    ]),
                                  ),
                                ),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({
                              title: "invoice_linked_account_options_param",
                            }),
                          ),
                          verification_method: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("automatic"),
                              Schema.Literal("instant"),
                              Schema.Literal("microdeposits"),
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
                        title: "invoice_payment_method_options_param",
                      }),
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
              ).annotate({ title: "payment_method_options" }),
            ),
            payment_method_types: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.Union([
                    Schema.Literal("ach_credit_transfer"),
                    Schema.Literal("ach_debit"),
                    Schema.Literal("acss_debit"),
                    Schema.Literal("affirm"),
                    Schema.Literal("alipay"),
                    Schema.Literal("amazon_pay"),
                    Schema.Literal("au_becs_debit"),
                    Schema.Literal("bacs_debit"),
                    Schema.Literal("bancontact"),
                    Schema.Literal("billie"),
                    Schema.Literal("blik"),
                    Schema.Literal("boleto"),
                    Schema.Literal("card"),
                    Schema.Literal("cashapp"),
                    Schema.Literal("crypto"),
                    Schema.Literal("custom"),
                    Schema.Literal("customer_balance"),
                    Schema.Literal("eps"),
                    Schema.Literal("fpx"),
                    Schema.Literal("giropay"),
                    Schema.Literal("grabpay"),
                    Schema.Literal("ideal"),
                    Schema.Literal("jp_credit_transfer"),
                    Schema.Literal("kakao_pay"),
                    Schema.Literal("klarna"),
                    Schema.Literal("konbini"),
                    Schema.Literal("kr_card"),
                    Schema.Literal("link"),
                    Schema.Literal("mb_way"),
                    Schema.Literal("multibanco"),
                    Schema.Literal("naver_pay"),
                    Schema.Literal("nz_bank_account"),
                    Schema.Literal("p24"),
                    Schema.Literal("pay_by_bank"),
                    Schema.Literal("payco"),
                    Schema.Literal("paynow"),
                    Schema.Literal("paypal"),
                    Schema.Literal("payto"),
                    Schema.Literal("pix"),
                    Schema.Literal("promptpay"),
                    Schema.Literal("revolut_pay"),
                    Schema.Literal("satispay"),
                    Schema.Literal("sepa_credit_transfer"),
                    Schema.Literal("sepa_debit"),
                    Schema.Literal("sequra"),
                    Schema.Literal("sofort"),
                    Schema.Literal("swish"),
                    Schema.Literal("twint"),
                    Schema.Literal("upi"),
                    Schema.Literal("us_bank_account"),
                    Schema.Literal("wechat_pay"),
                  ]),
                ),
                Schema.Literal(""),
              ]),
            ),
            save_default_payment_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("off"),
                Schema.Literal("on_subscription"),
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
          title: "payment_settings",
          description:
            "Payment settings to pass to invoices created by the subscription.",
        }),
      ),
      pending_invoice_item_interval: Schema.optionalKey(
        Schema.Union([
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
          ).annotate({ title: "pending_invoice_item_interval_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](/api/invoices/create) for the given subscription at the specified interval.",
        }),
      ),
      proration_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always_invoice"),
          Schema.Literal("create_prorations"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
        }),
      ),
      proration_date: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "If set, prorations will be calculated as though the subscription was updated at the given time. This can be used to apply exactly the same prorations that were previewed with the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint. `proration_date` can also be used to implement custom proration logic, such as prorating by day instead of by second, by providing the time that you wish to use for proration calculations.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      transfer_data: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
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
            "If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges. This will be unset if you POST an empty value.",
        }),
      ),
      trial_end: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ]).annotate({
          description:
            "Unix timestamp representing the end of the trial period the customer will get before being charged for the first time. This will always overwrite any trials that might apply via a subscribed plan. If set, `trial_end` will override the default trial period of the plan the customer is being subscribed to. The `billing_cycle_anchor` will be updated to the `trial_end` value. The special value `now` can be provided to end the customer's trial immediately. Can be at most two years from `billing_cycle_anchor`.",
        }),
      ),
      trial_from_plan: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
        }),
      ),
      trial_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            end_behavior: Schema.StructWithRest(
              Schema.Struct({
                billing_cycle_anchor: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("now"),
                    Schema.Literal("unchanged"),
                  ]),
                ),
                missing_payment_method: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("cancel"),
                    Schema.Literal("create_invoice"),
                    Schema.Literal("pause"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "end_behavior" }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "trial_settings_config",
          description: "Settings related to subscription trials.",
        }),
      ),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type PostSubscriptionsSubscriptionExposedIdInput =
  typeof PostSubscriptionsSubscriptionExposedIdInput.Type;
export const DeleteSubscriptionsSubscriptionExposedIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cancellation_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            feedback: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("customer_service"),
                Schema.Literal("low_quality"),
                Schema.Literal("missing_features"),
                Schema.Literal("other"),
                Schema.Literal("switched_service"),
                Schema.Literal("too_complex"),
                Schema.Literal("too_expensive"),
                Schema.Literal("unused"),
              ]),
            ),
            feedback_option: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "cancellation_details_param",
          description: "Details about why this subscription was cancelled",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      invoice_now: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Will generate a final invoice that invoices for any un-invoiced metered usage and new/pending proration invoice items. Defaults to `false`.",
        }),
      ),
      prorate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Will generate a proration invoice item that credits remaining unused time until the subscription period end. Defaults to `false`.",
        }),
      ),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type DeleteSubscriptionsSubscriptionExposedIdInput =
  typeof DeleteSubscriptionsSubscriptionExposedIdInput.Type;
export const DeleteSubscriptionsSubscriptionExposedIdDiscountInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type DeleteSubscriptionsSubscriptionExposedIdDiscountInput =
  typeof DeleteSubscriptionsSubscriptionExposedIdDiscountInput.Type;
export const PostSubscriptionsSubscriptionMigrateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      billing_mode: Schema.StructWithRest(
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
          type: Schema.Literal("flexible"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "billing_mode_migrate",
        description:
          "Controls how prorations and invoices for subscriptions are calculated and orchestrated.",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      subscription: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionsSubscriptionMigrateInput =
  typeof PostSubscriptionsSubscriptionMigrateInput.Type;
export const PostSubscriptionsSubscriptionPauseInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      bill_for: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            outstanding_usage_through: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Union([
                    Schema.Literal("none"),
                    Schema.Literal("now"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "outstanding_usage_through_param" }),
            ),
            unused_time_from: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Union([
                    Schema.Literal("item_current_period_start"),
                    Schema.Literal("none"),
                    Schema.Literal("now"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "unused_time_from_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "bill_for_param",
          description:
            "Controls what to bill for when pausing the subscription.",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      invoicing_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("invoice"),
          Schema.Literal("pending_invoice_item"),
        ]).annotate({
          description:
            "Determines how to handle debits and credits when pausing. Defaults to `pending_invoice_item`.",
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal("subscription").annotate({
          description:
            "The type of pause to apply. Defaults to `subscription`.",
        }),
      ),
      subscription: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionsSubscriptionPauseInput =
  typeof PostSubscriptionsSubscriptionPauseInput.Type;
export const PostSubscriptionsSubscriptionResumeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      billing_cycle_anchor: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Union([
              Schema.Literal("now"),
              Schema.Literal("unchanged"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "billing_cycle_anchor_param",
          description:
            "The billing cycle anchor that applies when the subscription is resumed. Either `now` or `unchanged`. The default is `now`. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      payment_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("resume_on_payment_attempt"),
          Schema.Literal("resume_on_payment_success"),
        ]).annotate({
          description:
            "Controls whether Stripe attempts payment on the resumption invoice in the resume request, and how payment on that invoice affects the subscription's status. The default is `resume_on_payment_attempt`.",
        }),
      ),
      proration_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always_invoice"),
          Schema.Literal("create_prorations"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) resulting from the `billing_cycle_anchor` being `unchanged`. When the `billing_cycle_anchor` is set to `now` (default value), no prorations are generated. If no value is passed, the default is `create_prorations`.",
        }),
      ),
      proration_date: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "If set, prorations will be calculated as though the subscription was resumed at the given time. This can be used to apply exactly the same prorations that were previewed with the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      subscription: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionsSubscriptionResumeInput =
  typeof PostSubscriptionsSubscriptionResumeInput.Type;
export const DeleteSubscriptionsSubscriptionExposedIdDiscountOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_discount);
export type DeleteSubscriptionsSubscriptionExposedIdDiscountOutput =
  typeof DeleteSubscriptionsSubscriptionExposedIdDiscountOutput.Type;
export const GetSubscriptionsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetSubscriptionsError = typeof GetSubscriptionsError.Type;
export const PostSubscriptionsError = GetSubscriptionsError;
export type PostSubscriptionsError = typeof PostSubscriptionsError.Type;
export const GetSubscriptionsSearchError = GetSubscriptionsError;
export type GetSubscriptionsSearchError =
  typeof GetSubscriptionsSearchError.Type;
export const GetSubscriptionsSubscriptionExposedIdError = GetSubscriptionsError;
export type GetSubscriptionsSubscriptionExposedIdError =
  typeof GetSubscriptionsSubscriptionExposedIdError.Type;
export const PostSubscriptionsSubscriptionExposedIdError =
  GetSubscriptionsError;
export type PostSubscriptionsSubscriptionExposedIdError =
  typeof PostSubscriptionsSubscriptionExposedIdError.Type;
export const DeleteSubscriptionsSubscriptionExposedIdError =
  GetSubscriptionsError;
export type DeleteSubscriptionsSubscriptionExposedIdError =
  typeof DeleteSubscriptionsSubscriptionExposedIdError.Type;
export const DeleteSubscriptionsSubscriptionExposedIdDiscountError =
  GetSubscriptionsError;
export type DeleteSubscriptionsSubscriptionExposedIdDiscountError =
  typeof DeleteSubscriptionsSubscriptionExposedIdDiscountError.Type;
export const PostSubscriptionsSubscriptionMigrateError = GetSubscriptionsError;
export type PostSubscriptionsSubscriptionMigrateError =
  typeof PostSubscriptionsSubscriptionMigrateError.Type;
export const PostSubscriptionsSubscriptionPauseError = GetSubscriptionsError;
export type PostSubscriptionsSubscriptionPauseError =
  typeof PostSubscriptionsSubscriptionPauseError.Type;
export const PostSubscriptionsSubscriptionResumeError = GetSubscriptionsError;
export type PostSubscriptionsSubscriptionResumeError =
  typeof PostSubscriptionsSubscriptionResumeError.Type;
export const GetSubscriptionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripesubscription),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_41),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "SubscriptionsSubscriptionList", description: "" }),
);
export type GetSubscriptionsOutput = typeof GetSubscriptionsOutput.Type;
export const PostSubscriptionsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripesubscription,
);
export type PostSubscriptionsOutput = typeof PostSubscriptionsOutput.Type;
export const GetSubscriptionsSearchOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripesubscription),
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
export type GetSubscriptionsSearchOutput =
  typeof GetSubscriptionsSearchOutput.Type;
export const GetSubscriptionsSubscriptionExposedIdOutput =
  PostSubscriptionsOutput;
export type GetSubscriptionsSubscriptionExposedIdOutput =
  typeof GetSubscriptionsSubscriptionExposedIdOutput.Type;
export const PostSubscriptionsSubscriptionExposedIdOutput =
  PostSubscriptionsOutput;
export type PostSubscriptionsSubscriptionExposedIdOutput =
  typeof PostSubscriptionsSubscriptionExposedIdOutput.Type;
export const DeleteSubscriptionsSubscriptionExposedIdOutput =
  PostSubscriptionsOutput;
export type DeleteSubscriptionsSubscriptionExposedIdOutput =
  typeof DeleteSubscriptionsSubscriptionExposedIdOutput.Type;
export const PostSubscriptionsSubscriptionMigrateOutput =
  PostSubscriptionsOutput;
export type PostSubscriptionsSubscriptionMigrateOutput =
  typeof PostSubscriptionsSubscriptionMigrateOutput.Type;
export const PostSubscriptionsSubscriptionPauseOutput = PostSubscriptionsOutput;
export type PostSubscriptionsSubscriptionPauseOutput =
  typeof PostSubscriptionsSubscriptionPauseOutput.Type;
export const PostSubscriptionsSubscriptionResumeOutput =
  PostSubscriptionsOutput;
export type PostSubscriptionsSubscriptionResumeOutput =
  typeof PostSubscriptionsSubscriptionResumeOutput.Type;

/**
 * The GetSubscriptionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSubscriptionsOperation: StripeOperation & {
  readonly input: typeof GetSubscriptionsInput;
  readonly output: typeof GetSubscriptionsOutput;
  readonly error: typeof GetSubscriptionsError;
} = {
  name: "GetSubscriptions",
  method: "GET",
  path: "/v1/subscriptions",
  pathParameters: [],
  queryParameters: [
    "automatic_tax",
    "collection_method",
    "created",
    "current_period_end",
    "current_period_start",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "price",
    "starting_after",
    "status",
    "test_clock",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSubscriptionsInput,
  output: GetSubscriptionsOutput,
  error: GetSubscriptionsError,
};
/**
 * The PostSubscriptionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionsOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionsInput;
  readonly output: typeof PostSubscriptionsOutput;
  readonly error: typeof PostSubscriptionsError;
} = {
  name: "PostSubscriptions",
  method: "POST",
  path: "/v1/subscriptions",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionsInput,
  output: PostSubscriptionsOutput,
  error: PostSubscriptionsError,
};
/**
 * The GetSubscriptionsSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSubscriptionsSearchOperation: StripeOperation & {
  readonly input: typeof GetSubscriptionsSearchInput;
  readonly output: typeof GetSubscriptionsSearchOutput;
  readonly error: typeof GetSubscriptionsSearchError;
} = {
  name: "GetSubscriptionsSearch",
  method: "GET",
  path: "/v1/subscriptions/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSubscriptionsSearchInput,
  output: GetSubscriptionsSearchOutput,
  error: GetSubscriptionsSearchError,
};
/**
 * The GetSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof GetSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof GetSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof GetSubscriptionsSubscriptionExposedIdError;
} = {
  name: "GetSubscriptionsSubscriptionExposedId",
  method: "GET",
  path: "/v1/subscriptions/{subscription_exposed_id}",
  pathParameters: ["subscription_exposed_id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSubscriptionsSubscriptionExposedIdInput,
  output: GetSubscriptionsSubscriptionExposedIdOutput,
  error: GetSubscriptionsSubscriptionExposedIdError,
};
/**
 * The PostSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof PostSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof PostSubscriptionsSubscriptionExposedIdError;
} = {
  name: "PostSubscriptionsSubscriptionExposedId",
  method: "POST",
  path: "/v1/subscriptions/{subscription_exposed_id}",
  pathParameters: ["subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionsSubscriptionExposedIdInput,
  output: PostSubscriptionsSubscriptionExposedIdOutput,
  error: PostSubscriptionsSubscriptionExposedIdError,
};
/**
 * The DeleteSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof DeleteSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof DeleteSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof DeleteSubscriptionsSubscriptionExposedIdError;
} = {
  name: "DeleteSubscriptionsSubscriptionExposedId",
  method: "DELETE",
  path: "/v1/subscriptions/{subscription_exposed_id}",
  pathParameters: ["subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteSubscriptionsSubscriptionExposedIdInput,
  output: DeleteSubscriptionsSubscriptionExposedIdOutput,
  error: DeleteSubscriptionsSubscriptionExposedIdError,
};
/**
 * The DeleteSubscriptionsSubscriptionExposedIdDiscountOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteSubscriptionsSubscriptionExposedIdDiscountOperation: StripeOperation & {
  readonly input: typeof DeleteSubscriptionsSubscriptionExposedIdDiscountInput;
  readonly output: typeof DeleteSubscriptionsSubscriptionExposedIdDiscountOutput;
  readonly error: typeof DeleteSubscriptionsSubscriptionExposedIdDiscountError;
} = {
  name: "DeleteSubscriptionsSubscriptionExposedIdDiscount",
  method: "DELETE",
  path: "/v1/subscriptions/{subscription_exposed_id}/discount",
  pathParameters: ["subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteSubscriptionsSubscriptionExposedIdDiscountInput,
  output: DeleteSubscriptionsSubscriptionExposedIdDiscountOutput,
  error: DeleteSubscriptionsSubscriptionExposedIdDiscountError,
};
/**
 * The PostSubscriptionsSubscriptionMigrateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionsSubscriptionMigrateOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionsSubscriptionMigrateInput;
  readonly output: typeof PostSubscriptionsSubscriptionMigrateOutput;
  readonly error: typeof PostSubscriptionsSubscriptionMigrateError;
} = {
  name: "PostSubscriptionsSubscriptionMigrate",
  method: "POST",
  path: "/v1/subscriptions/{subscription}/migrate",
  pathParameters: ["subscription"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionsSubscriptionMigrateInput,
  output: PostSubscriptionsSubscriptionMigrateOutput,
  error: PostSubscriptionsSubscriptionMigrateError,
};
/**
 * The PostSubscriptionsSubscriptionPauseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionsSubscriptionPauseOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionsSubscriptionPauseInput;
  readonly output: typeof PostSubscriptionsSubscriptionPauseOutput;
  readonly error: typeof PostSubscriptionsSubscriptionPauseError;
} = {
  name: "PostSubscriptionsSubscriptionPause",
  method: "POST",
  path: "/v1/subscriptions/{subscription}/pause",
  pathParameters: ["subscription"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionsSubscriptionPauseInput,
  output: PostSubscriptionsSubscriptionPauseOutput,
  error: PostSubscriptionsSubscriptionPauseError,
};
/**
 * The PostSubscriptionsSubscriptionResumeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionsSubscriptionResumeOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionsSubscriptionResumeInput;
  readonly output: typeof PostSubscriptionsSubscriptionResumeOutput;
  readonly error: typeof PostSubscriptionsSubscriptionResumeError;
} = {
  name: "PostSubscriptionsSubscriptionResume",
  method: "POST",
  path: "/v1/subscriptions/{subscription}/resume",
  pathParameters: ["subscription"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionsSubscriptionResumeInput,
  output: PostSubscriptionsSubscriptionResumeOutput,
  error: PostSubscriptionsSubscriptionResumeError,
};
/**
 * The makeSubscriptionsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeSubscriptionsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetSubscriptions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetSubscriptions = Effect.fn("subscriptions.GetSubscriptions")(
    function* (input: GetSubscriptionsInput) {
      const response: GetSubscriptionsOutput = yield* client.invoke(
        GetSubscriptionsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostSubscriptions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSubscriptions = Effect.fn("subscriptions.PostSubscriptions")(
    function* (input: PostSubscriptionsInput) {
      const response: PostSubscriptionsOutput = yield* client.invoke(
        PostSubscriptionsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetSubscriptionsSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetSubscriptionsSearch = Effect.fn(
    "subscriptions.GetSubscriptionsSearch",
  )(function* (input: GetSubscriptionsSearchInput) {
    const response: GetSubscriptionsSearchOutput = yield* client.invoke(
      GetSubscriptionsSearchOperation,
      input,
    );
    return response;
  });
  /**
   * The GetSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetSubscriptionsSubscriptionExposedId = Effect.fn(
    "subscriptions.GetSubscriptionsSubscriptionExposedId",
  )(function* (input: GetSubscriptionsSubscriptionExposedIdInput) {
    const response: GetSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        GetSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The PostSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSubscriptionsSubscriptionExposedId = Effect.fn(
    "subscriptions.PostSubscriptionsSubscriptionExposedId",
  )(function* (input: PostSubscriptionsSubscriptionExposedIdInput) {
    const response: PostSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        PostSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The DeleteSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteSubscriptionsSubscriptionExposedId = Effect.fn(
    "subscriptions.DeleteSubscriptionsSubscriptionExposedId",
  )(function* (input: DeleteSubscriptionsSubscriptionExposedIdInput) {
    const response: DeleteSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        DeleteSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The DeleteSubscriptionsSubscriptionExposedIdDiscount function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteSubscriptionsSubscriptionExposedIdDiscount = Effect.fn(
    "subscriptions.DeleteSubscriptionsSubscriptionExposedIdDiscount",
  )(function* (input: DeleteSubscriptionsSubscriptionExposedIdDiscountInput) {
    const response: DeleteSubscriptionsSubscriptionExposedIdDiscountOutput =
      yield* client.invoke(
        DeleteSubscriptionsSubscriptionExposedIdDiscountOperation,
        input,
      );
    return response;
  });
  /**
   * The PostSubscriptionsSubscriptionMigrate function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSubscriptionsSubscriptionMigrate = Effect.fn(
    "subscriptions.PostSubscriptionsSubscriptionMigrate",
  )(function* (input: PostSubscriptionsSubscriptionMigrateInput) {
    const response: PostSubscriptionsSubscriptionMigrateOutput =
      yield* client.invoke(
        PostSubscriptionsSubscriptionMigrateOperation,
        input,
      );
    return response;
  });
  /**
   * The PostSubscriptionsSubscriptionPause function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSubscriptionsSubscriptionPause = Effect.fn(
    "subscriptions.PostSubscriptionsSubscriptionPause",
  )(function* (input: PostSubscriptionsSubscriptionPauseInput) {
    const response: PostSubscriptionsSubscriptionPauseOutput =
      yield* client.invoke(PostSubscriptionsSubscriptionPauseOperation, input);
    return response;
  });
  /**
   * The PostSubscriptionsSubscriptionResume function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSubscriptionsSubscriptionResume = Effect.fn(
    "subscriptions.PostSubscriptionsSubscriptionResume",
  )(function* (input: PostSubscriptionsSubscriptionResumeInput) {
    const response: PostSubscriptionsSubscriptionResumeOutput =
      yield* client.invoke(PostSubscriptionsSubscriptionResumeOperation, input);
    return response;
  });
  return {
    GetSubscriptions,
    PostSubscriptions,
    GetSubscriptionsSearch,
    GetSubscriptionsSubscriptionExposedId,
    PostSubscriptionsSubscriptionExposedId,
    DeleteSubscriptionsSubscriptionExposedId,
    DeleteSubscriptionsSubscriptionExposedIdDiscount,
    PostSubscriptionsSubscriptionMigrate,
    PostSubscriptionsSubscriptionPause,
    PostSubscriptionsSubscriptionResume,
  };
});
