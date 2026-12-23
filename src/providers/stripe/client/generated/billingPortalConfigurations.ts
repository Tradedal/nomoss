// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripebilling_portal_configuration } from "./models/billing.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_8 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetBillingPortalConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(Schema.Boolean),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      is_default: Schema.optionalKey(Schema.Boolean),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetBillingPortalConfigurationsInput =
  typeof GetBillingPortalConfigurationsInput.Type;
export const PostBillingPortalConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      business_profile: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            headline: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(60)),
                Schema.Literal(""),
              ]),
            ),
            privacy_policy_url: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(2048),
              ),
            ),
            terms_of_service_url: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(2048),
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
          title: "business_profile_create_param",
          description:
            "The business information shown to customers in the portal.",
        }),
      ),
      default_return_url: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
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
      features: Schema.StructWithRest(
        Schema.Struct({
          browser_binding: Schema.optionalKey(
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
            ).annotate({ title: "browser_binding_param" }),
          ),
          customer_update: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                allowed_updates: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
                      Schema.Union([
                        Schema.Literal("address"),
                        Schema.Literal("email"),
                        Schema.Literal("name"),
                        Schema.Literal("phone"),
                        Schema.Literal("shipping"),
                        Schema.Literal("tax_id"),
                      ]),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                enabled: Schema.Boolean,
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "customer_update_creation_param" }),
          ),
          invoice_history: Schema.optionalKey(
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
            ).annotate({ title: "invoice_list_param" }),
          ),
          payment_method_update: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                payment_method_configuration: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
            ).annotate({ title: "payment_method_update_param" }),
          ),
          subscription_cancel: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cancellation_reason: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      enabled: Schema.Boolean,
                      feedback_options: Schema.optionalKey(
                        Schema.Union([
                          Schema.Array(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      options: Schema.Union([
                        Schema.Array(
                          Schema.Union([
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
                    title: "subscription_cancellation_reason_creation_param",
                  }),
                ),
                enabled: Schema.Boolean,
                mode: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("at_period_end"),
                    Schema.Literal("immediately"),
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
            ).annotate({ title: "subscription_cancel_creation_param" }),
          ),
          subscription_pause: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                duration: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      interval_options: Schema.optionalKey(
                        Schema.Union([
                          Schema.Array(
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
                            ).annotate({
                              title: "subscription_pause_interval_option_param",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      type: Schema.Union([
                        Schema.Literal("indefinite"),
                        Schema.Literal("interval_options"),
                      ]),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "subscription_pause_duration_param" }),
                ),
                enabled: Schema.optionalKey(Schema.Boolean),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "subscription_pause_param" }),
          ),
          subscription_update: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                billing_cycle_anchor: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("now"),
                    Schema.Literal("unchanged"),
                  ]),
                ),
                default_allowed_updates: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
                      Schema.Union([
                        Schema.Literal("price"),
                        Schema.Literal("promotion_code"),
                        Schema.Literal("quantity"),
                      ]),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                enabled: Schema.Boolean,
                products: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          adjustable_quantity: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                enabled: Schema.Boolean,
                                maximum: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(2).annotate({
                                      expected:
                                        "a value greater than or equal to 2",
                                    }),
                                  ),
                                ),
                                minimum: Schema.optionalKey(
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
                            ).annotate({
                              title:
                                "subscription_update_product_adjustable_quantity_param",
                            }),
                          ),
                          prices: Schema.Array(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          product: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "subscription_update_product_param",
                      }),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                proration_behavior: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("always_invoice"),
                    Schema.Literal("create_prorations"),
                    Schema.Literal("none"),
                  ]),
                ),
                schedule_at_period_end: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      conditions: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              type: Schema.Union([
                                Schema.Literal("decreasing_item_amount"),
                                Schema.Literal("shortening_interval"),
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
                          ).annotate({
                            title:
                              "schedule_update_at_period_end_condition_param",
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
                    title: "schedule_update_at_period_end_creating_param",
                  }),
                ),
                trial_update_behavior: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("continue_trial"),
                    Schema.Literal("end_trial"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "subscription_update_creation_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "features_creation_param",
        description: "Information about the features available in the portal.",
      }),
      login_page: Schema.optionalKey(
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
        ).annotate({
          title: "login_page_create_param",
          description:
            "The hosted login page for this configuration. Learn more about the portal login page in our [integration docs](https://docs.stripe.com/customer-management/activate-no-code-customer-portal#share).",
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
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(256)),
          Schema.Literal(""),
        ]).annotate({ description: "The name of the configuration." }),
      ),
    }),
  );
