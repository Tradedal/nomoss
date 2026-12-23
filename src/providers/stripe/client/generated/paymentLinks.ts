// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeitem } from "./models/common.js";
import { Stripepayment_link } from "./models/payments.js";
import { schemaPattern_23 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPaymentLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean),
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
  }),
);
export type GetPaymentLinksInput = typeof GetPaymentLinksInput.Type;
export const PostPaymentLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    after_completion: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          hosted_confirmation: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                custom_message: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "after_completion_confirmation_page_params" }),
          ),
          redirect: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                url: Schema.String.check(
                  Schema.isMinLength(1),
                  Schema.isMaxCodePoints(2048),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "after_completion_redirect_params" }),
          ),
          type: Schema.Union([
            Schema.Literal("hosted_confirmation"),
            Schema.Literal("redirect"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "after_completion_params",
        description: "Behavior after the purchase is complete.",
      }),
    ),
    allow_promotion_codes: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Enables user redeemable promotion codes.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Can only be applied when there are no line items with recurring prices.",
      }).check(Schema.isInt()),
    ),
    application_fee_percent: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. There must be at least 1 line item with a recurring price to use this field.",
      }).check(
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
      ).annotate({
        title: "automatic_tax_params",
        description: "Configuration for automatic tax collection.",
      }),
    ),
    billing_address_collection: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("auto"),
        Schema.Literal("required"),
      ]).annotate({
        description:
          "Configuration for collecting the customer's billing address. Defaults to `auto`.",
      }),
    ),
    consent_collection: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          payment_method_reuse_agreement: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                position: Schema.Union([
                  Schema.Literal("auto"),
                  Schema.Literal("hidden"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_reuse_agreement_params" }),
          ),
          promotions: Schema.optionalKey(
            Schema.Union([Schema.Literal("auto"), Schema.Literal("none")]),
          ),
          terms_of_service: Schema.optionalKey(
            Schema.Union([Schema.Literal("none"), Schema.Literal("required")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "consent_collection_params",
        description:
          "Configure fields to gather active consent from customers.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies) and supported by each line item's price.",
        format: "currency",
      }),
    ),
    custom_fields: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            dropdown: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default_value: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(100)),
                  ),
                  options: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        label: Schema.String.check(Schema.isMaxCodePoints(100)),
                        value: Schema.String.check(Schema.isMaxCodePoints(100)),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "custom_field_option_param" }),
                  ).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_field_dropdown_param" }),
            ),
            key: Schema.String.check(Schema.isMaxCodePoints(200)),
            label: Schema.StructWithRest(
              Schema.Struct({
                custom: Schema.String.check(Schema.isMaxCodePoints(100)),
                type: Schema.Literal("custom"),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "custom_field_label_param" }),
            numeric: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default_value: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(255)),
                  ),
                  maximum_length: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(255).annotate({
                        expected: "a value less than or equal to 255",
                      }),
                    ),
                  ),
                  minimum_length: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(255).annotate({
                        expected: "a value less than or equal to 255",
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
              ).annotate({ title: "custom_field_numeric_param" }),
            ),
            optional: Schema.optionalKey(Schema.Boolean),
            text: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  default_value: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(255)),
                  ),
                  maximum_length: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(255).annotate({
                        expected: "a value less than or equal to 255",
                      }),
                    ),
                  ),
                  minimum_length: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(255).annotate({
                        expected: "a value less than or equal to 255",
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
              ).annotate({ title: "custom_field_text_param" }),
            ),
            type: Schema.Union([
              Schema.Literal("dropdown"),
              Schema.Literal("numeric"),
              Schema.Literal("text"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "custom_field_param" }),
      )
        .annotate({
          description:
            "Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(3)),
    ),
    custom_text: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          after_submit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_text_position_param" }),
              Schema.Literal(""),
            ]),
          ),
          shipping_address: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_text_position_param" }),
              Schema.Literal(""),
            ]),
          ),
          submit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_text_position_param" }),
              Schema.Literal(""),
            ]),
          ),
          terms_of_service_acceptance: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_text_position_param" }),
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
        title: "custom_text_param",
        description:
          "Display additional text for your customers using custom text. You can't set this parameter if `ui_mode` is `elements`.",
      }),
    ),
    customer_creation: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("if_required"),
      ]).annotate({
        description:
          "Configures whether [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link create a [Customer](https://docs.stripe.com/api/customers).",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    inactive_message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The custom message to be displayed to a customer when a payment link is no longer active.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    invoice_creation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          invoice_data: Schema.optionalKey(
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
                metadata: Schema.optionalKey(
                  Schema.Union([
                    Schema.Record(
                      Schema.String,
                      Schema.String.check(Schema.isMaxCodePoints(500)),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                rendering_options: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount_tax_display: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("exclude_tax"),
                            Schema.Literal("include_inclusive_tax"),
                          ]),
                        ),
                        template: Schema.optionalKey(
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
                      title: "payment_link_rendering_options_param",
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
            ).annotate({ title: "invoice_settings_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "invoice_creation_create_params",
        description: "Generate a post-purchase Invoice for one-time payments.",
      }),
    ),
    line_items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          adjustable_quantity: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                maximum: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(999999).annotate({
                      expected: "a value less than or equal to 999999",
                    }),
                  ),
                ),
                minimum: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                    Schema.isLessThanOrEqualTo(999998).annotate({
                      expected: "a value less than or equal to 999998",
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
            ).annotate({ title: "adjustable_quantity_params" }),
          ),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          price_data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({ format: "currency" }),
                product: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                product_data: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(40000)),
                      ),
                      images: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.check(
                            Schema.isMinLength(1),
                            Schema.isMaxCodePoints(2048),
                          ),
                        ),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                      ),
                      name: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                  ).annotate({ title: "product_data" }),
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
            ).annotate({ title: "custom_amount_price_data_with_product_data" }),
          ),
          quantity: Schema.Number.check(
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
      ).annotate({ title: "line_items_create_params" }),
    )
      .annotate({
        description:
          "The line items representing what is being sold. Each line item represents an item being sold. Up to 20 line items are supported.",
      })
      .check(Schema.isMaxLength(20)),
    managed_payments: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "managed_payments_params",
        description:
          "Settings for Managed Payments for this Payment Link and resulting [CheckoutSessions](/api/checkout/sessions/object), [PaymentIntents](/api/payment_intents/object), [Invoices](/api/invoices/object), and [Subscriptions](/api/subscriptions/object).",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. Metadata associated with this Payment Link will automatically be copied to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
      }),
    ),
    name_collection: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          business: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                optional: Schema.optionalKey(Schema.Boolean),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "name_collection_business_params" }),
          ),
          individual: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                optional: Schema.optionalKey(Schema.Boolean),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "name_collection_individual_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "name_collection_params",
        description:
          "Controls settings applied for collecting the customer's name.",
      }),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description: "The account on behalf of which to charge.",
      }),
    ),
    optional_items: Schema.optionalKey(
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
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(999999).annotate({
                        expected: "a value less than or equal to 999999",
                      }),
                    ),
                  ),
                  minimum: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(999998).annotate({
                        expected: "a value less than or equal to 999998",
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
              ).annotate({ title: "optional_item_adjustable_quantity_params" }),
            ),
            price: Schema.String.check(Schema.isMaxCodePoints(5000)),
            quantity: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
              Schema.isLessThanOrEqualTo(10000000000).annotate({
                expected: "a value less than or equal to 10000000000",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "optional_item_params" }),
      )
        .annotate({
          description:
            "A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices).\nThere is a maximum of 10 optional items allowed on a payment link, and the existing limits on the number of line items allowed on a payment link apply to the combined number of line items and optional items.\nThere is a maximum of 20 combined line items and optional items.",
        })
        .check(Schema.isMaxLength(10)),
    ),
    payment_intent_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          capture_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal(""),
              Schema.Literal("automatic"),
              Schema.Literal("automatic_async"),
              Schema.Literal("manual"),
            ]),
          ),
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(1000)),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]),
          ),
          statement_descriptor: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(22)),
          ),
          statement_descriptor_suffix: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(22)),
          ),
          transfer_group: Schema.optionalKey(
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
        title: "payment_intent_data_params",
        description:
          "A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.",
      }),
    ),
    payment_method_collection: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("if_required"),
      ]).annotate({
        description:
          "Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.This may occur if the Checkout Session includes a free trial or a discount.\n\nCan only be set in `subscription` mode. Defaults to `always`.\n\nIf you'd like information on how to collect a payment method outside of Checkout, read the guide on [configuring subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
      }),
    ),
    payment_method_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                restrictions: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      brands_blocked: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("american_express"),
                            Schema.Literal("discover_global_network"),
                            Schema.Literal("mastercard"),
                            Schema.Literal("visa"),
                          ]),
                        ),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "card_restrictions_params" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "card_payment_method_options_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_method_options_params",
        description: "Payment-method-specific configuration.",
      }),
    ),
    payment_method_types: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("affirm"),
          Schema.Literal("afterpay_clearpay"),
          Schema.Literal("alipay"),
          Schema.Literal("alma"),
          Schema.Literal("au_becs_debit"),
          Schema.Literal("bacs_debit"),
          Schema.Literal("bancontact"),
          Schema.Literal("billie"),
          Schema.Literal("bizum"),
          Schema.Literal("blik"),
          Schema.Literal("boleto"),
          Schema.Literal("card"),
          Schema.Literal("cashapp"),
          Schema.Literal("eps"),
          Schema.Literal("fpx"),
          Schema.Literal("giropay"),
          Schema.Literal("grabpay"),
          Schema.Literal("ideal"),
          Schema.Literal("klarna"),
          Schema.Literal("konbini"),
          Schema.Literal("link"),
          Schema.Literal("mb_way"),
          Schema.Literal("mobilepay"),
          Schema.Literal("multibanco"),
          Schema.Literal("oxxo"),
          Schema.Literal("p24"),
          Schema.Literal("pay_by_bank"),
          Schema.Literal("paynow"),
          Schema.Literal("paypal"),
          Schema.Literal("paypay"),
          Schema.Literal("payto"),
          Schema.Literal("pix"),
          Schema.Literal("promptpay"),
          Schema.Literal("satispay"),
          Schema.Literal("scalapay"),
          Schema.Literal("sepa_debit"),
          Schema.Literal("sequra"),
          Schema.Literal("sofort"),
          Schema.Literal("sunbit"),
          Schema.Literal("swish"),
          Schema.Literal("twint"),
          Schema.Literal("upi"),
          Schema.Literal("us_bank_account"),
          Schema.Literal("wechat_pay"),
          Schema.Literal("wero"),
          Schema.Literal("zip"),
        ]),
      ).annotate({
        description:
          "The list of payment method types that customers can use. If no value is passed, Stripe will dynamically show relevant payment methods from your [payment method settings](https://dashboard.stripe.com/settings/payment_methods) (20+ payment methods [supported](https://docs.stripe.com/payments/payment-methods/integration-options#payment-method-product-support)).",
      }),
    ),
    phone_number_collection: Schema.optionalKey(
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
        title: "phone_number_collection_params",
        description:
          "Controls phone number collection settings during checkout.\n\nWe recommend that you review your privacy policy and check with your legal contacts.",
      }),
    ),
    restrictions: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          completed_sessions: Schema.StructWithRest(
            Schema.Struct({
              limit: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema.isLessThanOrEqualTo(999).annotate({
                  expected: "a value less than or equal to 999",
                }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "completed_sessions_params" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "restrictions_params",
        description: "Settings that restrict the usage of a payment link.",
      }),
    ),
    shipping_address_collection: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          allowed_countries: Schema.Array(
            Schema.Union([
              Schema.Literal("AC"),
              Schema.Literal("AD"),
              Schema.Literal("AE"),
              Schema.Literal("AF"),
              Schema.Literal("AG"),
              Schema.Literal("AI"),
              Schema.Literal("AL"),
              Schema.Literal("AM"),
              Schema.Literal("AO"),
              Schema.Literal("AQ"),
              Schema.Literal("AR"),
              Schema.Literal("AT"),
              Schema.Literal("AU"),
              Schema.Literal("AW"),
              Schema.Literal("AX"),
              Schema.Literal("AZ"),
              Schema.Literal("BA"),
              Schema.Literal("BB"),
              Schema.Literal("BD"),
              Schema.Literal("BE"),
              Schema.Literal("BF"),
              Schema.Literal("BG"),
              Schema.Literal("BH"),
              Schema.Literal("BI"),
              Schema.Literal("BJ"),
              Schema.Literal("BL"),
              Schema.Literal("BM"),
              Schema.Literal("BN"),
              Schema.Literal("BO"),
              Schema.Literal("BQ"),
              Schema.Literal("BR"),
              Schema.Literal("BS"),
              Schema.Literal("BT"),
              Schema.Literal("BV"),
              Schema.Literal("BW"),
              Schema.Literal("BY"),
              Schema.Literal("BZ"),
              Schema.Literal("CA"),
              Schema.Literal("CD"),
              Schema.Literal("CF"),
              Schema.Literal("CG"),
              Schema.Literal("CH"),
              Schema.Literal("CI"),
              Schema.Literal("CK"),
              Schema.Literal("CL"),
              Schema.Literal("CM"),
              Schema.Literal("CN"),
              Schema.Literal("CO"),
              Schema.Literal("CR"),
              Schema.Literal("CV"),
              Schema.Literal("CW"),
              Schema.Literal("CY"),
              Schema.Literal("CZ"),
              Schema.Literal("DE"),
              Schema.Literal("DJ"),
              Schema.Literal("DK"),
              Schema.Literal("DM"),
              Schema.Literal("DO"),
              Schema.Literal("DZ"),
              Schema.Literal("EC"),
              Schema.Literal("EE"),
              Schema.Literal("EG"),
              Schema.Literal("EH"),
              Schema.Literal("ER"),
              Schema.Literal("ES"),
              Schema.Literal("ET"),
              Schema.Literal("FI"),
              Schema.Literal("FJ"),
              Schema.Literal("FK"),
              Schema.Literal("FO"),
              Schema.Literal("FR"),
              Schema.Literal("GA"),
              Schema.Literal("GB"),
              Schema.Literal("GD"),
              Schema.Literal("GE"),
              Schema.Literal("GF"),
              Schema.Literal("GG"),
              Schema.Literal("GH"),
              Schema.Literal("GI"),
              Schema.Literal("GL"),
              Schema.Literal("GM"),
              Schema.Literal("GN"),
              Schema.Literal("GP"),
              Schema.Literal("GQ"),
              Schema.Literal("GR"),
              Schema.Literal("GS"),
              Schema.Literal("GT"),
              Schema.Literal("GU"),
              Schema.Literal("GW"),
              Schema.Literal("GY"),
              Schema.Literal("HK"),
              Schema.Literal("HN"),
              Schema.Literal("HR"),
              Schema.Literal("HT"),
              Schema.Literal("HU"),
              Schema.Literal("ID"),
              Schema.Literal("IE"),
              Schema.Literal("IL"),
              Schema.Literal("IM"),
              Schema.Literal("IN"),
              Schema.Literal("IO"),
              Schema.Literal("IQ"),
              Schema.Literal("IS"),
              Schema.Literal("IT"),
              Schema.Literal("JE"),
              Schema.Literal("JM"),
              Schema.Literal("JO"),
              Schema.Literal("JP"),
              Schema.Literal("KE"),
              Schema.Literal("KG"),
              Schema.Literal("KH"),
              Schema.Literal("KI"),
              Schema.Literal("KM"),
              Schema.Literal("KN"),
              Schema.Literal("KR"),
              Schema.Literal("KW"),
              Schema.Literal("KY"),
              Schema.Literal("KZ"),
              Schema.Literal("LA"),
              Schema.Literal("LB"),
              Schema.Literal("LC"),
              Schema.Literal("LI"),
              Schema.Literal("LK"),
              Schema.Literal("LR"),
              Schema.Literal("LS"),
              Schema.Literal("LT"),
              Schema.Literal("LU"),
              Schema.Literal("LV"),
              Schema.Literal("LY"),
              Schema.Literal("MA"),
              Schema.Literal("MC"),
              Schema.Literal("MD"),
              Schema.Literal("ME"),
              Schema.Literal("MF"),
              Schema.Literal("MG"),
              Schema.Literal("MK"),
              Schema.Literal("ML"),
              Schema.Literal("MM"),
              Schema.Literal("MN"),
              Schema.Literal("MO"),
              Schema.Literal("MQ"),
              Schema.Literal("MR"),
              Schema.Literal("MS"),
              Schema.Literal("MT"),
              Schema.Literal("MU"),
              Schema.Literal("MV"),
              Schema.Literal("MW"),
              Schema.Literal("MX"),
              Schema.Literal("MY"),
              Schema.Literal("MZ"),
              Schema.Literal("NA"),
              Schema.Literal("NC"),
              Schema.Literal("NE"),
              Schema.Literal("NG"),
              Schema.Literal("NI"),
              Schema.Literal("NL"),
              Schema.Literal("NO"),
              Schema.Literal("NP"),
              Schema.Literal("NR"),
              Schema.Literal("NU"),
              Schema.Literal("NZ"),
              Schema.Literal("OM"),
              Schema.Literal("PA"),
              Schema.Literal("PE"),
              Schema.Literal("PF"),
              Schema.Literal("PG"),
              Schema.Literal("PH"),
              Schema.Literal("PK"),
              Schema.Literal("PL"),
              Schema.Literal("PM"),
              Schema.Literal("PN"),
              Schema.Literal("PR"),
              Schema.Literal("PS"),
              Schema.Literal("PT"),
              Schema.Literal("PY"),
              Schema.Literal("QA"),
              Schema.Literal("RE"),
              Schema.Literal("RO"),
              Schema.Literal("RS"),
              Schema.Literal("RU"),
              Schema.Literal("RW"),
              Schema.Literal("SA"),
              Schema.Literal("SB"),
              Schema.Literal("SC"),
              Schema.Literal("SD"),
              Schema.Literal("SE"),
              Schema.Literal("SG"),
              Schema.Literal("SH"),
              Schema.Literal("SI"),
              Schema.Literal("SJ"),
              Schema.Literal("SK"),
              Schema.Literal("SL"),
              Schema.Literal("SM"),
              Schema.Literal("SN"),
              Schema.Literal("SO"),
              Schema.Literal("SR"),
              Schema.Literal("SS"),
              Schema.Literal("ST"),
              Schema.Literal("SV"),
              Schema.Literal("SX"),
              Schema.Literal("SZ"),
              Schema.Literal("TA"),
              Schema.Literal("TC"),
              Schema.Literal("TD"),
              Schema.Literal("TF"),
              Schema.Literal("TG"),
              Schema.Literal("TH"),
              Schema.Literal("TJ"),
              Schema.Literal("TK"),
              Schema.Literal("TL"),
              Schema.Literal("TM"),
              Schema.Literal("TN"),
              Schema.Literal("TO"),
              Schema.Literal("TR"),
              Schema.Literal("TT"),
              Schema.Literal("TV"),
              Schema.Literal("TW"),
              Schema.Literal("TZ"),
              Schema.Literal("UA"),
              Schema.Literal("UG"),
              Schema.Literal("US"),
              Schema.Literal("UY"),
              Schema.Literal("UZ"),
              Schema.Literal("VA"),
              Schema.Literal("VC"),
              Schema.Literal("VE"),
              Schema.Literal("VG"),
              Schema.Literal("VN"),
              Schema.Literal("VU"),
              Schema.Literal("WF"),
              Schema.Literal("WS"),
              Schema.Literal("XK"),
              Schema.Literal("YE"),
              Schema.Literal("YT"),
              Schema.Literal("ZA"),
              Schema.Literal("ZM"),
              Schema.Literal("ZW"),
              Schema.Literal("ZZ"),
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
        title: "shipping_address_collection_params",
        description:
          "Configuration for collecting the customer's shipping address.",
      }),
    ),
    shipping_options: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            shipping_rate: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "shipping_option_params" }),
      )
        .annotate({
          description:
            "The shipping rate options to apply to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
        })
        .check(Schema.isMinLength(1), Schema.isMaxLength(5)),
    ),
    submit_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("auto"),
        Schema.Literal("book"),
        Schema.Literal("donate"),
        Schema.Literal("pay"),
        Schema.Literal("subscribe"),
      ]).annotate({
        description:
          "Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button. Changing this value will also affect the hostname in the [url](https://docs.stripe.com/api/payment_links/payment_links/object#url) property (example: `donate.stripe.com`).",
      }),
    ),
    subscription_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(500)),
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
                description: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(500)),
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
            ).annotate({ title: "subscription_data_invoice_settings_params" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          trial_period_days: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()),
          ),
          trial_settings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                end_behavior: Schema.StructWithRest(
                  Schema.Struct({
                    missing_payment_method: Schema.Union([
                      Schema.Literal("cancel"),
                      Schema.Literal("create_invoice"),
                      Schema.Literal("pause"),
                    ]),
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
            ).annotate({ title: "trial_settings_config" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "subscription_data_params",
        description:
          "When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.",
      }),
    ),
    tax_id_collection: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          required: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("if_supported"),
              Schema.Literal("never"),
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
        title: "tax_id_collection_params",
        description: "Controls tax ID collection during checkout.",
      }),
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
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
        title: "transfer_data_params",
        description:
          "The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.",
      }),
    ),
  }),
);
export type PostPaymentLinksInput = typeof PostPaymentLinksInput.Type;
export const GetPaymentLinksPaymentLinkInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      payment_link: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetPaymentLinksPaymentLinkInput =
  typeof GetPaymentLinksPaymentLinkInput.Type;
export const PostPaymentLinksPaymentLinkInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the payment link's `url` is active. If `false`, customers visiting the URL will be shown a page saying that the link has been deactivated.",
        }),
      ),
      after_completion: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            hosted_confirmation: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  custom_message: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(500)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                title: "after_completion_confirmation_page_params",
              }),
            ),
            redirect: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.check(
                    Schema.isMinLength(1),
                    Schema.isMaxCodePoints(2048),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "after_completion_redirect_params" }),
            ),
            type: Schema.Union([
              Schema.Literal("hosted_confirmation"),
              Schema.Literal("redirect"),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "after_completion_params",
          description: "Behavior after the purchase is complete.",
        }),
      ),
      allow_promotion_codes: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Enables user redeemable promotion codes.",
        }),
      ),
      application_fee_amount: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(Schema.isInt()),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. Can only be applied when there are no line items with recurring prices.",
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
          title: "automatic_tax_params",
          description: "Configuration for automatic tax collection.",
        }),
      ),
      billing_address_collection: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("auto"),
          Schema.Literal("required"),
        ]).annotate({
          description:
            "Configuration for collecting the customer's billing address. Defaults to `auto`.",
        }),
      ),
      consent_collection: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            payment_method_reuse_agreement: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  position: Schema.Union([
                    Schema.Literal("auto"),
                    Schema.Literal("hidden"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_reuse_agreement_params" }),
            ),
            promotions: Schema.optionalKey(
              Schema.Union([Schema.Literal("auto"), Schema.Literal("none")]),
            ),
            terms_of_service: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("none"),
                Schema.Literal("required"),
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
          title: "consent_collection_params",
          description:
            "Configure fields to gather active consent from customers.",
        }),
      ),
      custom_fields: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                dropdown: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      default_value: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(100)),
                      ),
                      options: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            label: Schema.String.check(
                              Schema.isMaxCodePoints(100),
                            ),
                            value: Schema.String.check(
                              Schema.isMaxCodePoints(100),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "custom_field_option_param" }),
                      ).check(Schema.isMinLength(1), Schema.isMaxLength(200)),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "custom_field_dropdown_param" }),
                ),
                key: Schema.String.check(Schema.isMaxCodePoints(200)),
                label: Schema.StructWithRest(
                  Schema.Struct({
                    custom: Schema.String.check(Schema.isMaxCodePoints(100)),
                    type: Schema.Literal("custom"),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_field_label_param" }),
                numeric: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      default_value: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(255)),
                      ),
                      maximum_length: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(255).annotate({
                            expected: "a value less than or equal to 255",
                          }),
                        ),
                      ),
                      minimum_length: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(255).annotate({
                            expected: "a value less than or equal to 255",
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
                  ).annotate({ title: "custom_field_numeric_param" }),
                ),
                optional: Schema.optionalKey(Schema.Boolean),
                text: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      default_value: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(255)),
                      ),
                      maximum_length: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(255).annotate({
                            expected: "a value less than or equal to 255",
                          }),
                        ),
                      ),
                      minimum_length: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(255).annotate({
                            expected: "a value less than or equal to 255",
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
                  ).annotate({ title: "custom_field_text_param" }),
                ),
                type: Schema.Union([
                  Schema.Literal("dropdown"),
                  Schema.Literal("numeric"),
                  Schema.Literal("text"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "custom_field_param" }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(3)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
        }),
      ),
      custom_text: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            after_submit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_text_position_param" }),
                Schema.Literal(""),
              ]),
            ),
            shipping_address: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_text_position_param" }),
                Schema.Literal(""),
              ]),
            ),
            submit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_text_position_param" }),
                Schema.Literal(""),
              ]),
            ),
            terms_of_service_acceptance: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    message: Schema.String.check(Schema.isMaxCodePoints(1200)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "custom_text_position_param" }),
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
          title: "custom_text_param",
          description:
            "Display additional text for your customers using custom text. You can't set this parameter if `ui_mode` is `elements`.",
        }),
      ),
      customer_creation: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("if_required"),
        ]).annotate({
          description:
            "Configures whether [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link create a [Customer](https://docs.stripe.com/api/customers).",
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
      inactive_message: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(500)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The custom message to be displayed to a customer when a payment link is no longer active.",
        }),
      ),
      invoice_creation: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            invoice_data: Schema.optionalKey(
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
                  metadata: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  rendering_options: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          amount_tax_display: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("exclude_tax"),
                              Schema.Literal("include_inclusive_tax"),
                            ]),
                          ),
                          template: Schema.optionalKey(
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
                        title: "payment_link_rendering_options_param",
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
              ).annotate({ title: "invoice_settings_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "invoice_creation_update_params",
          description:
            "Generate a post-purchase Invoice for one-time payments.",
        }),
      ),
      line_items: Schema.optionalKey(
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
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(999999).annotate({
                          expected: "a value less than or equal to 999999",
                        }),
                      ),
                    ),
                    minimum: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(999998).annotate({
                          expected: "a value less than or equal to 999998",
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
                ).annotate({ title: "adjustable_quantity_params" }),
              ),
              id: Schema.String.check(Schema.isMaxCodePoints(5000)),
              quantity: Schema.optionalKey(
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
          ).annotate({ title: "line_items_update_params" }),
        )
          .annotate({
            description:
              "The line items representing what is being sold. Each line item represents an item being sold. Up to 20 line items are supported.",
          })
          .check(Schema.isMaxLength(20)),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. Metadata associated with this Payment Link will automatically be copied to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
        }),
      ),
      name_collection: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              business: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    enabled: Schema.Boolean,
                    optional: Schema.optionalKey(Schema.Boolean),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "name_collection_business_params" }),
              ),
              individual: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    enabled: Schema.Boolean,
                    optional: Schema.optionalKey(Schema.Boolean),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "name_collection_individual_params" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "name_collection_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Controls settings applied for collecting the customer's name.",
        }),
      ),
      on_behalf_of: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal("")]).annotate({
          description: "The account on behalf of which to charge.",
        }),
      ),
      optional_items: Schema.optionalKey(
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
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(999999).annotate({
                            expected: "a value less than or equal to 999999",
                          }),
                        ),
                      ),
                      minimum: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                          Schema.isLessThanOrEqualTo(999998).annotate({
                            expected: "a value less than or equal to 999998",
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
                    title: "optional_item_adjustable_quantity_params",
                  }),
                ),
                price: Schema.String.check(Schema.isMaxCodePoints(5000)),
                quantity: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                  Schema.isLessThanOrEqualTo(10000000000).annotate({
                    expected: "a value less than or equal to 10000000000",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "optional_item_params" }),
          ).check(Schema.isMaxLength(10)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices).\nThere is a maximum of 10 optional items allowed on a payment link, and the existing limits on the number of line items allowed on a payment link apply to the combined number of line items and optional items.\nThere is a maximum of 20 combined line items and optional items.",
        }),
      ),
      payment_intent_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            capture_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("automatic"),
                Schema.Literal("automatic_async"),
                Schema.Literal("manual"),
              ]),
            ),
            description: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(1000)),
                Schema.Literal(""),
              ]),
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
            setup_future_usage: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("off_session"),
                Schema.Literal("on_session"),
              ]),
            ),
            statement_descriptor: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(22)),
                Schema.Literal(""),
              ]),
            ),
            statement_descriptor_suffix: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(22)),
                Schema.Literal(""),
              ]),
            ),
            transfer_group: Schema.optionalKey(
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
        ).annotate({
          title: "payment_intent_data_update_params",
          description:
            "A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.",
        }),
      ),
      payment_method_collection: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("if_required"),
        ]).annotate({
          description:
            "Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.This may occur if the Checkout Session includes a free trial or a discount.\n\nCan only be set in `subscription` mode. Defaults to `always`.\n\nIf you'd like information on how to collect a payment method outside of Checkout, read the guide on [configuring subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
        }),
      ),
      payment_method_options: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              card: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      restrictions: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              brands_blocked: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Array(
                                    Schema.Union([
                                      Schema.Literal("american_express"),
                                      Schema.Literal("discover_global_network"),
                                      Schema.Literal("mastercard"),
                                      Schema.Literal("visa"),
                                    ]),
                                  ),
                                  Schema.Literal(""),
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
                            title: "card_restrictions_update_params",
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
                  ).annotate({
                    title: "card_payment_method_options_update_params",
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
          ).annotate({ title: "payment_method_options_update_params" }),
          Schema.Literal(""),
        ]).annotate({ description: "Payment-method-specific configuration." }),
      ),
      payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Union([
              Schema.Literal("affirm"),
              Schema.Literal("afterpay_clearpay"),
              Schema.Literal("alipay"),
              Schema.Literal("alma"),
              Schema.Literal("au_becs_debit"),
              Schema.Literal("bacs_debit"),
              Schema.Literal("bancontact"),
              Schema.Literal("billie"),
              Schema.Literal("bizum"),
              Schema.Literal("blik"),
              Schema.Literal("boleto"),
              Schema.Literal("card"),
              Schema.Literal("cashapp"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("giropay"),
              Schema.Literal("grabpay"),
              Schema.Literal("ideal"),
              Schema.Literal("klarna"),
              Schema.Literal("konbini"),
              Schema.Literal("link"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("multibanco"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("satispay"),
              Schema.Literal("scalapay"),
              Schema.Literal("sepa_debit"),
              Schema.Literal("sequra"),
              Schema.Literal("sofort"),
              Schema.Literal("sunbit"),
              Schema.Literal("swish"),
              Schema.Literal("twint"),
              Schema.Literal("upi"),
              Schema.Literal("us_bank_account"),
              Schema.Literal("wechat_pay"),
              Schema.Literal("wero"),
              Schema.Literal("zip"),
            ]),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The list of payment method types that customers can use. Pass an empty string to enable dynamic payment methods that use your [payment method settings](https://dashboard.stripe.com/settings/payment_methods).",
        }),
      ),
      phone_number_collection: Schema.optionalKey(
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
          title: "phone_number_collection_params",
          description:
            "Controls phone number collection settings during checkout.\n\nWe recommend that you review your privacy policy and check with your legal contacts.",
        }),
      ),
      restrictions: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              completed_sessions: Schema.StructWithRest(
                Schema.Struct({
                  limit: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(999).annotate({
                      expected: "a value less than or equal to 999",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "completed_sessions_params" }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "restrictions_params" }),
          Schema.Literal(""),
        ]).annotate({
          description: "Settings that restrict the usage of a payment link.",
        }),
      ),
      shipping_address_collection: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              allowed_countries: Schema.Array(
                Schema.Union([
                  Schema.Literal("AC"),
                  Schema.Literal("AD"),
                  Schema.Literal("AE"),
                  Schema.Literal("AF"),
                  Schema.Literal("AG"),
                  Schema.Literal("AI"),
                  Schema.Literal("AL"),
                  Schema.Literal("AM"),
                  Schema.Literal("AO"),
                  Schema.Literal("AQ"),
                  Schema.Literal("AR"),
                  Schema.Literal("AT"),
                  Schema.Literal("AU"),
                  Schema.Literal("AW"),
                  Schema.Literal("AX"),
                  Schema.Literal("AZ"),
                  Schema.Literal("BA"),
                  Schema.Literal("BB"),
                  Schema.Literal("BD"),
                  Schema.Literal("BE"),
                  Schema.Literal("BF"),
                  Schema.Literal("BG"),
                  Schema.Literal("BH"),
                  Schema.Literal("BI"),
                  Schema.Literal("BJ"),
                  Schema.Literal("BL"),
                  Schema.Literal("BM"),
                  Schema.Literal("BN"),
                  Schema.Literal("BO"),
                  Schema.Literal("BQ"),
                  Schema.Literal("BR"),
                  Schema.Literal("BS"),
                  Schema.Literal("BT"),
                  Schema.Literal("BV"),
                  Schema.Literal("BW"),
                  Schema.Literal("BY"),
                  Schema.Literal("BZ"),
                  Schema.Literal("CA"),
                  Schema.Literal("CD"),
                  Schema.Literal("CF"),
                  Schema.Literal("CG"),
                  Schema.Literal("CH"),
                  Schema.Literal("CI"),
                  Schema.Literal("CK"),
                  Schema.Literal("CL"),
                  Schema.Literal("CM"),
                  Schema.Literal("CN"),
                  Schema.Literal("CO"),
                  Schema.Literal("CR"),
                  Schema.Literal("CV"),
                  Schema.Literal("CW"),
                  Schema.Literal("CY"),
                  Schema.Literal("CZ"),
                  Schema.Literal("DE"),
                  Schema.Literal("DJ"),
                  Schema.Literal("DK"),
                  Schema.Literal("DM"),
                  Schema.Literal("DO"),
                  Schema.Literal("DZ"),
                  Schema.Literal("EC"),
                  Schema.Literal("EE"),
                  Schema.Literal("EG"),
                  Schema.Literal("EH"),
                  Schema.Literal("ER"),
                  Schema.Literal("ES"),
                  Schema.Literal("ET"),
                  Schema.Literal("FI"),
                  Schema.Literal("FJ"),
                  Schema.Literal("FK"),
                  Schema.Literal("FO"),
                  Schema.Literal("FR"),
                  Schema.Literal("GA"),
                  Schema.Literal("GB"),
                  Schema.Literal("GD"),
                  Schema.Literal("GE"),
                  Schema.Literal("GF"),
                  Schema.Literal("GG"),
                  Schema.Literal("GH"),
                  Schema.Literal("GI"),
                  Schema.Literal("GL"),
                  Schema.Literal("GM"),
                  Schema.Literal("GN"),
                  Schema.Literal("GP"),
                  Schema.Literal("GQ"),
                  Schema.Literal("GR"),
                  Schema.Literal("GS"),
                  Schema.Literal("GT"),
                  Schema.Literal("GU"),
                  Schema.Literal("GW"),
                  Schema.Literal("GY"),
                  Schema.Literal("HK"),
                  Schema.Literal("HN"),
                  Schema.Literal("HR"),
                  Schema.Literal("HT"),
                  Schema.Literal("HU"),
                  Schema.Literal("ID"),
                  Schema.Literal("IE"),
                  Schema.Literal("IL"),
                  Schema.Literal("IM"),
                  Schema.Literal("IN"),
                  Schema.Literal("IO"),
                  Schema.Literal("IQ"),
                  Schema.Literal("IS"),
                  Schema.Literal("IT"),
                  Schema.Literal("JE"),
                  Schema.Literal("JM"),
                  Schema.Literal("JO"),
                  Schema.Literal("JP"),
                  Schema.Literal("KE"),
                  Schema.Literal("KG"),
                  Schema.Literal("KH"),
                  Schema.Literal("KI"),
                  Schema.Literal("KM"),
                  Schema.Literal("KN"),
                  Schema.Literal("KR"),
                  Schema.Literal("KW"),
                  Schema.Literal("KY"),
                  Schema.Literal("KZ"),
                  Schema.Literal("LA"),
                  Schema.Literal("LB"),
                  Schema.Literal("LC"),
                  Schema.Literal("LI"),
                  Schema.Literal("LK"),
                  Schema.Literal("LR"),
                  Schema.Literal("LS"),
                  Schema.Literal("LT"),
                  Schema.Literal("LU"),
                  Schema.Literal("LV"),
                  Schema.Literal("LY"),
                  Schema.Literal("MA"),
                  Schema.Literal("MC"),
                  Schema.Literal("MD"),
                  Schema.Literal("ME"),
                  Schema.Literal("MF"),
                  Schema.Literal("MG"),
                  Schema.Literal("MK"),
                  Schema.Literal("ML"),
                  Schema.Literal("MM"),
                  Schema.Literal("MN"),
                  Schema.Literal("MO"),
                  Schema.Literal("MQ"),
                  Schema.Literal("MR"),
                  Schema.Literal("MS"),
                  Schema.Literal("MT"),
                  Schema.Literal("MU"),
                  Schema.Literal("MV"),
                  Schema.Literal("MW"),
                  Schema.Literal("MX"),
                  Schema.Literal("MY"),
                  Schema.Literal("MZ"),
                  Schema.Literal("NA"),
                  Schema.Literal("NC"),
                  Schema.Literal("NE"),
                  Schema.Literal("NG"),
                  Schema.Literal("NI"),
                  Schema.Literal("NL"),
                  Schema.Literal("NO"),
                  Schema.Literal("NP"),
                  Schema.Literal("NR"),
                  Schema.Literal("NU"),
                  Schema.Literal("NZ"),
                  Schema.Literal("OM"),
                  Schema.Literal("PA"),
                  Schema.Literal("PE"),
                  Schema.Literal("PF"),
                  Schema.Literal("PG"),
                  Schema.Literal("PH"),
                  Schema.Literal("PK"),
                  Schema.Literal("PL"),
                  Schema.Literal("PM"),
                  Schema.Literal("PN"),
                  Schema.Literal("PR"),
                  Schema.Literal("PS"),
                  Schema.Literal("PT"),
                  Schema.Literal("PY"),
                  Schema.Literal("QA"),
                  Schema.Literal("RE"),
                  Schema.Literal("RO"),
                  Schema.Literal("RS"),
                  Schema.Literal("RU"),
                  Schema.Literal("RW"),
                  Schema.Literal("SA"),
                  Schema.Literal("SB"),
                  Schema.Literal("SC"),
                  Schema.Literal("SD"),
                  Schema.Literal("SE"),
                  Schema.Literal("SG"),
                  Schema.Literal("SH"),
                  Schema.Literal("SI"),
                  Schema.Literal("SJ"),
                  Schema.Literal("SK"),
                  Schema.Literal("SL"),
                  Schema.Literal("SM"),
                  Schema.Literal("SN"),
                  Schema.Literal("SO"),
                  Schema.Literal("SR"),
                  Schema.Literal("SS"),
                  Schema.Literal("ST"),
                  Schema.Literal("SV"),
                  Schema.Literal("SX"),
                  Schema.Literal("SZ"),
                  Schema.Literal("TA"),
                  Schema.Literal("TC"),
                  Schema.Literal("TD"),
                  Schema.Literal("TF"),
                  Schema.Literal("TG"),
                  Schema.Literal("TH"),
                  Schema.Literal("TJ"),
                  Schema.Literal("TK"),
                  Schema.Literal("TL"),
                  Schema.Literal("TM"),
                  Schema.Literal("TN"),
                  Schema.Literal("TO"),
                  Schema.Literal("TR"),
                  Schema.Literal("TT"),
                  Schema.Literal("TV"),
                  Schema.Literal("TW"),
                  Schema.Literal("TZ"),
                  Schema.Literal("UA"),
                  Schema.Literal("UG"),
                  Schema.Literal("US"),
                  Schema.Literal("UY"),
                  Schema.Literal("UZ"),
                  Schema.Literal("VA"),
                  Schema.Literal("VC"),
                  Schema.Literal("VE"),
                  Schema.Literal("VG"),
                  Schema.Literal("VN"),
                  Schema.Literal("VU"),
                  Schema.Literal("WF"),
                  Schema.Literal("WS"),
                  Schema.Literal("XK"),
                  Schema.Literal("YE"),
                  Schema.Literal("YT"),
                  Schema.Literal("ZA"),
                  Schema.Literal("ZM"),
                  Schema.Literal("ZW"),
                  Schema.Literal("ZZ"),
                ]),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "shipping_address_collection_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Configuration for collecting the customer's shipping address.",
        }),
      ),
      shipping_options: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                shipping_rate: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "shipping_option_params" }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The shipping rate options to apply to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
        }),
      ),
      submit_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("auto"),
          Schema.Literal("book"),
          Schema.Literal("donate"),
          Schema.Literal("pay"),
          Schema.Literal("subscribe"),
        ]).annotate({
          description:
            "Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button. Changing this value will also affect the hostname in the [url](https://docs.stripe.com/api/payment_links/payment_links/object#url) property (example: `donate.stripe.com`).",
        }),
      ),
      subscription_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
                  description: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(500)),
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
                title: "subscription_data_invoice_settings_params",
              }),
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
            trial_period_days: Schema.optionalKey(
              Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Literal(""),
              ]),
            ),
            trial_settings: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    end_behavior: Schema.StructWithRest(
                      Schema.Struct({
                        missing_payment_method: Schema.Union([
                          Schema.Literal("cancel"),
                          Schema.Literal("create_invoice"),
                          Schema.Literal("pause"),
                        ]),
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
                ).annotate({ title: "trial_settings_config" }),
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
            "When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.",
        }),
      ),
      tax_id_collection: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            required: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("if_supported"),
                Schema.Literal("never"),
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
          title: "tax_id_collection_params",
          description: "Controls tax ID collection during checkout.",
        }),
      ),
      transfer_data: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Union([
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              destination: Schema.String,
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "transfer_data_update_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.",
        }),
      ),
      payment_link: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentLinksPaymentLinkInput =
  typeof PostPaymentLinksPaymentLinkInput.Type;
export const GetPaymentLinksPaymentLinkLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      payment_link: Schema.String.check(Schema.isMaxCodePoints(5000)),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetPaymentLinksPaymentLinkLineItemsInput =
  typeof GetPaymentLinksPaymentLinkLineItemsInput.Type;
export const GetPaymentLinksPaymentLinkLineItemsOutput =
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
    ).annotate({ title: "PaymentLinksResourceListLineItems", description: "" }),
  );
export type GetPaymentLinksPaymentLinkLineItemsOutput =
  typeof GetPaymentLinksPaymentLinkLineItemsOutput.Type;
export const GetPaymentLinksError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPaymentLinksError = typeof GetPaymentLinksError.Type;
export const PostPaymentLinksError = GetPaymentLinksError;
export type PostPaymentLinksError = typeof PostPaymentLinksError.Type;
export const GetPaymentLinksPaymentLinkError = GetPaymentLinksError;
export type GetPaymentLinksPaymentLinkError =
  typeof GetPaymentLinksPaymentLinkError.Type;
export const PostPaymentLinksPaymentLinkError = GetPaymentLinksError;
export type PostPaymentLinksPaymentLinkError =
  typeof PostPaymentLinksPaymentLinkError.Type;
export const GetPaymentLinksPaymentLinkLineItemsError = GetPaymentLinksError;
export type GetPaymentLinksPaymentLinkLineItemsError =
  typeof GetPaymentLinksPaymentLinkLineItemsError.Type;
