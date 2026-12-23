// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripesubscription_schedule } from "./models/subscriptions.js";
import { schemaPattern_40 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetSubscriptionSchedulesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      canceled_at: Schema.optionalKey(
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
      completed_at: Schema.optionalKey(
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
      released_at: Schema.optionalKey(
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
      scheduled: Schema.optionalKey(Schema.Boolean),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetSubscriptionSchedulesInput =
  typeof GetSubscriptionSchedulesInput.Type;
export const PostSubscriptionSchedulesInput = /* @__PURE__ */ initializeSchema(
  () =>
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
        ).annotate({
          title: "billing_mode",
          description:
            "Controls how prorations and invoices for subscriptions are calculated and orchestrated.",
        }),
      ),
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the customer to create the subscription schedule for.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The identifier of the account to create the subscription schedule for.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      default_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            application_fee_percent: Schema.optionalKey(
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
              ).annotate({ title: "automatic_tax_config" }),
            ),
            billing_cycle_anchor: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("automatic"),
                Schema.Literal("phase_start"),
              ]),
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
                          expected:
                            "a value less than or equal to 99999999999999",
                        }),
                      ),
                    ),
                    reset_billing_cycle_anchor: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "billing_thresholds_param" }),
                Schema.Literal(""),
              ]),
            ),
            collection_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("charge_automatically"),
                Schema.Literal("send_invoice"),
              ]),
            ),
            default_payment_method: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            description: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(500)),
                Schema.Literal(""),
              ]),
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
                            name: Schema.String.check(
                              Schema.isMaxCodePoints(40),
                            ),
                            value: Schema.String.check(
                              Schema.isMaxCodePoints(140),
                            ),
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
                title: "subscription_schedule_default_settings_param",
              }),
            ),
            on_behalf_of: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Literal("")]),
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
          title: "default_settings_params",
          description:
            "Object representing the subscription schedule's default settings.",
        }),
      ),
      end_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("cancel"),
          Schema.Literal("none"),
          Schema.Literal("release"),
          Schema.Literal("renew"),
        ]).annotate({
          description:
            "Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.",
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
      from_subscription: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Migrate an existing subscription to be managed by a subscription schedule. If this parameter is set, a subscription schedule will be created using the subscription's item(s), set to auto-renew using the subscription's interval. When using this parameter, other parameters (such as phase values) cannot be set. To create a subscription schedule with other modifications, we recommend making two separate API calls.",
        }).check(Schema.isMaxCodePoints(5000)),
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
      pause_schedules: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(40)),
              ),
              pause: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    pause_at: Schema.StructWithRest(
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
                    ).annotate({ title: "pause_at_params" }),
                    settings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          bill_for: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                outstanding_usage_through: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("none"),
                                          Schema.Literal("pause_at"),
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
                                      "pause_settings_bill_for_outstanding_usage_through_params",
                                  }),
                                ),
                                unused_time_from: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal(
                                            "item_current_period_start",
                                          ),
                                          Schema.Literal("none"),
                                          Schema.Literal("pause_at"),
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
                                      "pause_settings_bill_for_unused_time_from_params",
                                  }),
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
                              title: "pause_settings_bill_for_params",
                            }),
                          ),
                          invoicing_behavior: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("invoice"),
                              Schema.Literal("pending_invoice_item"),
                            ]),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literal("subscription"),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "pause_settings_params" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "pause_schedule_create_pause_params" }),
              ),
              resume: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    resume_at: Schema.StructWithRest(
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
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "resume_at_duration_params" }),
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
                    ).annotate({ title: "resume_at_params" }),
                    settings: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          billing_cycle_anchor: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("resume_at"),
                              Schema.Literal("unchanged"),
                            ]),
                          ),
                          payment_behavior: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("resume_on_payment_attempt"),
                              Schema.Literal("resume_on_payment_success"),
                            ]),
                          ),
                          proration_behavior: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("always_invoice"),
                              Schema.Literal("create_prorations"),
                              Schema.Literal("none"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "resume_settings_params" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "pause_schedule_create_resume_params" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "pause_schedules_create_params" }),
        )
          .annotate({
            description:
              "Configures the subscription's pause behavior and, optionally, its resume behavior. Only one entry is supported.",
          })
          .check(Schema.isMaxLength(1)),
      ),
      phases: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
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
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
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
                                type: Schema.Union([
                                  Schema.Literal("min_item_period_end"),
                                  Schema.Literal("phase_end"),
                                  Schema.Literal("timestamp"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "invoice_item_period_end" }),
                            start: Schema.StructWithRest(
                              Schema.Struct({
                                timestamp: Schema.optionalKey(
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
                                type: Schema.Union([
                                  Schema.Literal("max_item_period_start"),
                                  Schema.Literal("phase_start"),
                                  Schema.Literal("timestamp"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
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
                            currency: Schema.String.annotate({
                              format: "currency",
                            }),
                            product: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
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
                                Schema.isLessThanOrEqualTo(
                                  99999999999999,
                                ).annotate({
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
                ).check(Schema.isMaxLength(20)),
              ),
              application_fee_percent: Schema.optionalKey(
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
                ).annotate({ title: "automatic_tax_config" }),
              ),
              billing_cycle_anchor: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("automatic"),
                  Schema.Literal("phase_start"),
                ]),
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
                            expected:
                              "a value less than or equal to 99999999999999",
                          }),
                        ),
                      ),
                      reset_billing_cycle_anchor: Schema.optionalKey(
                        Schema.Boolean,
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "billing_thresholds_param" }),
                  Schema.Literal(""),
                ]),
              ),
              collection_method: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("charge_automatically"),
                  Schema.Literal("send_invoice"),
                ]),
              ),
              currency: Schema.optionalKey(
                Schema.String.annotate({ format: "currency" }),
              ),
              default_payment_method: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              default_tax_rates: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              description: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                  Schema.Literal(""),
                ]),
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
                    ).annotate({ title: "schedule_discounts_data_param" }),
                  ).check(Schema.isMaxLength(20)),
                  Schema.Literal(""),
                ]),
              ),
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
                ).annotate({ title: "duration_params" }),
              ),
              end_date: Schema.optionalKey(
                Schema.Number.annotate({ format: "unix-time" }).check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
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
                              name: Schema.String.check(
                                Schema.isMaxCodePoints(40),
                              ),
                              value: Schema.String.check(
                                Schema.isMaxCodePoints(140),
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
                ).annotate({ title: "schedule_phase_invoice_settings" }),
              ),
              items: Schema.Array(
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
                    discounts: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              coupon: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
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
                            title: "schedule_discounts_data_param",
                          }),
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
                          currency: Schema.String.annotate({
                            format: "currency",
                          }),
                          product: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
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
                              Schema.isLessThanOrEqualTo(
                                99999999999999,
                              ).annotate({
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
                ).annotate({ title: "configuration_item_params" }),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              on_behalf_of: Schema.optionalKey(Schema.String),
              proration_behavior: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("always_invoice"),
                  Schema.Literal("create_prorations"),
                  Schema.Literal("none"),
                ]),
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
                ).annotate({ title: "transfer_data_specs" }),
              ),
              trial: Schema.optionalKey(Schema.Boolean),
              trial_end: Schema.optionalKey(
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
          ).annotate({ title: "phase_configuration_params" }),
        ).annotate({
          description:
            "List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase.",
        }),
      ),
      start_date: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Literal("now"),
        ]).annotate({
          description:
            "When the subscription schedule starts. We recommend using `now` so that it starts the subscription immediately, and to avoid unexpected behavior due to request delays or clock skew resulting in a slightly backdated or postdated start. You can also use a Unix timestamp to backdate the subscription so that it starts on a past date, or set a future date for the subscription to start on.",
        }),
      ),
    }),
);
export type PostSubscriptionSchedulesInput =
  typeof PostSubscriptionSchedulesInput.Type;
export const GetSubscriptionSchedulesScheduleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      schedule: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetSubscriptionSchedulesScheduleInput =
  typeof GetSubscriptionSchedulesScheduleInput.Type;
export const PostSubscriptionSchedulesScheduleInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      default_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            application_fee_percent: Schema.optionalKey(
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
              ).annotate({ title: "automatic_tax_config" }),
            ),
            billing_cycle_anchor: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("automatic"),
                Schema.Literal("phase_start"),
              ]),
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
                          expected:
                            "a value less than or equal to 99999999999999",
                        }),
                      ),
                    ),
                    reset_billing_cycle_anchor: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "billing_thresholds_param" }),
                Schema.Literal(""),
              ]),
            ),
            collection_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("charge_automatically"),
                Schema.Literal("send_invoice"),
              ]),
            ),
            default_payment_method: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            description: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(500)),
                Schema.Literal(""),
              ]),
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
                            name: Schema.String.check(
                              Schema.isMaxCodePoints(40),
                            ),
                            value: Schema.String.check(
                              Schema.isMaxCodePoints(140),
                            ),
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
                title: "subscription_schedule_default_settings_param",
              }),
            ),
            on_behalf_of: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Literal("")]),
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
          title: "default_settings_params",
          description:
            "Object representing the subscription schedule's default settings.",
        }),
      ),
      end_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("cancel"),
          Schema.Literal("none"),
          Schema.Literal("release"),
          Schema.Literal("renew"),
        ]).annotate({
          description:
            "Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.",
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
      pause_schedules: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(40)),
                ),
                pause: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      pause_at: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            timestamp: Schema.optionalKey(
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
                            type: Schema.Union([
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
                        ).annotate({ title: "pause_at_params" }),
                      ),
                      settings: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            bill_for: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  outstanding_usage_through: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        type: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("none"),
                                            Schema.Literal("pause_at"),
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
                                        "pause_settings_bill_for_outstanding_usage_through_params",
                                    }),
                                  ),
                                  unused_time_from: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        type: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal(
                                              "item_current_period_start",
                                            ),
                                            Schema.Literal("none"),
                                            Schema.Literal("pause_at"),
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
                                        "pause_settings_bill_for_unused_time_from_params",
                                    }),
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
                                title: "pause_settings_bill_for_params",
                              }),
                            ),
                            invoicing_behavior: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("invoice"),
                                Schema.Literal("pending_invoice_item"),
                              ]),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literal("subscription"),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "pause_settings_params" }),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "pause_schedule_update_pause_params" }),
                ),
                resume: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        resume_at: Schema.optionalKey(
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
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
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
                                  title: "resume_at_duration_params",
                                }),
                              ),
                              timestamp: Schema.optionalKey(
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
                              type: Schema.Union([
                                Schema.Literal("duration"),
                                Schema.Literal("now"),
                                Schema.Literal("timestamp"),
                              ]),
                            }),
                            [
                              Schema.Record(
                                Schema.String,
                                Schema.Json.annotate({
                                  expected: "JSON value",
                                }),
                              ),
                            ],
                          ).annotate({ title: "resume_at_params" }),
                        ),
                        settings: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              billing_cycle_anchor: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("resume_at"),
                                  Schema.Literal("unchanged"),
                                ]),
                              ),
                              payment_behavior: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("resume_on_payment_attempt"),
                                  Schema.Literal("resume_on_payment_success"),
                                ]),
                              ),
                              proration_behavior: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("always_invoice"),
                                  Schema.Literal("create_prorations"),
                                  Schema.Literal("none"),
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
                          ).annotate({ title: "resume_settings_params" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title: "pause_schedule_update_resume_params",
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
            ).annotate({ title: "pause_schedules_update_params" }),
          ).check(Schema.isMaxLength(1)),
          Schema.Literal(""),
        ]).annotate({
          description:
            'The subscription\'s pause behavior and optional resume behavior. You can provide one entry. Include its `key` to update an existing pause schedule. Omit `pause_schedules` to leave the existing schedule unchanged, or pass an empty string (`""`) to clear it.',
        }),
      ),
      phases: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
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
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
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
                                type: Schema.Union([
                                  Schema.Literal("min_item_period_end"),
                                  Schema.Literal("phase_end"),
                                  Schema.Literal("timestamp"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
                                ),
                              ],
                            ).annotate({ title: "invoice_item_period_end" }),
                            start: Schema.StructWithRest(
                              Schema.Struct({
                                timestamp: Schema.optionalKey(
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
                                type: Schema.Union([
                                  Schema.Literal("max_item_period_start"),
                                  Schema.Literal("phase_start"),
                                  Schema.Literal("timestamp"),
                                ]),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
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
                            currency: Schema.String.annotate({
                              format: "currency",
                            }),
                            product: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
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
                                Schema.isLessThanOrEqualTo(
                                  99999999999999,
                                ).annotate({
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
                ).check(Schema.isMaxLength(20)),
              ),
              application_fee_percent: Schema.optionalKey(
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
                ).annotate({ title: "automatic_tax_config" }),
              ),
              billing_cycle_anchor: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("automatic"),
                  Schema.Literal("phase_start"),
                ]),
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
                            expected:
                              "a value less than or equal to 99999999999999",
                          }),
                        ),
                      ),
                      reset_billing_cycle_anchor: Schema.optionalKey(
                        Schema.Boolean,
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "billing_thresholds_param" }),
                  Schema.Literal(""),
                ]),
              ),
              collection_method: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("charge_automatically"),
                  Schema.Literal("send_invoice"),
                ]),
              ),
              default_payment_method: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              default_tax_rates: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              description: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                  Schema.Literal(""),
                ]),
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
                    ).annotate({ title: "schedule_discounts_data_param" }),
                  ).check(Schema.isMaxLength(20)),
                  Schema.Literal(""),
                ]),
              ),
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
                ).annotate({ title: "duration_params" }),
              ),
              end_date: Schema.optionalKey(
                Schema.Union([
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                  Schema.Literal("now"),
                ]),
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
                              name: Schema.String.check(
                                Schema.isMaxCodePoints(40),
                              ),
                              value: Schema.String.check(
                                Schema.isMaxCodePoints(140),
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
                ).annotate({ title: "schedule_phase_invoice_settings" }),
              ),
              items: Schema.Array(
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
                    discounts: Schema.optionalKey(
                      Schema.Union([
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              coupon: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              discount: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              promotion_code: Schema.optionalKey(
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
                            title: "schedule_discounts_data_param",
                          }),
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
                          currency: Schema.String.annotate({
                            format: "currency",
                          }),
                          product: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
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
                              Schema.isLessThanOrEqualTo(
                                99999999999999,
                              ).annotate({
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
                ).annotate({ title: "configuration_item_params" }),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              on_behalf_of: Schema.optionalKey(Schema.String),
              proration_behavior: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("always_invoice"),
                  Schema.Literal("create_prorations"),
                  Schema.Literal("none"),
                ]),
              ),
              start_date: Schema.optionalKey(
                Schema.Union([
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                  Schema.Literal("now"),
                ]),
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
                ).annotate({ title: "transfer_data_specs" }),
              ),
              trial: Schema.optionalKey(Schema.Boolean),
              trial_end: Schema.optionalKey(
                Schema.Union([
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                  Schema.Literal("now"),
                ]),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "phase_configuration_params" }),
        ).annotate({
          description:
            "List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase. Note that past phases can be omitted.",
        }),
      ),
      proration_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always_invoice"),
          Schema.Literal("create_prorations"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "If the update changes the billing configuration (item price, quantity, etc.) of the current phase, indicates how prorations from this change should be handled. The default value is `create_prorations`.",
        }),
      ),
      schedule: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionSchedulesScheduleInput =
  typeof PostSubscriptionSchedulesScheduleInput.Type;