export type PostBillingPortalConfigurationsInput =
  typeof PostBillingPortalConfigurationsInput.Type;
export const GetBillingPortalConfigurationsConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      configuration: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetBillingPortalConfigurationsConfigurationInput =
  typeof GetBillingPortalConfigurationsConfigurationInput.Type;
export const PostBillingPortalConfigurationsConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the configuration is active and can be used to create portal sessions.",
        }),
      ),
      business_profile: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            headline: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(60)),
                Schema.Literal(""),
              ]),
            ),
            privacy_policy_url: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(2048),
                ),
                Schema.Literal(""),
              ]),
            ),
            terms_of_service_url: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(2048),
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
        ).annotate({
          title: "business_profile_update_param",
          description:
            "The business information shown to customers in the portal.",
        }),
      ),
      default_return_url: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(2048),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The default URL to redirect customers to when they click on the portal's link to return to your website. This can be [overridden](https://docs.stripe.com/api/customer_portal/sessions/create#create_portal_session-return_url) when creating the session.",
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
      features: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            browser_binding: Schema.optionalKey(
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
              ).annotate({ title: "browser_binding_param" }),
            ),
            customer_update: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  allowed_updates: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.Union([
                          Schema.Literal("address"),
                          Schema.Literal("email"),
                          Schema.Literal("name"),
                          Schema.Literal("phone"),
                          Schema.Literal("shipping"),
                          Schema.Literal("tax_id"),
                        ]),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  enabled: Schema.optionalKey(Schema.Boolean),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "customer_update_updating_param" }),
            ),
            invoice_history: Schema.optionalKey(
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
              ).annotate({ title: "invoice_list_param" }),
            ),
            payment_method_update: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  enabled: Schema.Boolean,
                  payment_method_configuration: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({ title: "payment_method_update_param" }),
            ),
            subscription_cancel: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  cancellation_reason: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        enabled: Schema.Boolean,
                        feedback_options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.Union([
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
                      title: "subscription_cancellation_reason_updating_param",
                    }),
                  ),
                  enabled: Schema.optionalKey(Schema.Boolean),
                  mode: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("at_period_end"),
                      Schema.Literal("immediately"),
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
              ).annotate({ title: "subscription_cancel_updating_param" }),
            ),
            subscription_pause: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  duration: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        interval_options: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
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
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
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
                                  "subscription_pause_interval_option_param",
                              }),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        type: Schema.Union([
                          Schema.Literal("indefinite"),
                          Schema.Literal("interval_options"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "subscription_pause_duration_param" }),
                  ),
                  enabled: Schema.optionalKey(Schema.Boolean),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "subscription_pause_param" }),
            ),
            subscription_update: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  billing_cycle_anchor: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("now"),
                      Schema.Literal("unchanged"),
                    ]),
                  ),
                  default_allowed_updates: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.Union([
                          Schema.Literal("price"),
                          Schema.Literal("promotion_code"),
                          Schema.Literal("quantity"),
                        ]),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  enabled: Schema.optionalKey(Schema.Boolean),
                  products: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            adjustable_quantity: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  enabled: Schema.Boolean,
                                  maximum: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(2).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 2",
                                        },
                                      ),
                                    ),
                                  ),
                                  minimum: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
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
                                  "subscription_update_product_adjustable_quantity_param",
                              }),
                            ),
                            prices: Schema.Array(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            product: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "subscription_update_product_param",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  proration_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("always_invoice"),
                      Schema.Literal("create_prorations"),
                      Schema.Literal("none"),
                    ]),
                  ),
                  schedule_at_period_end: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        conditions: Schema.optionalKey(
                          Schema.Union([
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  type: Schema.Union([
                                    Schema.Literal("decreasing_item_amount"),
                                    Schema.Literal("shortening_interval"),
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
                              ).annotate({
                                title:
                                  "schedule_update_at_period_end_condition_param",
                              }),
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
                    ).annotate({
                      title: "schedule_update_at_period_end_updating_param",
                    }),
                  ),
                  trial_update_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("continue_trial"),
                      Schema.Literal("end_trial"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "subscription_update_updating_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "features_updating_param",
          description:
            "Information about the features available in the portal.",
        }),
      ),
      login_page: Schema.optionalKey(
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
        ).annotate({
          title: "login_page_update_param",
          description:
            "The hosted login page for this configuration. Learn more about the portal login page in our [integration docs](https://docs.stripe.com/customer-management/activate-no-code-customer-portal#share).",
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
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(256)),
          Schema.Literal(""),
        ]).annotate({ description: "The name of the configuration." }),
      ),
      configuration: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostBillingPortalConfigurationsConfigurationInput =
  typeof PostBillingPortalConfigurationsConfigurationInput.Type;