export const GetPaymentLinksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripepayment_link),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_23),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PaymentLinksResourcePaymentLinkList", description: "" }),
);
export type GetPaymentLinksOutput = typeof GetPaymentLinksOutput.Type;
export const PostPaymentLinksOutput = /* @__PURE__ */ initializeSchema(
  () => Stripepayment_link,
);
export type PostPaymentLinksOutput = typeof PostPaymentLinksOutput.Type;
export const GetPaymentLinksPaymentLinkOutput = PostPaymentLinksOutput;
export type GetPaymentLinksPaymentLinkOutput =
  typeof GetPaymentLinksPaymentLinkOutput.Type;
export const PostPaymentLinksPaymentLinkOutput = PostPaymentLinksOutput;
export type PostPaymentLinksPaymentLinkOutput =
  typeof PostPaymentLinksPaymentLinkOutput.Type;

/**
 * The GetPaymentLinksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentLinksOperation: StripeOperation & {
  readonly input: typeof GetPaymentLinksInput;
  readonly output: typeof GetPaymentLinksOutput;
  readonly error: typeof GetPaymentLinksError;
} = {
  name: "GetPaymentLinks",
  method: "GET",
  path: "/v1/payment_links",
  pathParameters: [],
  queryParameters: [
    "active",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentLinksInput,
  output: GetPaymentLinksOutput,
  error: GetPaymentLinksError,
};
/**
 * The PostPaymentLinksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentLinksOperation: StripeOperation & {
  readonly input: typeof PostPaymentLinksInput;
  readonly output: typeof PostPaymentLinksOutput;
  readonly error: typeof PostPaymentLinksError;
} = {
  name: "PostPaymentLinks",
  method: "POST",
  path: "/v1/payment_links",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentLinksInput,
  output: PostPaymentLinksOutput,
  error: PostPaymentLinksError,
};
/**
 * The GetPaymentLinksPaymentLinkOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentLinksPaymentLinkOperation: StripeOperation & {
  readonly input: typeof GetPaymentLinksPaymentLinkInput;
  readonly output: typeof GetPaymentLinksPaymentLinkOutput;
  readonly error: typeof GetPaymentLinksPaymentLinkError;
} = {
  name: "GetPaymentLinksPaymentLink",
  method: "GET",
  path: "/v1/payment_links/{payment_link}",
  pathParameters: ["payment_link"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentLinksPaymentLinkInput,
  output: GetPaymentLinksPaymentLinkOutput,
  error: GetPaymentLinksPaymentLinkError,
};
/**
 * The PostPaymentLinksPaymentLinkOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentLinksPaymentLinkOperation: StripeOperation & {
  readonly input: typeof PostPaymentLinksPaymentLinkInput;
  readonly output: typeof PostPaymentLinksPaymentLinkOutput;
  readonly error: typeof PostPaymentLinksPaymentLinkError;
} = {
  name: "PostPaymentLinksPaymentLink",
  method: "POST",
  path: "/v1/payment_links/{payment_link}",
  pathParameters: ["payment_link"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentLinksPaymentLinkInput,
  output: PostPaymentLinksPaymentLinkOutput,
  error: PostPaymentLinksPaymentLinkError,
};
/**
 * The GetPaymentLinksPaymentLinkLineItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentLinksPaymentLinkLineItemsOperation: StripeOperation & {
  readonly input: typeof GetPaymentLinksPaymentLinkLineItemsInput;
  readonly output: typeof GetPaymentLinksPaymentLinkLineItemsOutput;
  readonly error: typeof GetPaymentLinksPaymentLinkLineItemsError;
} = {
  name: "GetPaymentLinksPaymentLinkLineItems",
  method: "GET",
  path: "/v1/payment_links/{payment_link}/line_items",
  pathParameters: ["payment_link"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentLinksPaymentLinkLineItemsInput,
  output: GetPaymentLinksPaymentLinkLineItemsOutput,
  error: GetPaymentLinksPaymentLinkLineItemsError,
};
/**
 * The makePaymentLinksClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePaymentLinksClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetPaymentLinks function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPaymentLinks = Effect.fn("paymentLinks.GetPaymentLinks")(function* (
    input: GetPaymentLinksInput,
  ) {
    const response: GetPaymentLinksOutput = yield* client.invoke(
      GetPaymentLinksOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPaymentLinks function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPaymentLinks = Effect.fn("paymentLinks.PostPaymentLinks")(
    function* (input: PostPaymentLinksInput) {
      const response: PostPaymentLinksOutput = yield* client.invoke(
        PostPaymentLinksOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetPaymentLinksPaymentLink function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPaymentLinksPaymentLink = Effect.fn(
    "paymentLinks.GetPaymentLinksPaymentLink",
  )(function* (input: GetPaymentLinksPaymentLinkInput) {
    const response: GetPaymentLinksPaymentLinkOutput = yield* client.invoke(
      GetPaymentLinksPaymentLinkOperation,
      input,
    );
    return response;
  });
  /**
   * The PostPaymentLinksPaymentLink function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostPaymentLinksPaymentLink = Effect.fn(
    "paymentLinks.PostPaymentLinksPaymentLink",
  )(function* (input: PostPaymentLinksPaymentLinkInput) {
    const response: PostPaymentLinksPaymentLinkOutput = yield* client.invoke(
      PostPaymentLinksPaymentLinkOperation,
      input,
    );
    return response;
  });
  /**
   * The GetPaymentLinksPaymentLinkLineItems function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetPaymentLinksPaymentLinkLineItems = Effect.fn(
    "paymentLinks.GetPaymentLinksPaymentLinkLineItems",
  )(function* (input: GetPaymentLinksPaymentLinkLineItemsInput) {
    const response: GetPaymentLinksPaymentLinkLineItemsOutput =
      yield* client.invoke(GetPaymentLinksPaymentLinkLineItemsOperation, input);
    return response;
  });
  return {
    GetPaymentLinks,
    PostPaymentLinks,
    GetPaymentLinksPaymentLink,
    PostPaymentLinksPaymentLink,
    GetPaymentLinksPaymentLinkLineItems,
  };
});