export const PostSubscriptionSchedulesScheduleCancelInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
            "If the subscription schedule is `active`, indicates if a final invoice will be generated that contains any un-invoiced metered usage and new/pending proration invoice items. Defaults to `true`.",
        }),
      ),
      prorate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If the subscription schedule is `active`, indicates if the cancellation should be prorated. Defaults to `true`.",
        }),
      ),
      schedule: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionSchedulesScheduleCancelInput =
  typeof PostSubscriptionSchedulesScheduleCancelInput.Type;
export const PostSubscriptionSchedulesScheduleReleaseInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      preserve_cancel_date: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Keep any cancellation on the subscription that the schedule has set",
        }),
      ),
      schedule: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSubscriptionSchedulesScheduleReleaseInput =
  typeof PostSubscriptionSchedulesScheduleReleaseInput.Type;
export const GetSubscriptionSchedulesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetSubscriptionSchedulesError =
  typeof GetSubscriptionSchedulesError.Type;
export const PostSubscriptionSchedulesError = GetSubscriptionSchedulesError;
export type PostSubscriptionSchedulesError =
  typeof PostSubscriptionSchedulesError.Type;
export const GetSubscriptionSchedulesScheduleError =
  GetSubscriptionSchedulesError;
export type GetSubscriptionSchedulesScheduleError =
  typeof GetSubscriptionSchedulesScheduleError.Type;