export const GetBillingPortalConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripebilling_portal_configuration),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_8),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "PortalPublicResourceConfigurationList",
      description: "",
    }),
  );
export type GetBillingPortalConfigurationsOutput =
  typeof GetBillingPortalConfigurationsOutput.Type;
export const PostBillingPortalConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripebilling_portal_configuration);
export type PostBillingPortalConfigurationsOutput =
  typeof PostBillingPortalConfigurationsOutput.Type;
export const GetBillingPortalConfigurationsConfigurationOutput =
  PostBillingPortalConfigurationsOutput;
export type GetBillingPortalConfigurationsConfigurationOutput =
  typeof GetBillingPortalConfigurationsConfigurationOutput.Type;
export const PostBillingPortalConfigurationsConfigurationOutput =
  PostBillingPortalConfigurationsOutput;
export type PostBillingPortalConfigurationsConfigurationOutput =
  typeof PostBillingPortalConfigurationsConfigurationOutput.Type;
export const GetBillingPortalConfigurationsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetBillingPortalConfigurationsError =
  typeof GetBillingPortalConfigurationsError.Type;
export const PostBillingPortalConfigurationsError =
  GetBillingPortalConfigurationsError;
export type PostBillingPortalConfigurationsError =
  typeof PostBillingPortalConfigurationsError.Type;
export const GetBillingPortalConfigurationsConfigurationError =
  GetBillingPortalConfigurationsError;
export type GetBillingPortalConfigurationsConfigurationError =
  typeof GetBillingPortalConfigurationsConfigurationError.Type;
export const PostBillingPortalConfigurationsConfigurationError =
  GetBillingPortalConfigurationsError;
export type PostBillingPortalConfigurationsConfigurationError =
  typeof PostBillingPortalConfigurationsConfigurationError.Type;

