// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core/resource/model";
import {
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6,
  StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7,
} from "./StripeSubscriptionSchedulePropsValidators.js";

export type StripeSubscriptionScheduleProps = {
  readonly billing_mode?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties;
  readonly customer?: string;
  readonly customer_account?: string;
  readonly default_settings?: {
    readonly application_fee_percent?: number;
    readonly automatic_tax?: {
      readonly enabled: boolean;
      readonly liability?: {
        readonly account?: string;
        readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
    readonly billing_cycle_anchor?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1;
    readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2;
    readonly collection_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3;
    readonly default_payment_method?: string;
    readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4;
    readonly invoice_settings?: {
      readonly account_tax_ids?: globalThis.ReadonlyArray<string> | "";
      readonly custom_fields?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5;
      readonly days_until_due?: number;
      readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6;
      readonly footer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7;
      readonly issuer?: {
        readonly account?: string;
        readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8;
      } & { readonly [x: string]: Schema.Json };
    } & { readonly [x: string]: Schema.Json };
    readonly on_behalf_of?: string | "";
    readonly transfer_data?:
      | ({ readonly amount_percent?: number; readonly destination: string } & {
          readonly [x: string]: Schema.Json;
        })
      | "";
  } & { readonly [x: string]: Schema.Json };
  readonly end_behavior?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9;
  readonly expand?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems;
  readonly from_subscription?: string;
  readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10;
  readonly pause_schedules?: StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1;
  readonly phases?: globalThis.ReadonlyArray<
    {
      readonly add_invoice_items?: globalThis.ReadonlyArray<
        {
          readonly discountable?: boolean;
          readonly discounts?: globalThis.ReadonlyArray<
            {
              readonly coupon?: string;
              readonly discount?: string;
              readonly promotion_code?: string;
            } & { readonly [x: string]: Schema.Json }
          >;
          readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1;
          readonly period?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2;
          readonly price?: string;
          readonly price_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3;
          readonly quantity?: number;
          readonly tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly application_fee_percent?: number;
      readonly automatic_tax?: {
        readonly enabled: boolean;
        readonly liability?: {
          readonly account?: string;
          readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
      readonly billing_cycle_anchor?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13;
      readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14;
      readonly collection_method?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15;
      readonly currency?: string;
      readonly default_payment_method?: string;
      readonly default_tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16;
      readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17;
      readonly discounts?:
        | globalThis.ReadonlyArray<
            {
              readonly coupon?: string;
              readonly discount?: string;
              readonly promotion_code?: string;
            } & { readonly [x: string]: Schema.Json }
          >
        | "";
      readonly duration?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4;
      readonly end_date?: number;
      readonly invoice_settings?: {
        readonly account_tax_ids?: globalThis.ReadonlyArray<string> | "";
        readonly custom_fields?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18;
        readonly days_until_due?: number;
        readonly description?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19;
        readonly footer?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20;
        readonly issuer?: {
          readonly account?: string;
          readonly type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
      readonly items: globalThis.ReadonlyArray<
        {
          readonly billing_thresholds?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22;
          readonly discounts?:
            | globalThis.ReadonlyArray<
                {
                  readonly coupon?: string;
                  readonly discount?: string;
                  readonly promotion_code?: string;
                } & { readonly [x: string]: Schema.Json }
              >
            | "";
          readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5;
          readonly price?: string;
          readonly price_data?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6;
          readonly quantity?: number;
          readonly tax_rates?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23;
        } & { readonly [x: string]: Schema.Json }
      >;
      readonly metadata?: StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7;
      readonly on_behalf_of?: string;
      readonly proration_behavior?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24;
      readonly transfer_data?: {
        readonly amount_percent?: number;
        readonly destination: string;
      } & { readonly [x: string]: Schema.Json };
      readonly trial?: boolean;
      readonly trial_end?: number;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly start_date?: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25;
};

export const StripeSubscriptionScheduleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "stripe",
    service: "billing",
    resource: "subscription-schedule",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/SubscriptionScheduleId"],
  });
export const StripeSubscriptionSchedulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    billing_mode: Schema.optionalKey(
      StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties,
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the customer to create the subscription schedule for.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The identifier of the account to create the subscription schedule for.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    default_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          application_fee_percent: Schema.optionalKey(
            Schema.Finite.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ).check(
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
                      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives,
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
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_1,
          ),
          billing_thresholds: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_2,
          ),
          collection_method: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_3,
          ),
          default_payment_method: Schema.optionalKey(
            Schema.String.check(
              Schema.isMaxCodePoints(5000).annotate({
                expected: "a string with at most 5000 code points",
              }),
            ),
          ),
          description: Schema.optionalKey(
            StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_4,
          ),
          invoice_settings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_tax_ids: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
                      Schema.String.check(
                        Schema.isMaxCodePoints(5000).annotate({
                          expected: "a string with at most 5000 code points",
                        }),
                      ),
                    ).check(
                      Schema.isMaxLength(100).annotate({
                        expected: "a value with a length of at most 100",
                      }),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                custom_fields: Schema.optionalKey(
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_5,
                ),
                days_until_due: Schema.optionalKey(
                  Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(1826).annotate({
                      expected: "a value less than or equal to 1826",
                    }),
                  ),
                ),
                description: Schema.optionalKey(
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_6,
                ),
                footer: Schema.optionalKey(
                  StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_7,
                ),
                issuer: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      account: Schema.optionalKey(Schema.String),
                      type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_8,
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
                    Schema.Finite.check(
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ).check(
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
      StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_9,
    ),
    expand: Schema.optionalKey(
      StripeSubscriptionSchedulePropsSchemaInputResourceInputItems,
    ),
    from_subscription: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Migrate an existing subscription to be managed by a subscription schedule. If this parameter is set, a subscription schedule will be created using the subscription's item(s), set to auto-renew using the subscription's interval. When using this parameter, other parameters (such as phase values) cannot be set. To create a subscription schedule with other modifications, we recommend making two separate API calls.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    metadata: Schema.optionalKey(
      StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_10,
    ),
    pause_schedules: Schema.optionalKey(
      StripeSubscriptionSchedulePropsSchemaInputResourceInputItems_1,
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
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            discount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            promotion_code: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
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
                    ),
                    metadata: Schema.optionalKey(
                      StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_1,
                    ),
                    period: Schema.optionalKey(
                      StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_2,
                    ),
                    price: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isMaxCodePoints(5000).annotate({
                          expected: "a string with at most 5000 code points",
                        }),
                      ),
                    ),
                    price_data: Schema.optionalKey(
                      StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_3,
                    ),
                    quantity: Schema.optionalKey(
                      Schema.Int.check(
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                    ),
                    tax_rates: Schema.optionalKey(
                      StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_11,
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "add_invoice_item_entry" }),
              ).check(
                Schema.isMaxLength(20).annotate({
                  expected: "a value with a length of at most 20",
                }),
              ),
            ),
            application_fee_percent: Schema.optionalKey(
              Schema.Finite.check(
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
                }),
              ).check(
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
                        type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_12,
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
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_13,
            ),
            billing_thresholds: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_14,
            ),
            collection_method: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_15,
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({ format: "currency" }),
            ),
            default_payment_method: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(5000).annotate({
                  expected: "a string with at most 5000 code points",
                }),
              ),
            ),
            default_tax_rates: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_16,
            ),
            description: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_17,
            ),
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
                  ).annotate({ title: "schedule_discounts_data_param" }),
                ).check(
                  Schema.isMaxLength(20).annotate({
                    expected: "a value with a length of at most 20",
                  }),
                ),
                Schema.Literal(""),
              ]),
            ),
            duration: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_4,
            ),
            end_date: Schema.optionalKey(
              Schema.Number.annotate({ format: "unix-time" })
                .check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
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
                        Schema.String.check(
                          Schema.isMaxCodePoints(5000).annotate({
                            expected: "a string with at most 5000 code points",
                          }),
                        ),
                      ).check(
                        Schema.isMaxLength(100).annotate({
                          expected: "a value with a length of at most 100",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  custom_fields: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_18,
                  ),
                  days_until_due: Schema.optionalKey(
                    Schema.Int.check(
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ).check(
                      Schema.isLessThanOrEqualTo(1826).annotate({
                        expected: "a value less than or equal to 1826",
                      }),
                    ),
                  ),
                  description: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_19,
                  ),
                  footer: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_20,
                  ),
                  issuer: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        account: Schema.optionalKey(Schema.String),
                        type: StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_21,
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
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_22,
                  ),
                  discounts: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            coupon: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            discount: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            promotion_code: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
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
                        ).annotate({ title: "schedule_discounts_data_param" }),
                      ).check(
                        Schema.isMaxLength(20).annotate({
                          expected: "a value with a length of at most 20",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  metadata: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_5,
                  ),
                  price: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isMaxCodePoints(5000).annotate({
                        expected: "a string with at most 5000 code points",
                      }),
                    ),
                  ),
                  price_data: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_6,
                  ),
                  quantity: Schema.optionalKey(
                    Schema.Int.check(
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ),
                  ),
                  tax_rates: Schema.optionalKey(
                    StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_23,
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
              StripeSubscriptionSchedulePropsSchemaInputResourceInputProperties_7,
            ),
            on_behalf_of: Schema.optionalKey(Schema.String),
            proration_behavior: Schema.optionalKey(
              StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_24,
            ),
            transfer_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  amount_percent: Schema.optionalKey(
                    Schema.Finite.check(
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ).check(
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
              Schema.Number.annotate({ format: "unix-time" })
                .check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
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
      StripeSubscriptionSchedulePropsSchemaInputResourceInputAlternatives_25,
    ),
  }),
  StripeSubscriptionScheduleResourceSchema,
);