export const PostSubscriptionSchedulesScheduleError =
  GetSubscriptionSchedulesError;
export type PostSubscriptionSchedulesScheduleError =
  typeof PostSubscriptionSchedulesScheduleError.Type;
export const PostSubscriptionSchedulesScheduleCancelError =
  GetSubscriptionSchedulesError;
export type PostSubscriptionSchedulesScheduleCancelError =
  typeof PostSubscriptionSchedulesScheduleCancelError.Type;
export const PostSubscriptionSchedulesScheduleReleaseError =
  GetSubscriptionSchedulesError;
export type PostSubscriptionSchedulesScheduleReleaseError =
  typeof PostSubscriptionSchedulesScheduleReleaseError.Type;
export const GetSubscriptionSchedulesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripesubscription_schedule),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_40),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "SubscriptionSchedulesResourceScheduleList",
      description: "",
    }),
);
export type GetSubscriptionSchedulesOutput =
  typeof GetSubscriptionSchedulesOutput.Type;
export const PostSubscriptionSchedulesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripesubscription_schedule,
);
export type PostSubscriptionSchedulesOutput =
  typeof PostSubscriptionSchedulesOutput.Type;
export const GetSubscriptionSchedulesScheduleOutput =
  PostSubscriptionSchedulesOutput;