/**
 * The GetBillingPortalConfigurationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingPortalConfigurationsOperation: StripeOperation & {
  readonly input: typeof GetBillingPortalConfigurationsInput;
  readonly output: typeof GetBillingPortalConfigurationsOutput;
  readonly error: typeof GetBillingPortalConfigurationsError;
} = {
  name: "GetBillingPortalConfigurations",
  method: "GET",
  path: "/v1/billing_portal/configurations",
  pathParameters: [],
  queryParameters: [
    "active",
    "ending_before",
    "expand",
    "is_default",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingPortalConfigurationsInput,
  output: GetBillingPortalConfigurationsOutput,
  error: GetBillingPortalConfigurationsError,
};
/**
 * The PostBillingPortalConfigurationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingPortalConfigurationsOperation: StripeOperation & {
  readonly input: typeof PostBillingPortalConfigurationsInput;
  readonly output: typeof PostBillingPortalConfigurationsOutput;
  readonly error: typeof PostBillingPortalConfigurationsError;
} = {
  name: "PostBillingPortalConfigurations",
  method: "POST",
  path: "/v1/billing_portal/configurations",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingPortalConfigurationsInput,
  output: PostBillingPortalConfigurationsOutput,
  error: PostBillingPortalConfigurationsError,
};
/**
 * The GetBillingPortalConfigurationsConfigurationOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingPortalConfigurationsConfigurationOperation: StripeOperation & {
  readonly input: typeof GetBillingPortalConfigurationsConfigurationInput;
  readonly output: typeof GetBillingPortalConfigurationsConfigurationOutput;
  readonly error: typeof GetBillingPortalConfigurationsConfigurationError;
} = {
  name: "GetBillingPortalConfigurationsConfiguration",
  method: "GET",
  path: "/v1/billing_portal/configurations/{configuration}",
  pathParameters: ["configuration"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingPortalConfigurationsConfigurationInput,
  output: GetBillingPortalConfigurationsConfigurationOutput,
  error: GetBillingPortalConfigurationsConfigurationError,
};
/**
 * The PostBillingPortalConfigurationsConfigurationOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingPortalConfigurationsConfigurationOperation: StripeOperation & {
  readonly input: typeof PostBillingPortalConfigurationsConfigurationInput;
  readonly output: typeof PostBillingPortalConfigurationsConfigurationOutput;
  readonly error: typeof PostBillingPortalConfigurationsConfigurationError;
} = {
  name: "PostBillingPortalConfigurationsConfiguration",
  method: "POST",
  path: "/v1/billing_portal/configurations/{configuration}",
  pathParameters: ["configuration"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingPortalConfigurationsConfigurationInput,
  output: PostBillingPortalConfigurationsConfigurationOutput,
  error: PostBillingPortalConfigurationsConfigurationError,
};
/**
 * The makeBillingPortalConfigurationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeBillingPortalConfigurationsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetBillingPortalConfigurations function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetBillingPortalConfigurations = Effect.fn(
      "billingPortalConfigurations.GetBillingPortalConfigurations",
    )(function* (input: GetBillingPortalConfigurationsInput) {
      const response: GetBillingPortalConfigurationsOutput =
        yield* client.invoke(GetBillingPortalConfigurationsOperation, input);
      return response;
    });
    /**
     * The PostBillingPortalConfigurations function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingPortalConfigurations = Effect.fn(
      "billingPortalConfigurations.PostBillingPortalConfigurations",
    )(function* (input: PostBillingPortalConfigurationsInput) {
      const response: PostBillingPortalConfigurationsOutput =
        yield* client.invoke(PostBillingPortalConfigurationsOperation, input);
      return response;
    });
    /**
     * The GetBillingPortalConfigurationsConfiguration function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetBillingPortalConfigurationsConfiguration = Effect.fn(
      "billingPortalConfigurations.GetBillingPortalConfigurationsConfiguration",
    )(function* (input: GetBillingPortalConfigurationsConfigurationInput) {
      const response: GetBillingPortalConfigurationsConfigurationOutput =
        yield* client.invoke(
          GetBillingPortalConfigurationsConfigurationOperation,
          input,
        );
      return response;
    });
    /**
     * The PostBillingPortalConfigurationsConfiguration function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingPortalConfigurationsConfiguration = Effect.fn(
      "billingPortalConfigurations.PostBillingPortalConfigurationsConfiguration",
    )(function* (input: PostBillingPortalConfigurationsConfigurationInput) {
      const response: PostBillingPortalConfigurationsConfigurationOutput =
        yield* client.invoke(
          PostBillingPortalConfigurationsConfigurationOperation,
          input,
        );
      return response;
    });
    return {
      GetBillingPortalConfigurations,
      PostBillingPortalConfigurations,
      GetBillingPortalConfigurationsConfiguration,
      PostBillingPortalConfigurationsConfiguration,
    };
  },
);