export type GetSubscriptionSchedulesScheduleOutput =
  typeof GetSubscriptionSchedulesScheduleOutput.Type;
export const PostSubscriptionSchedulesScheduleOutput =
  PostSubscriptionSchedulesOutput;
export type PostSubscriptionSchedulesScheduleOutput =
  typeof PostSubscriptionSchedulesScheduleOutput.Type;
export const PostSubscriptionSchedulesScheduleCancelOutput =
  PostSubscriptionSchedulesOutput;
export type PostSubscriptionSchedulesScheduleCancelOutput =
  typeof PostSubscriptionSchedulesScheduleCancelOutput.Type;
export const PostSubscriptionSchedulesScheduleReleaseOutput =
  PostSubscriptionSchedulesOutput;
export type PostSubscriptionSchedulesScheduleReleaseOutput =
  typeof PostSubscriptionSchedulesScheduleReleaseOutput.Type;

/**
 * The GetSubscriptionSchedulesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSubscriptionSchedulesOperation: StripeOperation & {
  readonly input: typeof GetSubscriptionSchedulesInput;
  readonly output: typeof GetSubscriptionSchedulesOutput;
  readonly error: typeof GetSubscriptionSchedulesError;
} = {
  name: "GetSubscriptionSchedules",
  method: "GET",
  path: "/v1/subscription_schedules",
  pathParameters: [],
  queryParameters: [
    "canceled_at",
    "completed_at",
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "released_at",
    "scheduled",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSubscriptionSchedulesInput,
  output: GetSubscriptionSchedulesOutput,
  error: GetSubscriptionSchedulesError,
};
/**
 * The PostSubscriptionSchedulesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionSchedulesOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionSchedulesInput;
  readonly output: typeof PostSubscriptionSchedulesOutput;
  readonly error: typeof PostSubscriptionSchedulesError;
} = {
  name: "PostSubscriptionSchedules",
  method: "POST",
  path: "/v1/subscription_schedules",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionSchedulesInput,
  output: PostSubscriptionSchedulesOutput,
  error: PostSubscriptionSchedulesError,
};
/**
 * The GetSubscriptionSchedulesScheduleOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSubscriptionSchedulesScheduleOperation: StripeOperation & {
  readonly input: typeof GetSubscriptionSchedulesScheduleInput;
  readonly output: typeof GetSubscriptionSchedulesScheduleOutput;
  readonly error: typeof GetSubscriptionSchedulesScheduleError;
} = {
  name: "GetSubscriptionSchedulesSchedule",
  method: "GET",
  path: "/v1/subscription_schedules/{schedule}",
  pathParameters: ["schedule"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSubscriptionSchedulesScheduleInput,
  output: GetSubscriptionSchedulesScheduleOutput,
  error: GetSubscriptionSchedulesScheduleError,
};
/**
 * The PostSubscriptionSchedulesScheduleOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionSchedulesScheduleOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionSchedulesScheduleInput;
  readonly output: typeof PostSubscriptionSchedulesScheduleOutput;
  readonly error: typeof PostSubscriptionSchedulesScheduleError;
} = {
  name: "PostSubscriptionSchedulesSchedule",
  method: "POST",
  path: "/v1/subscription_schedules/{schedule}",
  pathParameters: ["schedule"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionSchedulesScheduleInput,
  output: PostSubscriptionSchedulesScheduleOutput,
  error: PostSubscriptionSchedulesScheduleError,
};
/**
 * The PostSubscriptionSchedulesScheduleCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionSchedulesScheduleCancelOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionSchedulesScheduleCancelInput;
  readonly output: typeof PostSubscriptionSchedulesScheduleCancelOutput;
  readonly error: typeof PostSubscriptionSchedulesScheduleCancelError;
} = {
  name: "PostSubscriptionSchedulesScheduleCancel",
  method: "POST",
  path: "/v1/subscription_schedules/{schedule}/cancel",
  pathParameters: ["schedule"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionSchedulesScheduleCancelInput,
  output: PostSubscriptionSchedulesScheduleCancelOutput,
  error: PostSubscriptionSchedulesScheduleCancelError,
};
/**
 * The PostSubscriptionSchedulesScheduleReleaseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSubscriptionSchedulesScheduleReleaseOperation: StripeOperation & {
  readonly input: typeof PostSubscriptionSchedulesScheduleReleaseInput;
  readonly output: typeof PostSubscriptionSchedulesScheduleReleaseOutput;
  readonly error: typeof PostSubscriptionSchedulesScheduleReleaseError;
} = {
  name: "PostSubscriptionSchedulesScheduleRelease",
  method: "POST",
  path: "/v1/subscription_schedules/{schedule}/release",
  pathParameters: ["schedule"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSubscriptionSchedulesScheduleReleaseInput,
  output: PostSubscriptionSchedulesScheduleReleaseOutput,
  error: PostSubscriptionSchedulesScheduleReleaseError,
};
/**
 * The makeSubscriptionSchedulesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeSubscriptionSchedulesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetSubscriptionSchedules function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetSubscriptionSchedules = Effect.fn(
      "subscriptionSchedules.GetSubscriptionSchedules",
    )(function* (input: GetSubscriptionSchedulesInput) {
      const response: GetSubscriptionSchedulesOutput = yield* client.invoke(
        GetSubscriptionSchedulesOperation,
        input,
      );
      return response;
    });
    /**
     * The PostSubscriptionSchedules function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostSubscriptionSchedules = Effect.fn(
      "subscriptionSchedules.PostSubscriptionSchedules",
    )(function* (input: PostSubscriptionSchedulesInput) {
      const response: PostSubscriptionSchedulesOutput = yield* client.invoke(
        PostSubscriptionSchedulesOperation,
        input,
      );
      return response;
    });
    /**
     * The GetSubscriptionSchedulesSchedule function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetSubscriptionSchedulesSchedule = Effect.fn(
      "subscriptionSchedules.GetSubscriptionSchedulesSchedule",
    )(function* (input: GetSubscriptionSchedulesScheduleInput) {
      const response: GetSubscriptionSchedulesScheduleOutput =
        yield* client.invoke(GetSubscriptionSchedulesScheduleOperation, input);
      return response;
    });
    /**
     * The PostSubscriptionSchedulesSchedule function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostSubscriptionSchedulesSchedule = Effect.fn(
      "subscriptionSchedules.PostSubscriptionSchedulesSchedule",
    )(function* (input: PostSubscriptionSchedulesScheduleInput) {
      const response: PostSubscriptionSchedulesScheduleOutput =
        yield* client.invoke(PostSubscriptionSchedulesScheduleOperation, input);
      return response;
    });
    /**
     * The PostSubscriptionSchedulesScheduleCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostSubscriptionSchedulesScheduleCancel = Effect.fn(
      "subscriptionSchedules.PostSubscriptionSchedulesScheduleCancel",
    )(function* (input: PostSubscriptionSchedulesScheduleCancelInput) {
      const response: PostSubscriptionSchedulesScheduleCancelOutput =
        yield* client.invoke(
          PostSubscriptionSchedulesScheduleCancelOperation,
          input,
        );
      return response;
    });
    /**
     * The PostSubscriptionSchedulesScheduleRelease function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostSubscriptionSchedulesScheduleRelease = Effect.fn(
      "subscriptionSchedules.PostSubscriptionSchedulesScheduleRelease",
    )(function* (input: PostSubscriptionSchedulesScheduleReleaseInput) {
      const response: PostSubscriptionSchedulesScheduleReleaseOutput =
        yield* client.invoke(
          PostSubscriptionSchedulesScheduleReleaseOperation,
          input,
        );
      return response;
    });
    return {
      GetSubscriptionSchedules,
      PostSubscriptionSchedules,
      GetSubscriptionSchedulesSchedule,
      PostSubscriptionSchedulesSchedule,
      PostSubscriptionSchedulesScheduleCancel,
      PostSubscriptionSchedulesScheduleRelease,
    };
  },
);
