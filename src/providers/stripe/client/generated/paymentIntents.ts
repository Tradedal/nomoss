// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import {
  Stripepayment_intent,
  Stripepayment_intent_amount_details_line_item,
} from "./models/paymentIntents.js";
import { schemaPattern_22 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPaymentIntentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetPaymentIntentsInput = typeof GetPaymentIntentsInput.Type;
export const PostPaymentIntentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allowed_payment_method_types: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("acss_debit"),
          Schema.Literal("affirm"),
          Schema.Literal("afterpay_clearpay"),
          Schema.Literal("alipay"),
          Schema.Literal("alma"),
          Schema.Literal("amazon_pay"),
          Schema.Literal("au_becs_debit"),
          Schema.Literal("bacs_debit"),
          Schema.Literal("bancontact"),
          Schema.Literal("billie"),
          Schema.Literal("bizum"),
          Schema.Literal("blik"),
          Schema.Literal("boku_promptpay"),
          Schema.Literal("boleto"),
          Schema.Literal("capchase_pay"),
          Schema.Literal("card"),
          Schema.Literal("card_present"),
          Schema.Literal("cashapp"),
          Schema.Literal("check_scan"),
          Schema.Literal("click_to_pay"),
          Schema.Literal("crypto"),
          Schema.Literal("customer_balance"),
          Schema.Literal("demo_pay"),
          Schema.Literal("duitnow"),
          Schema.Literal("dummy_auth_push"),
          Schema.Literal("dummy_passthrough_card"),
          Schema.Literal("edenred"),
          Schema.Literal("eps"),
          Schema.Literal("fpx"),
          Schema.Literal("gcash"),
          Schema.Literal("getbalance"),
          Schema.Literal("gift_card"),
          Schema.Literal("giropay"),
          Schema.Literal("gopay"),
          Schema.Literal("grabpay"),
          Schema.Literal("id_bank_transfer"),
          Schema.Literal("ideal"),
          Schema.Literal("interac_present"),
          Schema.Literal("kakao_pay"),
          Schema.Literal("klarna"),
          Schema.Literal("knet"),
          Schema.Literal("konbini"),
          Schema.Literal("kr_card"),
          Schema.Literal("kr_market"),
          Schema.Literal("kriya"),
          Schema.Literal("link"),
          Schema.Literal("mb_way"),
          Schema.Literal("mobilepay"),
          Schema.Literal("momo"),
          Schema.Literal("mondu"),
          Schema.Literal("multibanco"),
          Schema.Literal("naver_pay"),
          Schema.Literal("netbanking"),
          Schema.Literal("ng_bank"),
          Schema.Literal("ng_bank_transfer"),
          Schema.Literal("ng_card"),
          Schema.Literal("ng_market"),
          Schema.Literal("ng_ussd"),
          Schema.Literal("ng_wallet"),
          Schema.Literal("nz_bank_account"),
          Schema.Literal("octopus"),
          Schema.Literal("oxxo"),
          Schema.Literal("p24"),
          Schema.Literal("paper_check"),
          Schema.Literal("pay_by_bank"),
          Schema.Literal("payco"),
          Schema.Literal("paynow"),
          Schema.Literal("paypal"),
          Schema.Literal("paypay"),
          Schema.Literal("payto"),
          Schema.Literal("pix"),
          Schema.Literal("promptpay"),
          Schema.Literal("qris"),
          Schema.Literal("rechnung"),
          Schema.Literal("revolut_pay"),
          Schema.Literal("samsung_pay"),
          Schema.Literal("satispay"),
          Schema.Literal("scalapay"),
          Schema.Literal("sepa_debit"),
          Schema.Literal("sequra"),
          Schema.Literal("shop_pay"),
          Schema.Literal("shopeepay"),
          Schema.Literal("sofort"),
          Schema.Literal("south_korea_market"),
          Schema.Literal("stripe_balance"),
          Schema.Literal("sunbit"),
          Schema.Literal("swish"),
          Schema.Literal("tamara"),
          Schema.Literal("test_pay"),
          Schema.Literal("touch_n_go"),
          Schema.Literal("truemoney"),
          Schema.Literal("twint"),
          Schema.Literal("upi"),
          Schema.Literal("us_bank_account"),
          Schema.Literal("us_cash_voucher"),
          Schema.Literal("vipps"),
          Schema.Literal("wechat_pay"),
          Schema.Literal("wero"),
          Schema.Literal("zip"),
        ]),
      ).annotate({
        description:
          "The list of payment method types allowed for use with this payment. Stripe automatically returns compatible payment methods from this list in the `payment_method_types` field of the response, based on the other PaymentIntent parameters, such as `currency`, `amount`, and `customer`.",
      }),
    ),
    amount: Schema.Number.annotate({
      description:
        "Amount intended to be collected by this PaymentIntent. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge \u00A5100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    amount_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          discount_amount: Schema.optionalKey(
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
          enforce_arithmetic_validation: Schema.optionalKey(Schema.Boolean),
          line_items: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    discount_amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                    ),
                    payment_method_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          card: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                commodity_code: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(12),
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
                                "payment_intent_amount_details_line_item_payment_method_options_param",
                            }),
                          ),
                          card_present: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                commodity_code: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(12),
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
                                "amount_details_line_item_payment_method_options_param",
                            }),
                          ),
                          klarna: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                image_url: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(4096),
                                  ),
                                ),
                                product_url: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(4096),
                                  ),
                                ),
                                reference: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                subscription_reference: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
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
                                "payment_intent_amount_details_line_item_payment_method_options_param",
                            }),
                          ),
                          paypal: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                category: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("digital_goods"),
                                    Schema.Literal("donation"),
                                    Schema.Literal("physical_goods"),
                                  ]),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(127),
                                  ),
                                ),
                                sold_by: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(127),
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
                                "amount_details_line_item_payment_method_options_param",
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
                        title:
                          "amount_details_line_item_payment_method_options_param",
                      }),
                    ),
                    product_code: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(12)),
                    ),
                    product_name: Schema.String.check(
                      Schema.isMaxCodePoints(1024),
                    ),
                    quantity: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                    tax: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          total_tax_amount: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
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
                        title: "amount_details_line_item_tax_param",
                      }),
                    ),
                    unit_cost: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ),
                    unit_of_measure: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(12)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "amount_details_line_item_param" }),
              ).check(Schema.isMaxLength(200)),
              Schema.Literal(""),
            ]),
          ),
          shipping: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  amount: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  from_postal_code: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(10)),
                      Schema.Literal(""),
                    ]),
                  ),
                  to_postal_code: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(10)),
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
              ).annotate({ title: "amount_details_shipping_param" }),
              Schema.Literal(""),
            ]),
          ),
          tax: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  total_tax_amount: Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0).annotate({
                      expected: "a value greater than or equal to 0",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "amount_details_tax_param" }),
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
        title: "amount_details_param",
        description: "Provides industry-specific information about the amount.",
      }),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    automatic_payment_methods: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          allow_redirects: Schema.optionalKey(
            Schema.Union([Schema.Literal("always"), Schema.Literal("never")]),
          ),
          enabled: Schema.Boolean,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_payment_methods_param_api_params",
        description:
          "When you enable this parameter, this PaymentIntent accepts payment methods that you enable in the Dashboard and that are compatible with this PaymentIntent's other parameters.",
      }),
    ),
    capture_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("automatic"),
        Schema.Literal("automatic_async"),
        Schema.Literal("manual"),
      ]).annotate({
        description:
          "Controls when the funds will be captured from the customer's account.",
      }),
    ),
    confirm: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to attempt to [confirm this PaymentIntent](https://docs.stripe.com/api/payment_intents/confirm) immediately. This parameter defaults to `false`. When creating and confirming a PaymentIntent at the same time, you can also provide the parameters available in the [Confirm API](https://docs.stripe.com/api/payment_intents/confirm).",
      }),
    ),
    confirmation_method: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("automatic"),
        Schema.Literal("manual"),
      ]).annotate({
        description:
          "Describes whether we can confirm this PaymentIntent automatically, or if it requires customer action to confirm the payment.",
      }),
    ),
    confirmation_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the ConfirmationToken used to confirm this PaymentIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
      format: "currency",
    }),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Customer this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Customers cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Customer after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Customer instead.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Accounts cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Account after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Account instead.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(1000)),
    ),
    error_on_requires_action: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to fail the payment attempt if the PaymentIntent transitions into `requires_action`. Use this parameter for simpler integrations that don't handle customer actions, such as [saving cards without authentication](https://docs.stripe.com/payments/save-card-without-authentication). This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }),
    ),
    excluded_payment_method_types: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Literal("acss_debit"),
          Schema.Literal("affirm"),
          Schema.Literal("afterpay_clearpay"),
          Schema.Literal("alipay"),
          Schema.Literal("alma"),
          Schema.Literal("amazon_pay"),
          Schema.Literal("au_becs_debit"),
          Schema.Literal("bacs_debit"),
          Schema.Literal("bancontact"),
          Schema.Literal("billie"),
          Schema.Literal("bizum"),
          Schema.Literal("blik"),
          Schema.Literal("boleto"),
          Schema.Literal("card"),
          Schema.Literal("cashapp"),
          Schema.Literal("crypto"),
          Schema.Literal("customer_balance"),
          Schema.Literal("eps"),
          Schema.Literal("fpx"),
          Schema.Literal("giropay"),
          Schema.Literal("grabpay"),
          Schema.Literal("ideal"),
          Schema.Literal("kakao_pay"),
          Schema.Literal("klarna"),
          Schema.Literal("konbini"),
          Schema.Literal("kr_card"),
          Schema.Literal("mb_way"),
          Schema.Literal("mobilepay"),
          Schema.Literal("multibanco"),
          Schema.Literal("naver_pay"),
          Schema.Literal("nz_bank_account"),
          Schema.Literal("oxxo"),
          Schema.Literal("p24"),
          Schema.Literal("pay_by_bank"),
          Schema.Literal("payco"),
          Schema.Literal("paynow"),
          Schema.Literal("paypal"),
          Schema.Literal("paypay"),
          Schema.Literal("payto"),
          Schema.Literal("pix"),
          Schema.Literal("promptpay"),
          Schema.Literal("revolut_pay"),
          Schema.Literal("samsung_pay"),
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
          "The list of payment method types to exclude from use with this payment.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    hooks: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          inputs: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                tax: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      calculation: Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                        Schema.Literal(""),
                      ]),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "async_workflows_inputs_tax_param" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "async_workflows_inputs_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "async_workflows_param",
        description: "Automations to be run during the PaymentIntent lifecycle",
      }),
    ),
    mandate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the mandate that's used for this payment. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    mandate_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            customer_acceptance: Schema.StructWithRest(
              Schema.Struct({
                accepted_at: Schema.optionalKey(
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                ),
                offline: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ).annotate({ title: "offline_param" }),
                ),
                online: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ip_address: Schema.String.check(
                        Schema.isMinCodePoints(2),
                      ),
                      user_agent: Schema.String.check(
                        Schema.isMaxCodePoints(5000),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "online_param" }),
                ),
                type: Schema.Union([
                  Schema.Literal("offline"),
                  Schema.Literal("online"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "customer_acceptance_param" }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "secret_key_param" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "This hash contains details about the Mandate to create. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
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
    off_session: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean,
        Schema.Union([Schema.Literal("one_off"), Schema.Literal("recurring")]),
      ]).annotate({
        description:
          "Set to `true` to indicate that the customer isn't in your checkout flow during this payment attempt and can't authenticate. Use this parameter in scenarios where you collect payment method details and [charge them later](https://docs.stripe.com/payments/save-during-payment). This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }),
    ),
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Stripe account ID that these funds are intended for. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      }),
    ),
    payment_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          car_rental_data: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    affiliate: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(20)),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "affiliate" }),
                    ),
                    booking_number: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(255)),
                    ),
                    carrier_name: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(255)),
                    ),
                    customer_service_phone_number: Schema.optionalKey(
                      Schema.String,
                    ),
                    days_rented: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(999).annotate({
                          expected: "a value less than or equal to 999",
                        }),
                      ),
                    ),
                    distance: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          amount: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                          unit: Schema.Union([
                            Schema.Literal("kilometers"),
                            Schema.Literal("miles"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "distance" }),
                    ),
                    drivers: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            date_of_birth: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  day: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                    Schema.isLessThanOrEqualTo(31).annotate({
                                      expected:
                                        "a value less than or equal to 31",
                                    }),
                                  ),
                                  month: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                    Schema.isLessThanOrEqualTo(12).annotate({
                                      expected:
                                        "a value less than or equal to 12",
                                    }),
                                  ),
                                  year: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(
                                      1900,
                                    ).annotate({
                                      expected:
                                        "a value greater than or equal to 1900",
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
                              ).annotate({ title: "date_of_birth" }),
                            ),
                            driver_identification_number: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(20)),
                            ),
                            driver_tax_number: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(20)),
                            ),
                            name: Schema.String.check(
                              Schema.isMaxCodePoints(198),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "driver" }),
                      ),
                    ),
                    drop_off: Schema.StructWithRest(
                      Schema.Struct({
                        address: Schema.StructWithRest(
                          Schema.Struct({
                            city: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            country: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            line1: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            line2: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            postal_code: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            state: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "required_address" }),
                        location_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(38)),
                        ),
                        time: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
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
                    ).annotate({ title: "location" }),
                    insurances: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            insurance_company_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(255)),
                            ),
                            insurance_type: Schema.Union([
                              Schema.Literal("liability_supplement"),
                              Schema.Literal("loss_damage_waiver"),
                              Schema.Literal("other"),
                              Schema.Literal("partial_damage_waiver"),
                              Schema.Literal("personal_accident"),
                              Schema.Literal("personal_effects"),
                            ]),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "insurance" }),
                      ),
                    ),
                    no_show_indicator: Schema.optionalKey(Schema.Boolean),
                    pickup: Schema.StructWithRest(
                      Schema.Struct({
                        address: Schema.StructWithRest(
                          Schema.Struct({
                            city: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            country: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            line1: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            line2: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            postal_code: Schema.String.check(
                              Schema.isMaxCodePoints(5000),
                            ),
                            state: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "required_address" }),
                        location_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(38)),
                        ),
                        time: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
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
                    ).annotate({ title: "location" }),
                    renter_name: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(198)),
                    ),
                    total: Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ format: "currency" }),
                        ),
                        discounts: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              corporate_client_code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              coupon: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(25)),
                              ),
                              maximum_free_miles_or_kilometers:
                                Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0).annotate({
                                      expected:
                                        "a value greater than or equal to 0",
                                    }),
                                    Schema.isLessThanOrEqualTo(9999).annotate({
                                      expected:
                                        "a value less than or equal to 9999",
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
                          ).annotate({ title: "discounts" }),
                        ),
                        extra_charges: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                type: Schema.Union([
                                  Schema.Literal("extra_mileage"),
                                  Schema.Literal("gas"),
                                  Schema.Literal("gps"),
                                  Schema.Literal("late_charge"),
                                  Schema.Literal("one_way_drop_off"),
                                  Schema.Literal("other"),
                                  Schema.Literal("parking"),
                                  Schema.Literal("phone"),
                                  Schema.Literal("regular_mileage"),
                                  Schema.Literal("towing"),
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
                            ).annotate({ title: "extra_charge" }),
                          ),
                        ),
                        rate_per_unit: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                        ),
                        rate_unit: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("days"),
                            Schema.Literal("kilometers"),
                            Schema.Literal("miles"),
                            Schema.Literal("months"),
                            Schema.Literal("weeks"),
                          ]),
                        ),
                        tax: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              tax_exempt_indicator: Schema.optionalKey(
                                Schema.Boolean,
                              ),
                              tax_items: Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      amount: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                        ),
                                      ),
                                      rate: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                        ),
                                      ),
                                      type: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isMaxCodePoints(40),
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
                                  ).annotate({ title: "tax_item" }),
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
                          ).annotate({ title: "tax" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "total" }),
                    vehicle: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          make: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(40)),
                          ),
                          model: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(40)),
                          ),
                          odometer: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                          ),
                          type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("cargo_van"),
                              Schema.Literal("compact"),
                              Schema.Literal("economy"),
                              Schema.Literal("exotic"),
                              Schema.Literal("exotic_suv"),
                              Schema.Literal("fifteen_passenger_van"),
                              Schema.Literal("four_wheel_drive"),
                              Schema.Literal("full_size"),
                              Schema.Literal("intermediate"),
                              Schema.Literal("large_suv"),
                              Schema.Literal("large_truck"),
                              Schema.Literal("luxury"),
                              Schema.Literal("medium_suv"),
                              Schema.Literal("midsize"),
                              Schema.Literal("mini"),
                              Schema.Literal("minivan"),
                              Schema.Literal("miscellaneous"),
                              Schema.Literal("moped"),
                              Schema.Literal("moving_van"),
                              Schema.Literal("premium"),
                              Schema.Literal("regular"),
                              Schema.Literal("small_medium_truck"),
                              Schema.Literal("small_suv"),
                              Schema.Literal("special"),
                              Schema.Literal("standard"),
                              Schema.Literal("stretch"),
                              Schema.Literal("subcompact"),
                              Schema.Literal("taxi"),
                              Schema.Literal("twelve_foot_truck"),
                              Schema.Literal("twelve_passenger_van"),
                              Schema.Literal("twenty_foot_truck"),
                              Schema.Literal("twenty_four_foot_truck"),
                              Schema.Literal("twenty_six_foot_truck"),
                              Schema.Literal("unique"),
                            ]),
                          ),
                          vehicle_class: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("business"),
                              Schema.Literal("economy"),
                              Schema.Literal("first_class"),
                              Schema.Literal("premium_economy"),
                            ]),
                          ),
                          vehicle_identification_number: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(20)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "vehicle" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "car_rental_data" }),
              ),
              Schema.Literal(""),
            ]),
          ),
          customer_reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          lodging_data: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    accommodation: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          accommodation_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("apartment"),
                              Schema.Literal("cabana"),
                              Schema.Literal("house"),
                              Schema.Literal("penthouse"),
                              Schema.Literal("room"),
                              Schema.Literal("standard"),
                              Schema.Literal("suite"),
                              Schema.Literal("villa"),
                            ]),
                          ),
                          bed_type: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(20)),
                          ),
                          daily_rate_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                          ),
                          nights: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                              Schema.isLessThanOrEqualTo(999).annotate({
                                expected: "a value less than or equal to 999",
                              }),
                            ),
                          ),
                          number_of_rooms: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          rate_type: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(20)),
                          ),
                          smoking_indicator: Schema.optionalKey(Schema.Boolean),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "accommodation" }),
                    ),
                    affiliate: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(20)),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "affiliate" }),
                    ),
                    booking_number: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(255)),
                    ),
                    checkin_at: Schema.Number.annotate({
                      format: "unix-time",
                    }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                    checkout_at: Schema.Number.annotate({
                      format: "unix-time",
                    }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                    customer_service_phone_number: Schema.optionalKey(
                      Schema.String,
                    ),
                    fire_safety_act_compliance_indicator: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                    guests: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            name: Schema.String.check(
                              Schema.isMaxCodePoints(198),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "guest" }),
                      ),
                    ),
                    host: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          address: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                          ),
                          country_of_domicile: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          host_reference: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                          host_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("hostel"),
                              Schema.Literal("hotel"),
                              Schema.Literal("owner"),
                              Schema.Literal("rental_agency"),
                            ]),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                          number_of_reservations: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                          ),
                          property_phone_number: Schema.optionalKey(
                            Schema.String,
                          ),
                          registered_at: Schema.optionalKey(
                            Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                      ).annotate({ title: "host" }),
                    ),
                    insurances: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            insurance_company_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(255)),
                            ),
                            insurance_type: Schema.Union([
                              Schema.Literal("bankruptcy"),
                              Schema.Literal("cancelation"),
                              Schema.Literal("emergency"),
                              Schema.Literal("medical"),
                            ]),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "insurance" }),
                      ),
                    ),
                    no_show_indicator: Schema.optionalKey(Schema.Boolean),
                    renter_id_number: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(25)),
                    ),
                    renter_name: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(198)),
                    ),
                    total: Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        cash_advances: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ format: "currency" }),
                        ),
                        discounts: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              corporate_client_code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              coupon: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(25)),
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
                          ).annotate({ title: "discount" }),
                        ),
                        extra_charges: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0).annotate({
                                      expected:
                                        "a value greater than or equal to 0",
                                    }),
                                  ),
                                ),
                                type: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("gift_shop"),
                                    Schema.Literal("laundry"),
                                    Schema.Literal("mini_bar"),
                                    Schema.Literal("other"),
                                    Schema.Literal("phone"),
                                    Schema.Literal("restaurant"),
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
                            ).annotate({ title: "extra_charge" }),
                          ),
                        ),
                        prepaid_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                        ),
                        tax: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              tax_exempt_indicator: Schema.optionalKey(
                                Schema.Boolean,
                              ),
                              tax_items: Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      amount: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                        ),
                                      ),
                                      rate: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                        ),
                                      ),
                                      type: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isMaxCodePoints(40),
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
                                  ).annotate({ title: "tax_item" }),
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
                          ).annotate({ title: "tax" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "total" }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "lodging_data" }),
              ),
              Schema.Literal(""),
            ]),
          ),
          order_reference: Schema.optionalKey(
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
        title: "payment_details",
        description: "Provides industry-specific information about the charge.",
      }),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a PaymentMethod to attach to this PaymentIntent.\n\nIf you omit this parameter with `confirm=true`, `customer.default_source` attaches as this PaymentIntent's payment instrument to improve migration for users of the Charges API. We recommend that you explicitly provide the `payment_method` moving forward.\nIf the payment method is attached to a Customer, you must also provide the ID of that Customer as the [customer](https://docs.stripe.com/api#create_payment_intent-customer) parameter of this PaymentIntent.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this PaymentIntent.",
      }).check(Schema.isMaxCodePoints(100)),
    ),
    payment_method_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                institution_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                transit_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_param" }),
          ),
          affirm: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          afterpay_clearpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          alipay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          allow_redisplay: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("limited"),
              Schema.Literal("unspecified"),
            ]),
          ),
          alma: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          au_becs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          bacs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                sort_code: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          bancontact: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          billie: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          billing_details: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                address: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        city: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        line1: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        line2: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "billing_details_address" }),
                    Schema.Literal(""),
                  ]),
                ),
                email: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isMinLength(1),
                      Schema.isMaxCodePoints(800),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                name: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                    Schema.Literal(""),
                  ]),
                ),
                phone: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                    Schema.Literal(""),
                  ]),
                ),
                tax_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "billing_details_inner_params" }),
          ),
          bizum: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          blik: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          boleto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          cashapp: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          crypto: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          customer_balance: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          eps: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("arzte_und_apotheker_bank"),
                    Schema.Literal("austrian_anadi_bank_ag"),
                    Schema.Literal("bank_austria"),
                    Schema.Literal("bankhaus_carl_spangler"),
                    Schema.Literal("bankhaus_schelhammer_und_schattera_ag"),
                    Schema.Literal("bawag_psk_ag"),
                    Schema.Literal("bks_bank_ag"),
                    Schema.Literal("brull_kallmus_bank_ag"),
                    Schema.Literal("btv_vier_lander_bank"),
                    Schema.Literal("capital_bank_grawe_gruppe_ag"),
                    Schema.Literal("deutsche_bank_ag"),
                    Schema.Literal("dolomitenbank"),
                    Schema.Literal("easybank_ag"),
                    Schema.Literal("erste_bank_und_sparkassen"),
                    Schema.Literal("hypo_alpeadriabank_international_ag"),
                    Schema.Literal("hypo_bank_burgenland_aktiengesellschaft"),
                    Schema.Literal("hypo_noe_lb_fur_niederosterreich_u_wien"),
                    Schema.Literal("hypo_oberosterreich_salzburg_steiermark"),
                    Schema.Literal("hypo_tirol_bank_ag"),
                    Schema.Literal("hypo_vorarlberg_bank_ag"),
                    Schema.Literal("marchfelder_bank"),
                    Schema.Literal("oberbank_ag"),
                    Schema.Literal("raiffeisen_bankengruppe_osterreich"),
                    Schema.Literal("schoellerbank_ag"),
                    Schema.Literal("sparda_bank_wien"),
                    Schema.Literal("volksbank_gruppe"),
                    Schema.Literal("volkskreditbank_ag"),
                    Schema.Literal("vr_bank_braunau"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          fpx: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.Union([
                  Schema.Literal("affin_bank"),
                  Schema.Literal("agrobank"),
                  Schema.Literal("alliance_bank"),
                  Schema.Literal("ambank"),
                  Schema.Literal("bank_islam"),
                  Schema.Literal("bank_muamalat"),
                  Schema.Literal("bank_of_china"),
                  Schema.Literal("bank_rakyat"),
                  Schema.Literal("bnp_paribas"),
                  Schema.Literal("bsn"),
                  Schema.Literal("cimb"),
                  Schema.Literal("citibank"),
                  Schema.Literal("deutsche_bank"),
                  Schema.Literal("hong_leong_bank"),
                  Schema.Literal("hsbc"),
                  Schema.Literal("kfh"),
                  Schema.Literal("maybank2e"),
                  Schema.Literal("maybank2u"),
                  Schema.Literal("mbsb_bank"),
                  Schema.Literal("ocbc"),
                  Schema.Literal("pb_enterprise"),
                  Schema.Literal("public_bank"),
                  Schema.Literal("rhb"),
                  Schema.Literal("standard_chartered"),
                  Schema.Literal("uob"),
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
          giropay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          grabpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          ideal: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("abn_amro"),
                    Schema.Literal("adyen"),
                    Schema.Literal("asn_bank"),
                    Schema.Literal("bunq"),
                    Schema.Literal("buut"),
                    Schema.Literal("finom"),
                    Schema.Literal("handelsbanken"),
                    Schema.Literal("ing"),
                    Schema.Literal("knab"),
                    Schema.Literal("mollie"),
                    Schema.Literal("moneyou"),
                    Schema.Literal("n26"),
                    Schema.Literal("nn"),
                    Schema.Literal("rabobank"),
                    Schema.Literal("regiobank"),
                    Schema.Literal("revolut"),
                    Schema.Literal("sns_bank"),
                    Schema.Literal("triodos_bank"),
                    Schema.Literal("van_lanschot"),
                    Schema.Literal("yoursafe"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          interac_present: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          kakao_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          klarna: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                dob: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      day: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.check(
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
                  ).annotate({ title: "date_of_birth" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          konbini: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          kr_card: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          link: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          mb_way: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          mobilepay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          multibanco: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          naver_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                funding: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("card"),
                    Schema.Literal("points"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          nz_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_holder_name: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                branch_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                reference: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(128)),
                ),
                suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          oxxo: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          p24: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("alior_bank"),
                    Schema.Literal("bank_millennium"),
                    Schema.Literal("bank_nowy_bfg_sa"),
                    Schema.Literal("bank_pekao_sa"),
                    Schema.Literal("banki_spbdzielcze"),
                    Schema.Literal("blik"),
                    Schema.Literal("bnp_paribas"),
                    Schema.Literal("boz"),
                    Schema.Literal("citi_handlowy"),
                    Schema.Literal("credit_agricole"),
                    Schema.Literal("envelobank"),
                    Schema.Literal("etransfer_pocztowy24"),
                    Schema.Literal("getin_bank"),
                    Schema.Literal("ideabank"),
                    Schema.Literal("ing"),
                    Schema.Literal("inteligo"),
                    Schema.Literal("mbank_mtransfer"),
                    Schema.Literal("nest_przelew"),
                    Schema.Literal("noble_pay"),
                    Schema.Literal("pbac_z_ipko"),
                    Schema.Literal("plus_bank"),
                    Schema.Literal("santander_przelew24"),
                    Schema.Literal("tmobile_usbugi_bankowe"),
                    Schema.Literal("toyota_bank"),
                    Schema.Literal("velobank"),
                    Schema.Literal("volkswagen_bank"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          pay_by_bank: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          payco: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paynow: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paypal: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paypay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          payto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                bsb_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                pay_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          pix: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          promptpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          radar_options: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                session: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "radar_options_with_hidden_options" }),
          ),
          revolut_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          samsung_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          satispay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          scalapay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          sequra: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          sofort: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                country: Schema.Union([
                  Schema.Literal("AT"),
                  Schema.Literal("BE"),
                  Schema.Literal("DE"),
                  Schema.Literal("ES"),
                  Schema.Literal("IT"),
                  Schema.Literal("NL"),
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
          sunbit: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          swish: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          twint: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          type: Schema.Union([
            Schema.Literal("acss_debit"),
            Schema.Literal("affirm"),
            Schema.Literal("afterpay_clearpay"),
            Schema.Literal("alipay"),
            Schema.Literal("alma"),
            Schema.Literal("amazon_pay"),
            Schema.Literal("au_becs_debit"),
            Schema.Literal("bacs_debit"),
            Schema.Literal("bancontact"),
            Schema.Literal("billie"),
            Schema.Literal("bizum"),
            Schema.Literal("blik"),
            Schema.Literal("boleto"),
            Schema.Literal("cashapp"),
            Schema.Literal("crypto"),
            Schema.Literal("customer_balance"),
            Schema.Literal("eps"),
            Schema.Literal("fpx"),
            Schema.Literal("giropay"),
            Schema.Literal("grabpay"),
            Schema.Literal("ideal"),
            Schema.Literal("kakao_pay"),
            Schema.Literal("klarna"),
            Schema.Literal("konbini"),
            Schema.Literal("kr_card"),
            Schema.Literal("link"),
            Schema.Literal("mb_way"),
            Schema.Literal("mobilepay"),
            Schema.Literal("multibanco"),
            Schema.Literal("naver_pay"),
            Schema.Literal("nz_bank_account"),
            Schema.Literal("oxxo"),
            Schema.Literal("p24"),
            Schema.Literal("pay_by_bank"),
            Schema.Literal("payco"),
            Schema.Literal("paynow"),
            Schema.Literal("paypal"),
            Schema.Literal("paypay"),
            Schema.Literal("payto"),
            Schema.Literal("pix"),
            Schema.Literal("promptpay"),
            Schema.Literal("revolut_pay"),
            Schema.Literal("samsung_pay"),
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
          upi: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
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
                  ).annotate({ title: "mandate_options" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          us_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_holder_type: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("company"),
                    Schema.Literal("individual"),
                  ]),
                ),
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                account_type: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("checking"),
                    Schema.Literal("savings"),
                  ]),
                ),
                financial_connections_account: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                routing_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                token: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_param" }),
          ),
          wechat_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          wero: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          zip: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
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
        title: "payment_method_data_params",
        description:
          "If provided, this hash will be used to create a PaymentMethod. The new PaymentMethod will appear\nin the [payment_method](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-payment_method)\nproperty on the PaymentIntent.",
      }),
    ),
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
                        custom_mandate_url: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(
                              Schema.isMinLength(1),
                              Schema.isMaxCodePoints(2048),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        interval_description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("combined"),
                            Schema.Literal("interval"),
                            Schema.Literal("sporadic"),
                          ]),
                        ),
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
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title:
                        "payment_intent_payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          affirm: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  preferred_locale: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(30)),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          afterpay_clearpay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(128)),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          alipay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          alma: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          au_becs_debit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          bacs_debit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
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
                title: "payment_intent_payment_method_options_param",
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
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          billie: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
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
                              ).annotate({ title: "registered_address_param" }),
                              Schema.Literal(""),
                            ]),
                          ),
                          registered_name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          registration_number: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "company_details_param" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          bizum: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          blik: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        expires_at: Schema.optionalKey(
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
                    ).annotate({
                      title:
                        "payment_intent_payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          boleto: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  expires_after_days: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                      Schema.isLessThanOrEqualTo(60).annotate({
                        expected: "a value less than or equal to 60",
                      }),
                    ),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          card: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  cvc_token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  installments: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.Boolean),
                        plan: Schema.optionalKey(
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                count: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                interval: Schema.optionalKey(
                                  Schema.Literal("month"),
                                ),
                                type: Schema.Union([
                                  Schema.Literal("bonus"),
                                  Schema.Literal("fixed_count"),
                                  Schema.Literal("revolving"),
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
                            ).annotate({ title: "installment_plan" }),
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
                    ).annotate({ title: "installments_param" }),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        amount_type: Schema.Union([
                          Schema.Literal("fixed"),
                          Schema.Literal("maximum"),
                        ]),
                        description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(200)),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        interval: Schema.Union([
                          Schema.Literal("day"),
                          Schema.Literal("month"),
                          Schema.Literal("sporadic"),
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
                        reference: Schema.String.check(
                          Schema.isMaxCodePoints(80),
                        ),
                        start_date: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        supported_types: Schema.optionalKey(
                          Schema.Array(Schema.Literal("india")),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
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
                  request_extended_authorization: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("if_available"),
                      Schema.Literal("never"),
                    ]),
                  ),
                  request_incremental_authorization: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("if_available"),
                      Schema.Literal("never"),
                    ]),
                  ),
                  request_multicapture: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("if_available"),
                      Schema.Literal("never"),
                    ]),
                  ),
                  request_overcapture: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("if_available"),
                      Schema.Literal("never"),
                    ]),
                  ),
                  request_three_d_secure: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("any"),
                      Schema.Literal("automatic"),
                      Schema.Literal("challenge"),
                    ]),
                  ),
                  require_cvc_recollection: Schema.optionalKey(Schema.Boolean),
                  setup_credential_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("installment"),
                      Schema.Literal("recurring"),
                      Schema.Literal("unscheduled"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  statement_descriptor_suffix_kana: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(22)),
                      Schema.Literal(""),
                    ]),
                  ),
                  statement_descriptor_suffix_kanji: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(17)),
                      Schema.Literal(""),
                    ]),
                  ),
                  stored_credential_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("installment"),
                      Schema.Literal("recurring"),
                      Schema.Literal("unscheduled"),
                    ]),
                  ),
                  three_d_secure: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ares_trans_status: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("A"),
                            Schema.Literal("C"),
                            Schema.Literal("I"),
                            Schema.Literal("N"),
                            Schema.Literal("R"),
                            Schema.Literal("U"),
                            Schema.Literal("Y"),
                          ]),
                        ),
                        cryptogram: Schema.String.check(
                          Schema.isMaxCodePoints(5000),
                        ),
                        electronic_commerce_indicator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("01"),
                            Schema.Literal("02"),
                            Schema.Literal("05"),
                            Schema.Literal("06"),
                            Schema.Literal("07"),
                          ]),
                        ),
                        exemption_indicator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("low_risk"),
                            Schema.Literal("none"),
                          ]),
                        ),
                        network_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              cartes_bancaires: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    cb_avalgo: Schema.Union([
                                      Schema.Literal("0"),
                                      Schema.Literal("1"),
                                      Schema.Literal("2"),
                                      Schema.Literal("3"),
                                      Schema.Literal("4"),
                                      Schema.Literal("A"),
                                    ]),
                                    cb_exemption: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4),
                                      ),
                                    ),
                                    cb_score: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(99).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 99",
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
                                    "cartes_bancaires_network_options_param",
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
                          ).annotate({ title: "network_options_param" }),
                        ),
                        requestor_challenge_indicator: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(2)),
                        ),
                        transaction_id: Schema.String.check(
                          Schema.isMaxCodePoints(5000),
                        ),
                        version: Schema.Union([
                          Schema.Literal("1.0.2"),
                          Schema.Literal("2.1.0"),
                          Schema.Literal("2.2.0"),
                          Schema.Literal("2.3.0"),
                          Schema.Literal("2.3.1"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "payment_method_options_param" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_intent_param" }),
              Schema.Literal(""),
            ]),
          ),
          card_present: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("manual"),
                      Schema.Literal("manual_preferred"),
                    ]),
                  ),
                  request_extended_authorization: Schema.optionalKey(
                    Schema.Boolean,
                  ),
                  request_incremental_authorization_support: Schema.optionalKey(
                    Schema.Boolean,
                  ),
                  routing: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        requested_priority: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("domestic"),
                            Schema.Literal("international"),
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
                      title: "routing_payment_method_options_param",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          cashapp: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          crypto: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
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
                          ).annotate({ title: "eu_bank_transfer_params" }),
                        ),
                        requested_address_types: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("aba"),
                              Schema.Literal("iban"),
                              Schema.Literal("sepa"),
                              Schema.Literal("sort_code"),
                              Schema.Literal("spei"),
                              Schema.Literal("swift"),
                              Schema.Literal("zengin"),
                            ]),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("eu_bank_transfer"),
                          Schema.Literal("gb_bank_transfer"),
                          Schema.Literal("jp_bank_transfer"),
                          Schema.Literal("mx_bank_transfer"),
                          Schema.Literal("us_bank_transfer"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "bank_transfer_param" }),
                  ),
                  funding_type: Schema.optionalKey(
                    Schema.Literal("bank_transfer"),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          eps: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          fpx: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          giropay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          grabpay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          ideal: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          interac_present: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          kakao_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          klarna: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  on_demand: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        average_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        maximum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        minimum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        purchase_interval: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("week"),
                            Schema.Literal("year"),
                          ]),
                        ),
                        purchase_interval_count: Schema.optionalKey(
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
                    ).annotate({ title: "on_demand_param" }),
                  ),
                  preferred_locale: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cs-CZ"),
                      Schema.Literal("da-DK"),
                      Schema.Literal("de-AT"),
                      Schema.Literal("de-CH"),
                      Schema.Literal("de-DE"),
                      Schema.Literal("el-GR"),
                      Schema.Literal("en-AT"),
                      Schema.Literal("en-AU"),
                      Schema.Literal("en-BE"),
                      Schema.Literal("en-CA"),
                      Schema.Literal("en-CH"),
                      Schema.Literal("en-CZ"),
                      Schema.Literal("en-DE"),
                      Schema.Literal("en-DK"),
                      Schema.Literal("en-ES"),
                      Schema.Literal("en-FI"),
                      Schema.Literal("en-FR"),
                      Schema.Literal("en-GB"),
                      Schema.Literal("en-GR"),
                      Schema.Literal("en-IE"),
                      Schema.Literal("en-IT"),
                      Schema.Literal("en-NL"),
                      Schema.Literal("en-NO"),
                      Schema.Literal("en-NZ"),
                      Schema.Literal("en-PL"),
                      Schema.Literal("en-PT"),
                      Schema.Literal("en-RO"),
                      Schema.Literal("en-SE"),
                      Schema.Literal("en-US"),
                      Schema.Literal("es-ES"),
                      Schema.Literal("es-US"),
                      Schema.Literal("fi-FI"),
                      Schema.Literal("fr-BE"),
                      Schema.Literal("fr-CA"),
                      Schema.Literal("fr-CH"),
                      Schema.Literal("fr-FR"),
                      Schema.Literal("it-CH"),
                      Schema.Literal("it-IT"),
                      Schema.Literal("nb-NO"),
                      Schema.Literal("nl-BE"),
                      Schema.Literal("nl-NL"),
                      Schema.Literal("pl-PL"),
                      Schema.Literal("pt-PT"),
                      Schema.Literal("ro-RO"),
                      Schema.Literal("sv-FI"),
                      Schema.Literal("sv-SE"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  subscriptions: Schema.optionalKey(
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
                            name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(255)),
                            ),
                            next_billing: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  amount: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                  date: Schema.String.check(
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
                                title: "subscription_next_billing_param",
                              }),
                            ),
                            reference: Schema.String.check(
                              Schema.isMaxCodePoints(255),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "subscription_param" }),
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
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          konbini: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  confirmation_number: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(11)),
                      Schema.Literal(""),
                    ]),
                  ),
                  expires_after_days: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(60).annotate({
                          expected: "a value less than or equal to 60",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  expires_at: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  product_description: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(22)),
                      Schema.Literal(""),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          kr_card: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          link: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          mb_way: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          mobilepay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          multibanco: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          naver_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          nz_bank_account: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          oxxo: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  expires_after_days: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                      Schema.isLessThanOrEqualTo(7).annotate({
                        expected: "a value less than or equal to 7",
                      }),
                    ),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          p24: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                  tos_shown_and_accepted: Schema.optionalKey(Schema.Boolean),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          pay_by_bank: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          payco: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          paynow: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          paypal: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  preferred_locale: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cs-CZ"),
                      Schema.Literal("da-DK"),
                      Schema.Literal("de-AT"),
                      Schema.Literal("de-DE"),
                      Schema.Literal("de-LU"),
                      Schema.Literal("el-GR"),
                      Schema.Literal("en-GB"),
                      Schema.Literal("en-US"),
                      Schema.Literal("es-ES"),
                      Schema.Literal("fi-FI"),
                      Schema.Literal("fr-BE"),
                      Schema.Literal("fr-FR"),
                      Schema.Literal("fr-LU"),
                      Schema.Literal("hu-HU"),
                      Schema.Literal("it-IT"),
                      Schema.Literal("nl-BE"),
                      Schema.Literal("nl-NL"),
                      Schema.Literal("pl-PL"),
                      Schema.Literal("pt-PT"),
                      Schema.Literal("sk-SK"),
                      Schema.Literal("sv-SE"),
                    ]),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(127)),
                  ),
                  risk_correlation_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(32)),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          paypay: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "payment_method_options_param" }),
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
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                            Schema.Literal(""),
                          ]),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("adhoc"),
                            Schema.Literal("annual"),
                            Schema.Literal("daily"),
                            Schema.Literal("fortnightly"),
                            Schema.Literal("monthly"),
                            Schema.Literal("quarterly"),
                            Schema.Literal("semi_annual"),
                            Schema.Literal("weekly"),
                          ]),
                        ),
                        payments_per_period: Schema.optionalKey(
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
                        purpose: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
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
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title:
                        "payment_intent_payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          pix: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  amount_includes_iof: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("always"),
                      Schema.Literal("never"),
                    ]),
                  ),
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
                  expires_at: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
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
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        amount_includes_iof: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("always"),
                            Schema.Literal("never"),
                          ]),
                        ),
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ format: "currency" }),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                        reference: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(35)),
                        ),
                        start_date: Schema.optionalKey(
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
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          promptpay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          revolut_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          samsung_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          satispay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          scalapay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          sequra: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          sofort: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  preferred_language: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("de"),
                      Schema.Literal("en"),
                      Schema.Literal("es"),
                      Schema.Literal("fr"),
                      Schema.Literal("it"),
                      Schema.Literal("nl"),
                      Schema.Literal("pl"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          sunbit: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  capture_method: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("manual"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          swish: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  reference: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          twint: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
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
                              expected: "a value greater than or equal to 1",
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
                    ).annotate({
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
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
                            title: "linked_account_options_filters_param",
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
                        return_url: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "linked_account_options_param" }),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        collection_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("paper"),
                          ]),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "mandate_options_param" }),
                  ),
                  networks: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        requested: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("ach"),
                              Schema.Literal("us_domestic_wire"),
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
                    ).annotate({ title: "networks_options_param" }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                  target_date: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  transaction_purpose: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("goods"),
                      Schema.Literal("other"),
                      Schema.Literal("services"),
                      Schema.Literal("unspecified"),
                    ]),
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
                title: "payment_intent_payment_method_options_param",
              }),
              Schema.Literal(""),
            ]),
          ),
          wechat_pay: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  app_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  client: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("android"),
                      Schema.Literal("ios"),
                      Schema.Literal("web"),
                    ]),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          wero: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
              Schema.Literal(""),
            ]),
          ),
          zip: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  setup_future_usage: Schema.optionalKey(
                    Schema.Literal("none"),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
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
        title: "payment_method_options_param",
        description:
          "Payment method-specific configuration for this PaymentIntent.",
      }),
    ),
    radar_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_free_trial: Schema.optionalKey(Schema.Boolean),
          referrer: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          session: Schema.optionalKey(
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
        title: "radar_options_with_peval_options",
        description:
          "Options to configure Radar. Learn more about [Radar Sessions](https://docs.stripe.com/radar/radar-session).",
      }),
    ),
    receipt_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Email address to send the receipt to. If you specify `receipt_email` for a payment in live mode, you send a receipt regardless of your [email settings](https://dashboard.stripe.com/account/emails).",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
    ),
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. If you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-confirm).",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    setup_future_usage: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("off_session"),
        Schema.Literal("on_session"),
      ]).annotate({
        description:
          "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
      }),
    ),
    shipping: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.StructWithRest(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              country: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              line1: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              line2: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              postal_code: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              state: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "optional_fields_address" }),
          carrier: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          phone: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          tracking_number: Schema.optionalKey(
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
        title: "optional_fields_shipping",
        description: "Shipping information for this PaymentIntent.",
      }),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nSetting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    statement_descriptor_suffix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. A suffix longer than 22 characters returns an error. If a valid suffix makes the complete statement descriptor longer than 22 characters, Stripe truncates the descriptor instead of returning an error. Learn how to [fit the suffix in the complete descriptor](https://docs.stripe.com/get-started/account/statement-descriptors#suffix-length).",
      }).check(Schema.isMaxCodePoints(22)),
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
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          destination: Schema.String,
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
              Schema.Literal(""),
            ]),
          ),
          payment_data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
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
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "transfer_data_payment_data_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "transfer_data_creation_params",
        description:
          "The parameters that you can use to automatically create a Transfer.\nLearn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
      }),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies the resulting payment as part of a group. Learn more about the [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers).",
      }),
    ),
    use_stripe_sdk: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
      }),
    ),
  }),
);
export type PostPaymentIntentsInput = typeof PostPaymentIntentsInput.Type;
export const GetPaymentIntentsSearchInput = /* @__PURE__ */ initializeSchema(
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
export type GetPaymentIntentsSearchInput =
  typeof GetPaymentIntentsSearchInput.Type;
export const GetPaymentIntentsIntentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      client_secret: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetPaymentIntentsIntentInput =
  typeof GetPaymentIntentsIntentInput.Type;
export const PostPaymentIntentsIntentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      allowed_payment_method_types: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("acss_debit"),
            Schema.Literal("affirm"),
            Schema.Literal("afterpay_clearpay"),
            Schema.Literal("alipay"),
            Schema.Literal("alma"),
            Schema.Literal("amazon_pay"),
            Schema.Literal("au_becs_debit"),
            Schema.Literal("bacs_debit"),
            Schema.Literal("bancontact"),
            Schema.Literal("billie"),
            Schema.Literal("bizum"),
            Schema.Literal("blik"),
            Schema.Literal("boku_promptpay"),
            Schema.Literal("boleto"),
            Schema.Literal("capchase_pay"),
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("cashapp"),
            Schema.Literal("check_scan"),
            Schema.Literal("click_to_pay"),
            Schema.Literal("crypto"),
            Schema.Literal("customer_balance"),
            Schema.Literal("demo_pay"),
            Schema.Literal("duitnow"),
            Schema.Literal("dummy_auth_push"),
            Schema.Literal("dummy_passthrough_card"),
            Schema.Literal("edenred"),
            Schema.Literal("eps"),
            Schema.Literal("fpx"),
            Schema.Literal("gcash"),
            Schema.Literal("getbalance"),
            Schema.Literal("gift_card"),
            Schema.Literal("giropay"),
            Schema.Literal("gopay"),
            Schema.Literal("grabpay"),
            Schema.Literal("id_bank_transfer"),
            Schema.Literal("ideal"),
            Schema.Literal("interac_present"),
            Schema.Literal("kakao_pay"),
            Schema.Literal("klarna"),
            Schema.Literal("knet"),
            Schema.Literal("konbini"),
            Schema.Literal("kr_card"),
            Schema.Literal("kr_market"),
            Schema.Literal("kriya"),
            Schema.Literal("link"),
            Schema.Literal("mb_way"),
            Schema.Literal("mobilepay"),
            Schema.Literal("momo"),
            Schema.Literal("mondu"),
            Schema.Literal("multibanco"),
            Schema.Literal("naver_pay"),
            Schema.Literal("netbanking"),
            Schema.Literal("ng_bank"),
            Schema.Literal("ng_bank_transfer"),
            Schema.Literal("ng_card"),
            Schema.Literal("ng_market"),
            Schema.Literal("ng_ussd"),
            Schema.Literal("ng_wallet"),
            Schema.Literal("nz_bank_account"),
            Schema.Literal("octopus"),
            Schema.Literal("oxxo"),
            Schema.Literal("p24"),
            Schema.Literal("paper_check"),
            Schema.Literal("pay_by_bank"),
            Schema.Literal("payco"),
            Schema.Literal("paynow"),
            Schema.Literal("paypal"),
            Schema.Literal("paypay"),
            Schema.Literal("payto"),
            Schema.Literal("pix"),
            Schema.Literal("promptpay"),
            Schema.Literal("qris"),
            Schema.Literal("rechnung"),
            Schema.Literal("revolut_pay"),
            Schema.Literal("samsung_pay"),
            Schema.Literal("satispay"),
            Schema.Literal("scalapay"),
            Schema.Literal("sepa_debit"),
            Schema.Literal("sequra"),
            Schema.Literal("shop_pay"),
            Schema.Literal("shopeepay"),
            Schema.Literal("sofort"),
            Schema.Literal("south_korea_market"),
            Schema.Literal("stripe_balance"),
            Schema.Literal("sunbit"),
            Schema.Literal("swish"),
            Schema.Literal("tamara"),
            Schema.Literal("test_pay"),
            Schema.Literal("touch_n_go"),
            Schema.Literal("truemoney"),
            Schema.Literal("twint"),
            Schema.Literal("upi"),
            Schema.Literal("us_bank_account"),
            Schema.Literal("us_cash_voucher"),
            Schema.Literal("vipps"),
            Schema.Literal("wechat_pay"),
            Schema.Literal("wero"),
            Schema.Literal("zip"),
          ]),
        ).annotate({
          description:
            "The list of payment method types allowed for use with this payment. Stripe automatically returns compatible payment methods from this list in the `payment_method_types` field of the response, based on the other PaymentIntent parameters, such as `currency`, `amount`, and `customer`.",
        }),
      ),
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Amount intended to be collected by this PaymentIntent. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge \u00A5100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      amount_details: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              discount_amount: Schema.optionalKey(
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
              enforce_arithmetic_validation: Schema.optionalKey(Schema.Boolean),
              line_items: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        discount_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        payment_method_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              card: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    commodity_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(12),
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
                                    "payment_intent_amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              card_present: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    commodity_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(12),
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
                                    "amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              klarna: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    image_url: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4096),
                                      ),
                                    ),
                                    product_url: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4096),
                                      ),
                                    ),
                                    reference: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(255),
                                      ),
                                    ),
                                    subscription_reference: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(255),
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
                                    "payment_intent_amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              paypal: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    category: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("digital_goods"),
                                        Schema.Literal("donation"),
                                        Schema.Literal("physical_goods"),
                                      ]),
                                    ),
                                    description: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(127),
                                      ),
                                    ),
                                    sold_by: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(127),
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
                                    "amount_details_line_item_payment_method_options_param",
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
                            title:
                              "amount_details_line_item_payment_method_options_param",
                          }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                        product_name: Schema.String.check(
                          Schema.isMaxCodePoints(1024),
                        ),
                        quantity: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        tax: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              total_tax_amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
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
                            title: "amount_details_line_item_tax_param",
                          }),
                        ),
                        unit_cost: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        unit_of_measure: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "amount_details_line_item_param" }),
                  ).check(Schema.isMaxLength(200)),
                  Schema.Literal(""),
                ]),
              ),
              shipping: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      from_postal_code: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(10)),
                          Schema.Literal(""),
                        ]),
                      ),
                      to_postal_code: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(10)),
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
                  ).annotate({ title: "amount_details_shipping_param" }),
                  Schema.Literal(""),
                ]),
              ),
              tax: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      total_tax_amount: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "amount_details_tax_param" }),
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
          ).annotate({ title: "amount_details_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Provides industry-specific information about the amount.",
        }),
      ),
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
            "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }),
      ),
      capture_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("automatic"),
          Schema.Literal("automatic_async"),
          Schema.Literal("manual"),
        ]).annotate({
          description:
            "Controls when the funds will be captured from the customer's account.",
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
          description:
            "ID of the Customer this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Customers cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Customer after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Customer instead.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the Account representing the customer that this PaymentIntent belongs to, if one exists.\n\nPayment methods attached to other Accounts cannot be used with this PaymentIntent.\n\nIf [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) is set and this PaymentIntent's payment method is not `card_present`, then the payment method attaches to the Account after the PaymentIntent has been confirmed and any required actions from the user are complete. If the payment method is `card_present` and isn't a digital wallet, then a [generated_card](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card is created and attached to the Account instead.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(1000)),
      ),
      excluded_payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Union([
              Schema.Literal("acss_debit"),
              Schema.Literal("affirm"),
              Schema.Literal("afterpay_clearpay"),
              Schema.Literal("alipay"),
              Schema.Literal("alma"),
              Schema.Literal("amazon_pay"),
              Schema.Literal("au_becs_debit"),
              Schema.Literal("bacs_debit"),
              Schema.Literal("bancontact"),
              Schema.Literal("billie"),
              Schema.Literal("bizum"),
              Schema.Literal("blik"),
              Schema.Literal("boleto"),
              Schema.Literal("card"),
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
              Schema.Literal("customer_balance"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("giropay"),
              Schema.Literal("grabpay"),
              Schema.Literal("ideal"),
              Schema.Literal("kakao_pay"),
              Schema.Literal("klarna"),
              Schema.Literal("konbini"),
              Schema.Literal("kr_card"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("multibanco"),
              Schema.Literal("naver_pay"),
              Schema.Literal("nz_bank_account"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("payco"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("revolut_pay"),
              Schema.Literal("samsung_pay"),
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
            "The list of payment method types to exclude from use with this payment.",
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
      hooks: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            inputs: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        calculation: Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                          Schema.Literal(""),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "async_workflows_inputs_tax_param" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "async_workflows_inputs_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "async_workflows_param",
          description:
            "Automations to be run during the PaymentIntent lifecycle",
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
      payment_details: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              car_rental_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        carrier_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        days_rented: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                            Schema.isLessThanOrEqualTo(999).annotate({
                              expected: "a value less than or equal to 999",
                            }),
                          ),
                        ),
                        distance: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                              unit: Schema.Union([
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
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
                          ).annotate({ title: "distance" }),
                        ),
                        drivers: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                date_of_birth: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      day: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(31).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 31",
                                          },
                                        ),
                                      ),
                                      month: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(12).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 12",
                                          },
                                        ),
                                      ),
                                      year: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1900,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1900",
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
                                  ).annotate({ title: "date_of_birth" }),
                                ),
                                driver_identification_number:
                                  Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                driver_tax_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "driver" }),
                          ),
                        ),
                        drop_off: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("liability_supplement"),
                                  Schema.Literal("loss_damage_waiver"),
                                  Schema.Literal("other"),
                                  Schema.Literal("partial_damage_waiver"),
                                  Schema.Literal("personal_accident"),
                                  Schema.Literal("personal_effects"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        pickup: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
                                    ),
                                  ),
                                  maximum_free_miles_or_kilometers:
                                    Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(
                                          9999,
                                        ).annotate({
                                          expected:
                                            "a value less than or equal to 9999",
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
                              ).annotate({ title: "discounts" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 0",
                                        },
                                      ),
                                    ),
                                    type: Schema.Union([
                                      Schema.Literal("extra_mileage"),
                                      Schema.Literal("gas"),
                                      Schema.Literal("gps"),
                                      Schema.Literal("late_charge"),
                                      Schema.Literal("one_way_drop_off"),
                                      Schema.Literal("other"),
                                      Schema.Literal("parking"),
                                      Schema.Literal("phone"),
                                      Schema.Literal("regular_mileage"),
                                      Schema.Literal("towing"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            rate_per_unit: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            rate_unit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("days"),
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
                                Schema.Literal("months"),
                                Schema.Literal("weeks"),
                              ]),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                        vehicle: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              make: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              model: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              odometer: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("cargo_van"),
                                  Schema.Literal("compact"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("exotic"),
                                  Schema.Literal("exotic_suv"),
                                  Schema.Literal("fifteen_passenger_van"),
                                  Schema.Literal("four_wheel_drive"),
                                  Schema.Literal("full_size"),
                                  Schema.Literal("intermediate"),
                                  Schema.Literal("large_suv"),
                                  Schema.Literal("large_truck"),
                                  Schema.Literal("luxury"),
                                  Schema.Literal("medium_suv"),
                                  Schema.Literal("midsize"),
                                  Schema.Literal("mini"),
                                  Schema.Literal("minivan"),
                                  Schema.Literal("miscellaneous"),
                                  Schema.Literal("moped"),
                                  Schema.Literal("moving_van"),
                                  Schema.Literal("premium"),
                                  Schema.Literal("regular"),
                                  Schema.Literal("small_medium_truck"),
                                  Schema.Literal("small_suv"),
                                  Schema.Literal("special"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("stretch"),
                                  Schema.Literal("subcompact"),
                                  Schema.Literal("taxi"),
                                  Schema.Literal("twelve_foot_truck"),
                                  Schema.Literal("twelve_passenger_van"),
                                  Schema.Literal("twenty_foot_truck"),
                                  Schema.Literal("twenty_four_foot_truck"),
                                  Schema.Literal("twenty_six_foot_truck"),
                                  Schema.Literal("unique"),
                                ]),
                              ),
                              vehicle_class: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("first_class"),
                                  Schema.Literal("premium_economy"),
                                ]),
                              ),
                              vehicle_identification_number: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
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
                          ).annotate({ title: "vehicle" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "car_rental_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              customer_reference: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Schema.Literal(""),
                ]),
              ),
              lodging_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        accommodation: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              accommodation_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("apartment"),
                                  Schema.Literal("cabana"),
                                  Schema.Literal("house"),
                                  Schema.Literal("penthouse"),
                                  Schema.Literal("room"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("suite"),
                                  Schema.Literal("villa"),
                                ]),
                              ),
                              bed_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              daily_rate_amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              nights: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                  Schema.isLessThanOrEqualTo(999).annotate({
                                    expected:
                                      "a value less than or equal to 999",
                                  }),
                                ),
                              ),
                              number_of_rooms: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              rate_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              smoking_indicator: Schema.optionalKey(
                                Schema.Boolean,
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
                          ).annotate({ title: "accommodation" }),
                        ),
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        checkin_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        checkout_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        fire_safety_act_compliance_indicator:
                          Schema.optionalKey(Schema.Boolean),
                        guests: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "guest" }),
                          ),
                        ),
                        host: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    city: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line1: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line2: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    postal_code: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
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
                                ).annotate({ title: "required_address" }),
                              ),
                              country_of_domicile: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              host_reference: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              host_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("hostel"),
                                  Schema.Literal("hotel"),
                                  Schema.Literal("owner"),
                                  Schema.Literal("rental_agency"),
                                ]),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              number_of_reservations: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              property_phone_number: Schema.optionalKey(
                                Schema.String,
                              ),
                              registered_at: Schema.optionalKey(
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
                          ).annotate({ title: "host" }),
                        ),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("bankruptcy"),
                                  Schema.Literal("cancelation"),
                                  Schema.Literal("emergency"),
                                  Schema.Literal("medical"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        renter_id_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(25)),
                        ),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            cash_advances: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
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
                              ).annotate({ title: "discount" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                      ),
                                    ),
                                    type: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("gift_shop"),
                                        Schema.Literal("laundry"),
                                        Schema.Literal("mini_bar"),
                                        Schema.Literal("other"),
                                        Schema.Literal("phone"),
                                        Schema.Literal("restaurant"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            prepaid_amount: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "lodging_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              order_reference: Schema.optionalKey(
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
          ).annotate({ title: "payment_details" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Provides industry-specific information about the charge.",
        }),
      ),
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a PaymentMethod to attach to this PaymentIntent. To unset this field to null, pass in an empty string.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_method_configuration: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this PaymentIntent.",
        }).check(Schema.isMaxCodePoints(100)),
      ),
      payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  institution_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  transit_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            affirm: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            alipay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  sort_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bancontact: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billie: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line1: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line2: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          postal_code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "billing_details_address" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  email: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(800),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  name: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  tax_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_details_inner_params" }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            blik: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            boleto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            cashapp: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            crypto: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            customer_balance: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            eps: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("arzte_und_apotheker_bank"),
                      Schema.Literal("austrian_anadi_bank_ag"),
                      Schema.Literal("bank_austria"),
                      Schema.Literal("bankhaus_carl_spangler"),
                      Schema.Literal("bankhaus_schelhammer_und_schattera_ag"),
                      Schema.Literal("bawag_psk_ag"),
                      Schema.Literal("bks_bank_ag"),
                      Schema.Literal("brull_kallmus_bank_ag"),
                      Schema.Literal("btv_vier_lander_bank"),
                      Schema.Literal("capital_bank_grawe_gruppe_ag"),
                      Schema.Literal("deutsche_bank_ag"),
                      Schema.Literal("dolomitenbank"),
                      Schema.Literal("easybank_ag"),
                      Schema.Literal("erste_bank_und_sparkassen"),
                      Schema.Literal("hypo_alpeadriabank_international_ag"),
                      Schema.Literal("hypo_bank_burgenland_aktiengesellschaft"),
                      Schema.Literal("hypo_noe_lb_fur_niederosterreich_u_wien"),
                      Schema.Literal("hypo_oberosterreich_salzburg_steiermark"),
                      Schema.Literal("hypo_tirol_bank_ag"),
                      Schema.Literal("hypo_vorarlberg_bank_ag"),
                      Schema.Literal("marchfelder_bank"),
                      Schema.Literal("oberbank_ag"),
                      Schema.Literal("raiffeisen_bankengruppe_osterreich"),
                      Schema.Literal("schoellerbank_ag"),
                      Schema.Literal("sparda_bank_wien"),
                      Schema.Literal("volksbank_gruppe"),
                      Schema.Literal("volkskreditbank_ag"),
                      Schema.Literal("vr_bank_braunau"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            fpx: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.Union([
                    Schema.Literal("affin_bank"),
                    Schema.Literal("agrobank"),
                    Schema.Literal("alliance_bank"),
                    Schema.Literal("ambank"),
                    Schema.Literal("bank_islam"),
                    Schema.Literal("bank_muamalat"),
                    Schema.Literal("bank_of_china"),
                    Schema.Literal("bank_rakyat"),
                    Schema.Literal("bnp_paribas"),
                    Schema.Literal("bsn"),
                    Schema.Literal("cimb"),
                    Schema.Literal("citibank"),
                    Schema.Literal("deutsche_bank"),
                    Schema.Literal("hong_leong_bank"),
                    Schema.Literal("hsbc"),
                    Schema.Literal("kfh"),
                    Schema.Literal("maybank2e"),
                    Schema.Literal("maybank2u"),
                    Schema.Literal("mbsb_bank"),
                    Schema.Literal("ocbc"),
                    Schema.Literal("pb_enterprise"),
                    Schema.Literal("public_bank"),
                    Schema.Literal("rhb"),
                    Schema.Literal("standard_chartered"),
                    Schema.Literal("uob"),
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
            giropay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            grabpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            ideal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("abn_amro"),
                      Schema.Literal("adyen"),
                      Schema.Literal("asn_bank"),
                      Schema.Literal("bunq"),
                      Schema.Literal("buut"),
                      Schema.Literal("finom"),
                      Schema.Literal("handelsbanken"),
                      Schema.Literal("ing"),
                      Schema.Literal("knab"),
                      Schema.Literal("mollie"),
                      Schema.Literal("moneyou"),
                      Schema.Literal("n26"),
                      Schema.Literal("nn"),
                      Schema.Literal("rabobank"),
                      Schema.Literal("regiobank"),
                      Schema.Literal("revolut"),
                      Schema.Literal("sns_bank"),
                      Schema.Literal("triodos_bank"),
                      Schema.Literal("van_lanschot"),
                      Schema.Literal("yoursafe"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            interac_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  dob: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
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
                    ).annotate({ title: "date_of_birth" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            konbini: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kr_card: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            mb_way: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            multibanco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            naver_pay: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  funding: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("card"),
                      Schema.Literal("points"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_name: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  branch_code: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(128)),
                  ),
                  suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            oxxo: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            p24: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("alior_bank"),
                      Schema.Literal("bank_millennium"),
                      Schema.Literal("bank_nowy_bfg_sa"),
                      Schema.Literal("bank_pekao_sa"),
                      Schema.Literal("banki_spbdzielcze"),
                      Schema.Literal("blik"),
                      Schema.Literal("bnp_paribas"),
                      Schema.Literal("boz"),
                      Schema.Literal("citi_handlowy"),
                      Schema.Literal("credit_agricole"),
                      Schema.Literal("envelobank"),
                      Schema.Literal("etransfer_pocztowy24"),
                      Schema.Literal("getin_bank"),
                      Schema.Literal("ideabank"),
                      Schema.Literal("ing"),
                      Schema.Literal("inteligo"),
                      Schema.Literal("mbank_mtransfer"),
                      Schema.Literal("nest_przelew"),
                      Schema.Literal("noble_pay"),
                      Schema.Literal("pbac_z_ipko"),
                      Schema.Literal("plus_bank"),
                      Schema.Literal("santander_przelew24"),
                      Schema.Literal("tmobile_usbugi_bankowe"),
                      Schema.Literal("toyota_bank"),
                      Schema.Literal("velobank"),
                      Schema.Literal("volkswagen_bank"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paynow: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypal: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  bsb_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  pay_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pix: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            promptpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            radar_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  session: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "radar_options_with_hidden_options" }),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            satispay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            scalapay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            sequra: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sofort: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  country: Schema.Union([
                    Schema.Literal("AT"),
                    Schema.Literal("BE"),
                    Schema.Literal("DE"),
                    Schema.Literal("ES"),
                    Schema.Literal("IT"),
                    Schema.Literal("NL"),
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
            sunbit: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            swish: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            twint: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            type: Schema.Union([
              Schema.Literal("acss_debit"),
              Schema.Literal("affirm"),
              Schema.Literal("afterpay_clearpay"),
              Schema.Literal("alipay"),
              Schema.Literal("alma"),
              Schema.Literal("amazon_pay"),
              Schema.Literal("au_becs_debit"),
              Schema.Literal("bacs_debit"),
              Schema.Literal("bancontact"),
              Schema.Literal("billie"),
              Schema.Literal("bizum"),
              Schema.Literal("blik"),
              Schema.Literal("boleto"),
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
              Schema.Literal("customer_balance"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("giropay"),
              Schema.Literal("grabpay"),
              Schema.Literal("ideal"),
              Schema.Literal("kakao_pay"),
              Schema.Literal("klarna"),
              Schema.Literal("konbini"),
              Schema.Literal("kr_card"),
              Schema.Literal("link"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("multibanco"),
              Schema.Literal("naver_pay"),
              Schema.Literal("nz_bank_account"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("payco"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("revolut_pay"),
              Schema.Literal("samsung_pay"),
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
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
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
                    ).annotate({ title: "mandate_options" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            us_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("company"),
                      Schema.Literal("individual"),
                    ]),
                  ),
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("checking"),
                      Schema.Literal("savings"),
                    ]),
                  ),
                  financial_connections_account: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  routing_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            wero: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            zip: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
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
          title: "payment_method_data_params",
          description:
            "If provided, this hash will be used to create a PaymentMethod. The new PaymentMethod will appear\nin the [payment_method](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-payment_method)\nproperty on the PaymentIntent.",
        }),
      ),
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
                          custom_mandate_url: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(
                                Schema.isMinLength(1),
                                Schema.isMaxCodePoints(2048),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          interval_description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                          ),
                          payment_schedule: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("combined"),
                              Schema.Literal("interval"),
                              Schema.Literal("sporadic"),
                            ]),
                          ),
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
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            affirm: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(30)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(128)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            alipay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          reference_prefix: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(12)),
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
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
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            billie: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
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
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            registration_number: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "company_details_param" }),
                        Schema.Literal(""),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            bizum: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            blik: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          expires_at: Schema.optionalKey(
                            Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            boleto: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    expires_after_days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(60).annotate({
                          expected: "a value less than or equal to 60",
                        }),
                      ),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            card: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    cvc_token: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    installments: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.optionalKey(Schema.Boolean),
                          plan: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  count: Schema.optionalKey(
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
                                  interval: Schema.optionalKey(
                                    Schema.Literal("month"),
                                  ),
                                  type: Schema.Union([
                                    Schema.Literal("bonus"),
                                    Schema.Literal("fixed_count"),
                                    Schema.Literal("revolving"),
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
                              ).annotate({ title: "installment_plan" }),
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
                      ).annotate({ title: "installments_param" }),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          amount: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          amount_type: Schema.Union([
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                          description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(200)),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          interval: Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("sporadic"),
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
                          reference: Schema.String.check(
                            Schema.isMaxCodePoints(80),
                          ),
                          start_date: Schema.Number.annotate({
                            format: "unix-time",
                          }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          supported_types: Schema.optionalKey(
                            Schema.Array(Schema.Literal("india")),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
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
                    request_extended_authorization: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_incremental_authorization: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_multicapture: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_overcapture: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_three_d_secure: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("any"),
                        Schema.Literal("automatic"),
                        Schema.Literal("challenge"),
                      ]),
                    ),
                    require_cvc_recollection: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                    setup_credential_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("installment"),
                        Schema.Literal("recurring"),
                        Schema.Literal("unscheduled"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    statement_descriptor_suffix_kana: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(22)),
                        Schema.Literal(""),
                      ]),
                    ),
                    statement_descriptor_suffix_kanji: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(17)),
                        Schema.Literal(""),
                      ]),
                    ),
                    stored_credential_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("installment"),
                        Schema.Literal("recurring"),
                        Schema.Literal("unscheduled"),
                      ]),
                    ),
                    three_d_secure: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          ares_trans_status: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("A"),
                              Schema.Literal("C"),
                              Schema.Literal("I"),
                              Schema.Literal("N"),
                              Schema.Literal("R"),
                              Schema.Literal("U"),
                              Schema.Literal("Y"),
                            ]),
                          ),
                          cryptogram: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          electronic_commerce_indicator: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("01"),
                              Schema.Literal("02"),
                              Schema.Literal("05"),
                              Schema.Literal("06"),
                              Schema.Literal("07"),
                            ]),
                          ),
                          exemption_indicator: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("low_risk"),
                              Schema.Literal("none"),
                            ]),
                          ),
                          network_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                cartes_bancaires: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      cb_avalgo: Schema.Union([
                                        Schema.Literal("0"),
                                        Schema.Literal("1"),
                                        Schema.Literal("2"),
                                        Schema.Literal("3"),
                                        Schema.Literal("4"),
                                        Schema.Literal("A"),
                                      ]),
                                      cb_exemption: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isMaxCodePoints(4),
                                        ),
                                      ),
                                      cb_score: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                          Schema.isLessThanOrEqualTo(
                                            99,
                                          ).annotate({
                                            expected:
                                              "a value less than or equal to 99",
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
                                      "cartes_bancaires_network_options_param",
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
                            ).annotate({ title: "network_options_param" }),
                          ),
                          requestor_challenge_indicator: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(2)),
                          ),
                          transaction_id: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          version: Schema.Union([
                            Schema.Literal("1.0.2"),
                            Schema.Literal("2.1.0"),
                            Schema.Literal("2.2.0"),
                            Schema.Literal("2.3.0"),
                            Schema.Literal("2.3.1"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "payment_method_options_param" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_intent_param" }),
                Schema.Literal(""),
              ]),
            ),
            card_present: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("manual"),
                        Schema.Literal("manual_preferred"),
                      ]),
                    ),
                    request_extended_authorization: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                    request_incremental_authorization_support:
                      Schema.optionalKey(Schema.Boolean),
                    routing: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          requested_priority: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("domestic"),
                              Schema.Literal("international"),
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
                        title: "routing_payment_method_options_param",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            cashapp: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            crypto: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                            ).annotate({ title: "eu_bank_transfer_params" }),
                          ),
                          requested_address_types: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Literal("aba"),
                                Schema.Literal("iban"),
                                Schema.Literal("sepa"),
                                Schema.Literal("sort_code"),
                                Schema.Literal("spei"),
                                Schema.Literal("swift"),
                                Schema.Literal("zengin"),
                              ]),
                            ),
                          ),
                          type: Schema.Union([
                            Schema.Literal("eu_bank_transfer"),
                            Schema.Literal("gb_bank_transfer"),
                            Schema.Literal("jp_bank_transfer"),
                            Schema.Literal("mx_bank_transfer"),
                            Schema.Literal("us_bank_transfer"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "bank_transfer_param" }),
                    ),
                    funding_type: Schema.optionalKey(
                      Schema.Literal("bank_transfer"),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            eps: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            fpx: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            giropay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            grabpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            ideal: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            interac_present: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            klarna: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    on_demand: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          average_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          maximum_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          minimum_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          purchase_interval: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("day"),
                              Schema.Literal("month"),
                              Schema.Literal("week"),
                              Schema.Literal("year"),
                            ]),
                          ),
                          purchase_interval_count: Schema.optionalKey(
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
                      ).annotate({ title: "on_demand_param" }),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("cs-CZ"),
                        Schema.Literal("da-DK"),
                        Schema.Literal("de-AT"),
                        Schema.Literal("de-CH"),
                        Schema.Literal("de-DE"),
                        Schema.Literal("el-GR"),
                        Schema.Literal("en-AT"),
                        Schema.Literal("en-AU"),
                        Schema.Literal("en-BE"),
                        Schema.Literal("en-CA"),
                        Schema.Literal("en-CH"),
                        Schema.Literal("en-CZ"),
                        Schema.Literal("en-DE"),
                        Schema.Literal("en-DK"),
                        Schema.Literal("en-ES"),
                        Schema.Literal("en-FI"),
                        Schema.Literal("en-FR"),
                        Schema.Literal("en-GB"),
                        Schema.Literal("en-GR"),
                        Schema.Literal("en-IE"),
                        Schema.Literal("en-IT"),
                        Schema.Literal("en-NL"),
                        Schema.Literal("en-NO"),
                        Schema.Literal("en-NZ"),
                        Schema.Literal("en-PL"),
                        Schema.Literal("en-PT"),
                        Schema.Literal("en-RO"),
                        Schema.Literal("en-SE"),
                        Schema.Literal("en-US"),
                        Schema.Literal("es-ES"),
                        Schema.Literal("es-US"),
                        Schema.Literal("fi-FI"),
                        Schema.Literal("fr-BE"),
                        Schema.Literal("fr-CA"),
                        Schema.Literal("fr-CH"),
                        Schema.Literal("fr-FR"),
                        Schema.Literal("it-CH"),
                        Schema.Literal("it-IT"),
                        Schema.Literal("nb-NO"),
                        Schema.Literal("nl-BE"),
                        Schema.Literal("nl-NL"),
                        Schema.Literal("pl-PL"),
                        Schema.Literal("pt-PT"),
                        Schema.Literal("ro-RO"),
                        Schema.Literal("sv-FI"),
                        Schema.Literal("sv-SE"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    subscriptions: Schema.optionalKey(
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
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              next_billing: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
                                    ),
                                    date: Schema.String.check(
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
                                  title: "subscription_next_billing_param",
                                }),
                              ),
                              reference: Schema.String.check(
                                Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "subscription_param" }),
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
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            konbini: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    confirmation_number: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(11)),
                        Schema.Literal(""),
                      ]),
                    ),
                    expires_after_days: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(60).annotate({
                            expected: "a value less than or equal to 60",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    expires_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(22)),
                        Schema.Literal(""),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            kr_card: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            link: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            mb_way: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            multibanco: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            naver_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            oxxo: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    expires_after_days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(7).annotate({
                          expected: "a value less than or equal to 7",
                        }),
                      ),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            p24: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                    tos_shown_and_accepted: Schema.optionalKey(Schema.Boolean),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            payco: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paynow: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paypal: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("cs-CZ"),
                        Schema.Literal("da-DK"),
                        Schema.Literal("de-AT"),
                        Schema.Literal("de-DE"),
                        Schema.Literal("de-LU"),
                        Schema.Literal("el-GR"),
                        Schema.Literal("en-GB"),
                        Schema.Literal("en-US"),
                        Schema.Literal("es-ES"),
                        Schema.Literal("fi-FI"),
                        Schema.Literal("fr-BE"),
                        Schema.Literal("fr-FR"),
                        Schema.Literal("fr-LU"),
                        Schema.Literal("hu-HU"),
                        Schema.Literal("it-IT"),
                        Schema.Literal("nl-BE"),
                        Schema.Literal("nl-NL"),
                        Schema.Literal("pl-PL"),
                        Schema.Literal("pt-PT"),
                        Schema.Literal("sk-SK"),
                        Schema.Literal("sv-SE"),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(127)),
                    ),
                    risk_correlation_id: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(32)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paypay: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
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
                            Schema.Union([
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          amount_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("fixed"),
                              Schema.Literal("maximum"),
                            ]),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                              Schema.Literal(""),
                            ]),
                          ),
                          payment_schedule: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("adhoc"),
                              Schema.Literal("annual"),
                              Schema.Literal("daily"),
                              Schema.Literal("fortnightly"),
                              Schema.Literal("monthly"),
                              Schema.Literal("quarterly"),
                              Schema.Literal("semi_annual"),
                              Schema.Literal("weekly"),
                            ]),
                          ),
                          payments_per_period: Schema.optionalKey(
                            Schema.Union([
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          purpose: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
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
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            pix: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    amount_includes_iof: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("always"),
                        Schema.Literal("never"),
                      ]),
                    ),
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
                    expires_at: Schema.optionalKey(
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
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
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          amount_includes_iof: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("always"),
                              Schema.Literal("never"),
                            ]),
                          ),
                          amount_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("fixed"),
                              Schema.Literal("maximum"),
                            ]),
                          ),
                          currency: Schema.optionalKey(
                            Schema.String.annotate({ format: "currency" }),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                          reference: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(35)),
                          ),
                          start_date: Schema.optionalKey(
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            promptpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            satispay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            scalapay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          reference_prefix: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(12)),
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            sequra: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sofort: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    preferred_language: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("de"),
                        Schema.Literal("en"),
                        Schema.Literal("es"),
                        Schema.Literal("fr"),
                        Schema.Literal("it"),
                        Schema.Literal("nl"),
                        Schema.Literal("pl"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sunbit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            swish: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    reference: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                        Schema.Literal(""),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            twint: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                                expected: "a value greater than or equal to 1",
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                              title: "linked_account_options_filters_param",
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
                          return_url: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "linked_account_options_param" }),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          collection_method: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("paper"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "mandate_options_param" }),
                    ),
                    networks: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          requested: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Literal("ach"),
                                Schema.Literal("us_domestic_wire"),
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
                      ).annotate({ title: "networks_options_param" }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    transaction_purpose: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("goods"),
                        Schema.Literal("other"),
                        Schema.Literal("services"),
                        Schema.Literal("unspecified"),
                      ]),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    app_id: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    client: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("android"),
                        Schema.Literal("ios"),
                        Schema.Literal("web"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            wero: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            zip: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
          title: "payment_method_options_param",
          description:
            "Payment-method-specific configuration for this PaymentIntent.",
        }),
      ),
      receipt_email: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(5000),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Email address that the receipt for the resulting payment will be sent to. If `receipt_email` is specified for a payment in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).",
        }),
      ),
      setup_future_usage: Schema.optionalKey(
        Schema.Union([
          Schema.Literal(""),
          Schema.Literal("off_session"),
          Schema.Literal("on_session"),
        ]).annotate({
          description:
            "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).\n\nIf you've already set `setup_future_usage` and you're performing a request using a publishable key, you can only update the value from `on_session` to `off_session`.",
        }),
      ),
      shipping: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              address: Schema.StructWithRest(
                Schema.Struct({
                  city: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  country: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  line1: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  line2: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  postal_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  state: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "optional_fields_address" }),
              carrier: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              name: Schema.String.check(Schema.isMaxCodePoints(5000)),
              phone: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              tracking_number: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "optional_fields_shipping" }),
          Schema.Literal(""),
        ]).annotate({
          description: "Shipping information for this PaymentIntent.",
        }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Text that appears on the customer's statement as the statement descriptor for a non-card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nSetting this value for a card charge returns an error. For card charges, set the [statement_descriptor_suffix](https://docs.stripe.com/get-started/account/statement-descriptors#dynamic) instead.",
        }).check(Schema.isMaxCodePoints(22)),
      ),
      statement_descriptor_suffix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. A suffix longer than 22 characters returns an error. If a valid suffix makes the complete statement descriptor longer than 22 characters, Stripe truncates the descriptor instead of returning an error. Learn how to [fit the suffix in the complete descriptor](https://docs.stripe.com/get-started/account/statement-descriptors#suffix-length).",
        }).check(Schema.isMaxCodePoints(22)),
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
            description: Schema.optionalKey(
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
            payment_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  description: Schema.optionalKey(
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
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "transfer_data_payment_data_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "transfer_data_update_api_params",
          description:
            "Use this parameter to automatically create a Transfer when the payment succeeds. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }),
      ),
      transfer_group: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A string that identifies the resulting payment as part of a group. You can only provide `transfer_group` if it hasn't been set. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostPaymentIntentsIntentInput =
  typeof PostPaymentIntentsIntentInput.Type;
export const GetPaymentIntentsIntentAmountDetailsLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetPaymentIntentsIntentAmountDetailsLineItemsInput =
  typeof GetPaymentIntentsIntentAmountDetailsLineItemsInput.Type;
export const PostPaymentIntentsIntentApplyCustomerBalanceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Amount that you intend to apply to this PaymentIntent from the customer\u2019s cash balance. If the PaymentIntent was created by an Invoice, the full amount of the PaymentIntent is applied regardless of this parameter.\n\nA positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1 USD or 100 to charge 100 JPY, a zero-decimal currency). The maximum amount is the amount remaining on the PaymentIntent.\n\nWhen you omit the amount, it defaults to the remaining amount requested on the PaymentIntent.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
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
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentApplyCustomerBalanceInput =
  typeof PostPaymentIntentsIntentApplyCustomerBalanceInput.Type;
export const PostPaymentIntentsIntentCancelInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cancellation_reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("abandoned"),
          Schema.Literal("duplicate"),
          Schema.Literal("fraudulent"),
          Schema.Literal("requested_by_customer"),
        ]).annotate({
          description:
            "Reason for canceling this PaymentIntent. Possible values are: `duplicate`, `fraudulent`, `requested_by_customer`, or `abandoned`",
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
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentCancelInput =
  typeof PostPaymentIntentsIntentCancelInput.Type;
export const PostPaymentIntentsIntentCaptureInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            discount_amount: Schema.optionalKey(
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
            enforce_arithmetic_validation: Schema.optionalKey(Schema.Boolean),
            line_items: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      discount_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      payment_method_options: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            card: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  commodity_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(12),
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
                                  "payment_intent_amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            card_present: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  commodity_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(12),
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
                                  "amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            klarna: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  image_url: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(4096),
                                    ),
                                  ),
                                  product_url: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(4096),
                                    ),
                                  ),
                                  reference: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(255),
                                    ),
                                  ),
                                  subscription_reference: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(255),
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
                                  "payment_intent_amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            paypal: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  category: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("digital_goods"),
                                      Schema.Literal("donation"),
                                      Schema.Literal("physical_goods"),
                                    ]),
                                  ),
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(127),
                                    ),
                                  ),
                                  sold_by: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(127),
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
                                  "amount_details_line_item_payment_method_options_param",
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
                          title:
                            "amount_details_line_item_payment_method_options_param",
                        }),
                      ),
                      product_code: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(12)),
                      ),
                      product_name: Schema.String.check(
                        Schema.isMaxCodePoints(1024),
                      ),
                      quantity: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            total_tax_amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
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
                          title: "amount_details_line_item_tax_param",
                        }),
                      ),
                      unit_cost: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                      unit_of_measure: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(12)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "amount_details_line_item_param" }),
                ).check(Schema.isMaxLength(200)),
                Schema.Literal(""),
              ]),
            ),
            shipping: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    amount: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    from_postal_code: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(10)),
                        Schema.Literal(""),
                      ]),
                    ),
                    to_postal_code: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(10)),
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
                ).annotate({ title: "amount_details_shipping_param" }),
                Schema.Literal(""),
              ]),
            ),
            tax: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    total_tax_amount: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "amount_details_tax_param" }),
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
          title: "amount_details_param",
          description:
            "Provides industry-specific information about the amount.",
        }),
      ),
      amount_to_capture: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The amount to capture from the PaymentIntent, which must be less than or equal to the original amount. Defaults to the full `amount_capturable` if it's not provided.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      application_fee_amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      final_capture: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Defaults to `true`. When capturing a PaymentIntent, setting `final_capture` to `false` notifies Stripe to not release the remaining uncaptured funds to make sure that they're captured in future requests. You can only use this setting when [multicapture](https://docs.stripe.com/payments/multicapture) is available for PaymentIntents.",
        }),
      ),
      hooks: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            inputs: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        calculation: Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                          Schema.Literal(""),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "async_workflows_inputs_tax_param" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "async_workflows_inputs_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "async_workflows_param",
          description:
            "Automations to be run during the PaymentIntent lifecycle",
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
      payment_details: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              car_rental_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        carrier_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        days_rented: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                            Schema.isLessThanOrEqualTo(999).annotate({
                              expected: "a value less than or equal to 999",
                            }),
                          ),
                        ),
                        distance: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                              unit: Schema.Union([
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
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
                          ).annotate({ title: "distance" }),
                        ),
                        drivers: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                date_of_birth: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      day: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(31).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 31",
                                          },
                                        ),
                                      ),
                                      month: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(12).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 12",
                                          },
                                        ),
                                      ),
                                      year: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1900,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1900",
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
                                  ).annotate({ title: "date_of_birth" }),
                                ),
                                driver_identification_number:
                                  Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                driver_tax_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "driver" }),
                          ),
                        ),
                        drop_off: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("liability_supplement"),
                                  Schema.Literal("loss_damage_waiver"),
                                  Schema.Literal("other"),
                                  Schema.Literal("partial_damage_waiver"),
                                  Schema.Literal("personal_accident"),
                                  Schema.Literal("personal_effects"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        pickup: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
                                    ),
                                  ),
                                  maximum_free_miles_or_kilometers:
                                    Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(
                                          9999,
                                        ).annotate({
                                          expected:
                                            "a value less than or equal to 9999",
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
                              ).annotate({ title: "discounts" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 0",
                                        },
                                      ),
                                    ),
                                    type: Schema.Union([
                                      Schema.Literal("extra_mileage"),
                                      Schema.Literal("gas"),
                                      Schema.Literal("gps"),
                                      Schema.Literal("late_charge"),
                                      Schema.Literal("one_way_drop_off"),
                                      Schema.Literal("other"),
                                      Schema.Literal("parking"),
                                      Schema.Literal("phone"),
                                      Schema.Literal("regular_mileage"),
                                      Schema.Literal("towing"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            rate_per_unit: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            rate_unit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("days"),
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
                                Schema.Literal("months"),
                                Schema.Literal("weeks"),
                              ]),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                        vehicle: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              make: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              model: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              odometer: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("cargo_van"),
                                  Schema.Literal("compact"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("exotic"),
                                  Schema.Literal("exotic_suv"),
                                  Schema.Literal("fifteen_passenger_van"),
                                  Schema.Literal("four_wheel_drive"),
                                  Schema.Literal("full_size"),
                                  Schema.Literal("intermediate"),
                                  Schema.Literal("large_suv"),
                                  Schema.Literal("large_truck"),
                                  Schema.Literal("luxury"),
                                  Schema.Literal("medium_suv"),
                                  Schema.Literal("midsize"),
                                  Schema.Literal("mini"),
                                  Schema.Literal("minivan"),
                                  Schema.Literal("miscellaneous"),
                                  Schema.Literal("moped"),
                                  Schema.Literal("moving_van"),
                                  Schema.Literal("premium"),
                                  Schema.Literal("regular"),
                                  Schema.Literal("small_medium_truck"),
                                  Schema.Literal("small_suv"),
                                  Schema.Literal("special"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("stretch"),
                                  Schema.Literal("subcompact"),
                                  Schema.Literal("taxi"),
                                  Schema.Literal("twelve_foot_truck"),
                                  Schema.Literal("twelve_passenger_van"),
                                  Schema.Literal("twenty_foot_truck"),
                                  Schema.Literal("twenty_four_foot_truck"),
                                  Schema.Literal("twenty_six_foot_truck"),
                                  Schema.Literal("unique"),
                                ]),
                              ),
                              vehicle_class: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("first_class"),
                                  Schema.Literal("premium_economy"),
                                ]),
                              ),
                              vehicle_identification_number: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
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
                          ).annotate({ title: "vehicle" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "car_rental_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              customer_reference: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Schema.Literal(""),
                ]),
              ),
              lodging_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        accommodation: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              accommodation_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("apartment"),
                                  Schema.Literal("cabana"),
                                  Schema.Literal("house"),
                                  Schema.Literal("penthouse"),
                                  Schema.Literal("room"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("suite"),
                                  Schema.Literal("villa"),
                                ]),
                              ),
                              bed_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              daily_rate_amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              nights: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                  Schema.isLessThanOrEqualTo(999).annotate({
                                    expected:
                                      "a value less than or equal to 999",
                                  }),
                                ),
                              ),
                              number_of_rooms: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              rate_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              smoking_indicator: Schema.optionalKey(
                                Schema.Boolean,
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
                          ).annotate({ title: "accommodation" }),
                        ),
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        checkin_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        checkout_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        fire_safety_act_compliance_indicator:
                          Schema.optionalKey(Schema.Boolean),
                        guests: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "guest" }),
                          ),
                        ),
                        host: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    city: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line1: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line2: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    postal_code: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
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
                                ).annotate({ title: "required_address" }),
                              ),
                              country_of_domicile: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              host_reference: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              host_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("hostel"),
                                  Schema.Literal("hotel"),
                                  Schema.Literal("owner"),
                                  Schema.Literal("rental_agency"),
                                ]),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              number_of_reservations: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              property_phone_number: Schema.optionalKey(
                                Schema.String,
                              ),
                              registered_at: Schema.optionalKey(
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
                          ).annotate({ title: "host" }),
                        ),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("bankruptcy"),
                                  Schema.Literal("cancelation"),
                                  Schema.Literal("emergency"),
                                  Schema.Literal("medical"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        renter_id_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(25)),
                        ),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            cash_advances: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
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
                              ).annotate({ title: "discount" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                      ),
                                    ),
                                    type: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("gift_shop"),
                                        Schema.Literal("laundry"),
                                        Schema.Literal("mini_bar"),
                                        Schema.Literal("other"),
                                        Schema.Literal("phone"),
                                        Schema.Literal("restaurant"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            prepaid_amount: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "lodging_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              order_reference: Schema.optionalKey(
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
          ).annotate({ title: "payment_details_capture_api_params" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Provides industry-specific information about the charge.",
        }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For a non-card charge, text that appears on the customer's statement as the statement descriptor. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nFor a card charge, this value is ignored unless neither this request nor the PaymentIntent specifies a `statement_descriptor_suffix`, in which case this value is used as the suffix.",
        }).check(Schema.isMaxCodePoints(22)),
      ),
      statement_descriptor_suffix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement.",
        }).check(Schema.isMaxCodePoints(22)),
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
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "transfer_data_capture_api_params",
          description:
            "The parameters that you can use to automatically create a transfer after the payment\nis captured. Learn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentCaptureInput =
  typeof PostPaymentIntentsIntentCaptureInput.Type;
export const PostPaymentIntentsIntentConfirmInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      allowed_payment_method_types: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("acss_debit"),
            Schema.Literal("affirm"),
            Schema.Literal("afterpay_clearpay"),
            Schema.Literal("alipay"),
            Schema.Literal("alma"),
            Schema.Literal("amazon_pay"),
            Schema.Literal("au_becs_debit"),
            Schema.Literal("bacs_debit"),
            Schema.Literal("bancontact"),
            Schema.Literal("billie"),
            Schema.Literal("bizum"),
            Schema.Literal("blik"),
            Schema.Literal("boku_promptpay"),
            Schema.Literal("boleto"),
            Schema.Literal("capchase_pay"),
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("cashapp"),
            Schema.Literal("check_scan"),
            Schema.Literal("click_to_pay"),
            Schema.Literal("crypto"),
            Schema.Literal("customer_balance"),
            Schema.Literal("demo_pay"),
            Schema.Literal("duitnow"),
            Schema.Literal("dummy_auth_push"),
            Schema.Literal("dummy_passthrough_card"),
            Schema.Literal("edenred"),
            Schema.Literal("eps"),
            Schema.Literal("fpx"),
            Schema.Literal("gcash"),
            Schema.Literal("getbalance"),
            Schema.Literal("gift_card"),
            Schema.Literal("giropay"),
            Schema.Literal("gopay"),
            Schema.Literal("grabpay"),
            Schema.Literal("id_bank_transfer"),
            Schema.Literal("ideal"),
            Schema.Literal("interac_present"),
            Schema.Literal("kakao_pay"),
            Schema.Literal("klarna"),
            Schema.Literal("knet"),
            Schema.Literal("konbini"),
            Schema.Literal("kr_card"),
            Schema.Literal("kr_market"),
            Schema.Literal("kriya"),
            Schema.Literal("link"),
            Schema.Literal("mb_way"),
            Schema.Literal("mobilepay"),
            Schema.Literal("momo"),
            Schema.Literal("mondu"),
            Schema.Literal("multibanco"),
            Schema.Literal("naver_pay"),
            Schema.Literal("netbanking"),
            Schema.Literal("ng_bank"),
            Schema.Literal("ng_bank_transfer"),
            Schema.Literal("ng_card"),
            Schema.Literal("ng_market"),
            Schema.Literal("ng_ussd"),
            Schema.Literal("ng_wallet"),
            Schema.Literal("nz_bank_account"),
            Schema.Literal("octopus"),
            Schema.Literal("oxxo"),
            Schema.Literal("p24"),
            Schema.Literal("paper_check"),
            Schema.Literal("pay_by_bank"),
            Schema.Literal("payco"),
            Schema.Literal("paynow"),
            Schema.Literal("paypal"),
            Schema.Literal("paypay"),
            Schema.Literal("payto"),
            Schema.Literal("pix"),
            Schema.Literal("promptpay"),
            Schema.Literal("qris"),
            Schema.Literal("rechnung"),
            Schema.Literal("revolut_pay"),
            Schema.Literal("samsung_pay"),
            Schema.Literal("satispay"),
            Schema.Literal("scalapay"),
            Schema.Literal("sepa_debit"),
            Schema.Literal("sequra"),
            Schema.Literal("shop_pay"),
            Schema.Literal("shopeepay"),
            Schema.Literal("sofort"),
            Schema.Literal("south_korea_market"),
            Schema.Literal("stripe_balance"),
            Schema.Literal("sunbit"),
            Schema.Literal("swish"),
            Schema.Literal("tamara"),
            Schema.Literal("test_pay"),
            Schema.Literal("touch_n_go"),
            Schema.Literal("truemoney"),
            Schema.Literal("twint"),
            Schema.Literal("upi"),
            Schema.Literal("us_bank_account"),
            Schema.Literal("us_cash_voucher"),
            Schema.Literal("vipps"),
            Schema.Literal("wechat_pay"),
            Schema.Literal("wero"),
            Schema.Literal("zip"),
          ]),
        ).annotate({
          description:
            "The list of payment method types allowed for use with this payment. Stripe automatically returns compatible payment methods from this list in the `payment_method_types` field of the response, based on the other PaymentIntent parameters, such as `currency`, `amount`, and `customer`.",
        }),
      ),
      amount_details: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              discount_amount: Schema.optionalKey(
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
              enforce_arithmetic_validation: Schema.optionalKey(Schema.Boolean),
              line_items: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        discount_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        payment_method_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              card: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    commodity_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(12),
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
                                    "payment_intent_amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              card_present: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    commodity_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(12),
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
                                    "amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              klarna: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    image_url: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4096),
                                      ),
                                    ),
                                    product_url: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4096),
                                      ),
                                    ),
                                    reference: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(255),
                                      ),
                                    ),
                                    subscription_reference: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(255),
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
                                    "payment_intent_amount_details_line_item_payment_method_options_param",
                                }),
                              ),
                              paypal: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    category: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("digital_goods"),
                                        Schema.Literal("donation"),
                                        Schema.Literal("physical_goods"),
                                      ]),
                                    ),
                                    description: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(127),
                                      ),
                                    ),
                                    sold_by: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(127),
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
                                    "amount_details_line_item_payment_method_options_param",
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
                            title:
                              "amount_details_line_item_payment_method_options_param",
                          }),
                        ),
                        product_code: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                        product_name: Schema.String.check(
                          Schema.isMaxCodePoints(1024),
                        ),
                        quantity: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        tax: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              total_tax_amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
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
                            title: "amount_details_line_item_tax_param",
                          }),
                        ),
                        unit_cost: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        unit_of_measure: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(12)),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "amount_details_line_item_param" }),
                  ).check(Schema.isMaxLength(200)),
                  Schema.Literal(""),
                ]),
              ),
              shipping: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0).annotate({
                              expected: "a value greater than or equal to 0",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      from_postal_code: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(10)),
                          Schema.Literal(""),
                        ]),
                      ),
                      to_postal_code: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(10)),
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
                  ).annotate({ title: "amount_details_shipping_param" }),
                  Schema.Literal(""),
                ]),
              ),
              tax: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      total_tax_amount: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "amount_details_tax_param" }),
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
          ).annotate({ title: "amount_details_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Provides industry-specific information about the amount.",
        }),
      ),
      amount_to_confirm: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Amount to confirm on the PaymentIntent. Defaults to `amount` if not provided.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      capture_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("automatic"),
          Schema.Literal("automatic_async"),
          Schema.Literal("manual"),
        ]).annotate({
          description:
            "Controls when the funds will be captured from the customer's account.",
        }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: "The client secret of the PaymentIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      confirmation_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the ConfirmationToken used to confirm this PaymentIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      error_on_requires_action: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Set to `true` to fail the payment attempt if the PaymentIntent transitions into `requires_action`. This parameter is intended for simpler integrations that do not handle customer actions, like [saving cards without authentication](https://docs.stripe.com/payments/save-card-without-authentication).",
        }),
      ),
      excluded_payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Union([
              Schema.Literal("acss_debit"),
              Schema.Literal("affirm"),
              Schema.Literal("afterpay_clearpay"),
              Schema.Literal("alipay"),
              Schema.Literal("alma"),
              Schema.Literal("amazon_pay"),
              Schema.Literal("au_becs_debit"),
              Schema.Literal("bacs_debit"),
              Schema.Literal("bancontact"),
              Schema.Literal("billie"),
              Schema.Literal("bizum"),
              Schema.Literal("blik"),
              Schema.Literal("boleto"),
              Schema.Literal("card"),
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
              Schema.Literal("customer_balance"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("giropay"),
              Schema.Literal("grabpay"),
              Schema.Literal("ideal"),
              Schema.Literal("kakao_pay"),
              Schema.Literal("klarna"),
              Schema.Literal("konbini"),
              Schema.Literal("kr_card"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("multibanco"),
              Schema.Literal("naver_pay"),
              Schema.Literal("nz_bank_account"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("payco"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("revolut_pay"),
              Schema.Literal("samsung_pay"),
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
            "The list of payment method types to exclude from use with this payment.",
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
      hooks: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            inputs: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        calculation: Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                          Schema.Literal(""),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "async_workflows_inputs_tax_param" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "async_workflows_inputs_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "async_workflows_param",
          description:
            "Automations to be run during the PaymentIntent lifecycle",
        }),
      ),
      mandate: Schema.optionalKey(
        Schema.String.annotate({
          description: "ID of the mandate that's used for this payment.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      mandate_data: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              customer_acceptance: Schema.StructWithRest(
                Schema.Struct({
                  accepted_at: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                  ),
                  offline: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({ title: "offline_param" }),
                  ),
                  online: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ip_address: Schema.String.check(
                          Schema.isMinCodePoints(2),
                        ),
                        user_agent: Schema.String.check(
                          Schema.isMaxCodePoints(5000),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "online_param" }),
                  ),
                  type: Schema.Union([
                    Schema.Literal("offline"),
                    Schema.Literal("online"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "customer_acceptance_param" }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "secret_key_param" }),
          Schema.Literal(""),
          Schema.StructWithRest(
            Schema.Struct({
              customer_acceptance: Schema.StructWithRest(
                Schema.Struct({
                  online: Schema.StructWithRest(
                    Schema.Struct({
                      ip_address: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "online_param" }),
                  type: Schema.Literal("online"),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "customer_acceptance_param" }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "client_key_param",
            description:
              "This hash contains details about the Mandate to create",
          }),
        ]),
      ),
      off_session: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean,
          Schema.Union([
            Schema.Literal("one_off"),
            Schema.Literal("recurring"),
          ]),
        ]).annotate({
          description:
            "Set to `true` to indicate that the customer isn't in your checkout flow during this payment attempt and can't authenticate. Use this parameter in scenarios where you collect payment method details and [charge them later](https://docs.stripe.com/payments/save-during-payment).",
        }),
      ),
      payment_details: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              car_rental_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        carrier_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        days_rented: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                            Schema.isLessThanOrEqualTo(999).annotate({
                              expected: "a value less than or equal to 999",
                            }),
                          ),
                        ),
                        distance: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                              unit: Schema.Union([
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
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
                          ).annotate({ title: "distance" }),
                        ),
                        drivers: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                date_of_birth: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      day: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(31).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 31",
                                          },
                                        ),
                                      ),
                                      month: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1",
                                        }),
                                        Schema.isLessThanOrEqualTo(12).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 12",
                                          },
                                        ),
                                      ),
                                      year: Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          1900,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 1900",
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
                                  ).annotate({ title: "date_of_birth" }),
                                ),
                                driver_identification_number:
                                  Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                driver_tax_number: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "driver" }),
                          ),
                        ),
                        drop_off: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("liability_supplement"),
                                  Schema.Literal("loss_damage_waiver"),
                                  Schema.Literal("other"),
                                  Schema.Literal("partial_damage_waiver"),
                                  Schema.Literal("personal_accident"),
                                  Schema.Literal("personal_effects"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        pickup: Schema.StructWithRest(
                          Schema.Struct({
                            address: Schema.StructWithRest(
                              Schema.Struct({
                                city: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                country: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line1: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                                line2: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                postal_code: Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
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
                            ).annotate({ title: "required_address" }),
                            location_name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(38)),
                            ),
                            time: Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        ).annotate({ title: "location" }),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
                                    ),
                                  ),
                                  maximum_free_miles_or_kilometers:
                                    Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(
                                          9999,
                                        ).annotate({
                                          expected:
                                            "a value less than or equal to 9999",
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
                              ).annotate({ title: "discounts" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 0",
                                        },
                                      ),
                                    ),
                                    type: Schema.Union([
                                      Schema.Literal("extra_mileage"),
                                      Schema.Literal("gas"),
                                      Schema.Literal("gps"),
                                      Schema.Literal("late_charge"),
                                      Schema.Literal("one_way_drop_off"),
                                      Schema.Literal("other"),
                                      Schema.Literal("parking"),
                                      Schema.Literal("phone"),
                                      Schema.Literal("regular_mileage"),
                                      Schema.Literal("towing"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            rate_per_unit: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            rate_unit: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("days"),
                                Schema.Literal("kilometers"),
                                Schema.Literal("miles"),
                                Schema.Literal("months"),
                                Schema.Literal("weeks"),
                              ]),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                        vehicle: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              make: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              model: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(40)),
                              ),
                              odometer: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("cargo_van"),
                                  Schema.Literal("compact"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("exotic"),
                                  Schema.Literal("exotic_suv"),
                                  Schema.Literal("fifteen_passenger_van"),
                                  Schema.Literal("four_wheel_drive"),
                                  Schema.Literal("full_size"),
                                  Schema.Literal("intermediate"),
                                  Schema.Literal("large_suv"),
                                  Schema.Literal("large_truck"),
                                  Schema.Literal("luxury"),
                                  Schema.Literal("medium_suv"),
                                  Schema.Literal("midsize"),
                                  Schema.Literal("mini"),
                                  Schema.Literal("minivan"),
                                  Schema.Literal("miscellaneous"),
                                  Schema.Literal("moped"),
                                  Schema.Literal("moving_van"),
                                  Schema.Literal("premium"),
                                  Schema.Literal("regular"),
                                  Schema.Literal("small_medium_truck"),
                                  Schema.Literal("small_suv"),
                                  Schema.Literal("special"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("stretch"),
                                  Schema.Literal("subcompact"),
                                  Schema.Literal("taxi"),
                                  Schema.Literal("twelve_foot_truck"),
                                  Schema.Literal("twelve_passenger_van"),
                                  Schema.Literal("twenty_foot_truck"),
                                  Schema.Literal("twenty_four_foot_truck"),
                                  Schema.Literal("twenty_six_foot_truck"),
                                  Schema.Literal("unique"),
                                ]),
                              ),
                              vehicle_class: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("business"),
                                  Schema.Literal("economy"),
                                  Schema.Literal("first_class"),
                                  Schema.Literal("premium_economy"),
                                ]),
                              ),
                              vehicle_identification_number: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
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
                          ).annotate({ title: "vehicle" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "car_rental_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              customer_reference: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Schema.Literal(""),
                ]),
              ),
              lodging_data: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        accommodation: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              accommodation_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("apartment"),
                                  Schema.Literal("cabana"),
                                  Schema.Literal("house"),
                                  Schema.Literal("penthouse"),
                                  Schema.Literal("room"),
                                  Schema.Literal("standard"),
                                  Schema.Literal("suite"),
                                  Schema.Literal("villa"),
                                ]),
                              ),
                              bed_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              daily_rate_amount: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              nights: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                  Schema.isLessThanOrEqualTo(999).annotate({
                                    expected:
                                      "a value less than or equal to 999",
                                  }),
                                ),
                              ),
                              number_of_rooms: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                              ),
                              rate_type: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              smoking_indicator: Schema.optionalKey(
                                Schema.Boolean,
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
                          ).annotate({ title: "accommodation" }),
                        ),
                        affiliate: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.check(Schema.isMaxCodePoints(20)),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "affiliate" }),
                        ),
                        booking_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(255)),
                        ),
                        checkin_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        checkout_at: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        customer_service_phone_number: Schema.optionalKey(
                          Schema.String,
                        ),
                        fire_safety_act_compliance_indicator:
                          Schema.optionalKey(Schema.Boolean),
                        guests: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isMaxCodePoints(198),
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
                            ).annotate({ title: "guest" }),
                          ),
                        ),
                        host: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    city: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    country: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line1: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    line2: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                    ),
                                    postal_code: Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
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
                                ).annotate({ title: "required_address" }),
                              ),
                              country_of_domicile: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              host_reference: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              host_type: Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("hostel"),
                                  Schema.Literal("hotel"),
                                  Schema.Literal("owner"),
                                  Schema.Literal("rental_agency"),
                                ]),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              number_of_reservations: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                              ),
                              property_phone_number: Schema.optionalKey(
                                Schema.String,
                              ),
                              registered_at: Schema.optionalKey(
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
                          ).annotate({ title: "host" }),
                        ),
                        insurances: Schema.optionalKey(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                currency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    format: "currency",
                                  }),
                                ),
                                insurance_company_name: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(255),
                                  ),
                                ),
                                insurance_type: Schema.Union([
                                  Schema.Literal("bankruptcy"),
                                  Schema.Literal("cancelation"),
                                  Schema.Literal("emergency"),
                                  Schema.Literal("medical"),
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
                            ).annotate({ title: "insurance" }),
                          ),
                        ),
                        no_show_indicator: Schema.optionalKey(Schema.Boolean),
                        renter_id_number: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(25)),
                        ),
                        renter_name: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(198)),
                        ),
                        total: Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            cash_advances: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            currency: Schema.optionalKey(
                              Schema.String.annotate({ format: "currency" }),
                            ),
                            discounts: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  corporate_client_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(20),
                                    ),
                                  ),
                                  coupon: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(25),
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
                              ).annotate({ title: "discount" }),
                            ),
                            extra_charges: Schema.optionalKey(
                              Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                      ),
                                    ),
                                    type: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("gift_shop"),
                                        Schema.Literal("laundry"),
                                        Schema.Literal("mini_bar"),
                                        Schema.Literal("other"),
                                        Schema.Literal("phone"),
                                        Schema.Literal("restaurant"),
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
                                ).annotate({ title: "extra_charge" }),
                              ),
                            ),
                            prepaid_amount: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(0).annotate({
                                  expected:
                                    "a value greater than or equal to 0",
                                }),
                              ),
                            ),
                            tax: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  tax_exempt_indicator: Schema.optionalKey(
                                    Schema.Boolean,
                                  ),
                                  tax_items: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          amount: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          rate: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(
                                                0,
                                              ).annotate({
                                                expected:
                                                  "a value greater than or equal to 0",
                                              }),
                                            ),
                                          ),
                                          type: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(40),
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
                                      ).annotate({ title: "tax_item" }),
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
                              ).annotate({ title: "tax" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "total" }),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "lodging_data" }),
                  ),
                  Schema.Literal(""),
                ]),
              ),
              order_reference: Schema.optionalKey(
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
          ).annotate({ title: "payment_details" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Provides industry-specific information about the charge.",
        }),
      ),
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a PaymentMethod to attach to this PaymentIntent.\nIf the payment method is attached to a Customer, it must match the [customer](https://docs.stripe.com/api#create_payment_intent-customer) that is set on this PaymentIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  institution_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  transit_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            affirm: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            alipay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  sort_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bancontact: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billie: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          city: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          country: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line1: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          line2: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          postal_code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "billing_details_address" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  email: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(800),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  name: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  tax_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_details_inner_params" }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            blik: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            boleto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            cashapp: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            crypto: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            customer_balance: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            eps: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("arzte_und_apotheker_bank"),
                      Schema.Literal("austrian_anadi_bank_ag"),
                      Schema.Literal("bank_austria"),
                      Schema.Literal("bankhaus_carl_spangler"),
                      Schema.Literal("bankhaus_schelhammer_und_schattera_ag"),
                      Schema.Literal("bawag_psk_ag"),
                      Schema.Literal("bks_bank_ag"),
                      Schema.Literal("brull_kallmus_bank_ag"),
                      Schema.Literal("btv_vier_lander_bank"),
                      Schema.Literal("capital_bank_grawe_gruppe_ag"),
                      Schema.Literal("deutsche_bank_ag"),
                      Schema.Literal("dolomitenbank"),
                      Schema.Literal("easybank_ag"),
                      Schema.Literal("erste_bank_und_sparkassen"),
                      Schema.Literal("hypo_alpeadriabank_international_ag"),
                      Schema.Literal("hypo_bank_burgenland_aktiengesellschaft"),
                      Schema.Literal("hypo_noe_lb_fur_niederosterreich_u_wien"),
                      Schema.Literal("hypo_oberosterreich_salzburg_steiermark"),
                      Schema.Literal("hypo_tirol_bank_ag"),
                      Schema.Literal("hypo_vorarlberg_bank_ag"),
                      Schema.Literal("marchfelder_bank"),
                      Schema.Literal("oberbank_ag"),
                      Schema.Literal("raiffeisen_bankengruppe_osterreich"),
                      Schema.Literal("schoellerbank_ag"),
                      Schema.Literal("sparda_bank_wien"),
                      Schema.Literal("volksbank_gruppe"),
                      Schema.Literal("volkskreditbank_ag"),
                      Schema.Literal("vr_bank_braunau"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            fpx: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.Union([
                    Schema.Literal("affin_bank"),
                    Schema.Literal("agrobank"),
                    Schema.Literal("alliance_bank"),
                    Schema.Literal("ambank"),
                    Schema.Literal("bank_islam"),
                    Schema.Literal("bank_muamalat"),
                    Schema.Literal("bank_of_china"),
                    Schema.Literal("bank_rakyat"),
                    Schema.Literal("bnp_paribas"),
                    Schema.Literal("bsn"),
                    Schema.Literal("cimb"),
                    Schema.Literal("citibank"),
                    Schema.Literal("deutsche_bank"),
                    Schema.Literal("hong_leong_bank"),
                    Schema.Literal("hsbc"),
                    Schema.Literal("kfh"),
                    Schema.Literal("maybank2e"),
                    Schema.Literal("maybank2u"),
                    Schema.Literal("mbsb_bank"),
                    Schema.Literal("ocbc"),
                    Schema.Literal("pb_enterprise"),
                    Schema.Literal("public_bank"),
                    Schema.Literal("rhb"),
                    Schema.Literal("standard_chartered"),
                    Schema.Literal("uob"),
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
            giropay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            grabpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            ideal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("abn_amro"),
                      Schema.Literal("adyen"),
                      Schema.Literal("asn_bank"),
                      Schema.Literal("bunq"),
                      Schema.Literal("buut"),
                      Schema.Literal("finom"),
                      Schema.Literal("handelsbanken"),
                      Schema.Literal("ing"),
                      Schema.Literal("knab"),
                      Schema.Literal("mollie"),
                      Schema.Literal("moneyou"),
                      Schema.Literal("n26"),
                      Schema.Literal("nn"),
                      Schema.Literal("rabobank"),
                      Schema.Literal("regiobank"),
                      Schema.Literal("revolut"),
                      Schema.Literal("sns_bank"),
                      Schema.Literal("triodos_bank"),
                      Schema.Literal("van_lanschot"),
                      Schema.Literal("yoursafe"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            interac_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  dob: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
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
                    ).annotate({ title: "date_of_birth" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            konbini: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kr_card: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            mb_way: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            multibanco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            naver_pay: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  funding: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("card"),
                      Schema.Literal("points"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_name: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  branch_code: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(128)),
                  ),
                  suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            oxxo: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            p24: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("alior_bank"),
                      Schema.Literal("bank_millennium"),
                      Schema.Literal("bank_nowy_bfg_sa"),
                      Schema.Literal("bank_pekao_sa"),
                      Schema.Literal("banki_spbdzielcze"),
                      Schema.Literal("blik"),
                      Schema.Literal("bnp_paribas"),
                      Schema.Literal("boz"),
                      Schema.Literal("citi_handlowy"),
                      Schema.Literal("credit_agricole"),
                      Schema.Literal("envelobank"),
                      Schema.Literal("etransfer_pocztowy24"),
                      Schema.Literal("getin_bank"),
                      Schema.Literal("ideabank"),
                      Schema.Literal("ing"),
                      Schema.Literal("inteligo"),
                      Schema.Literal("mbank_mtransfer"),
                      Schema.Literal("nest_przelew"),
                      Schema.Literal("noble_pay"),
                      Schema.Literal("pbac_z_ipko"),
                      Schema.Literal("plus_bank"),
                      Schema.Literal("santander_przelew24"),
                      Schema.Literal("tmobile_usbugi_bankowe"),
                      Schema.Literal("toyota_bank"),
                      Schema.Literal("velobank"),
                      Schema.Literal("volkswagen_bank"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paynow: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypal: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  bsb_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  pay_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pix: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            promptpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            radar_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  session: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "radar_options_with_hidden_options" }),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            satispay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            scalapay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            sequra: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sofort: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  country: Schema.Union([
                    Schema.Literal("AT"),
                    Schema.Literal("BE"),
                    Schema.Literal("DE"),
                    Schema.Literal("ES"),
                    Schema.Literal("IT"),
                    Schema.Literal("NL"),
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
            sunbit: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            swish: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            twint: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            type: Schema.Union([
              Schema.Literal("acss_debit"),
              Schema.Literal("affirm"),
              Schema.Literal("afterpay_clearpay"),
              Schema.Literal("alipay"),
              Schema.Literal("alma"),
              Schema.Literal("amazon_pay"),
              Schema.Literal("au_becs_debit"),
              Schema.Literal("bacs_debit"),
              Schema.Literal("bancontact"),
              Schema.Literal("billie"),
              Schema.Literal("bizum"),
              Schema.Literal("blik"),
              Schema.Literal("boleto"),
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
              Schema.Literal("customer_balance"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("giropay"),
              Schema.Literal("grabpay"),
              Schema.Literal("ideal"),
              Schema.Literal("kakao_pay"),
              Schema.Literal("klarna"),
              Schema.Literal("konbini"),
              Schema.Literal("kr_card"),
              Schema.Literal("link"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("multibanco"),
              Schema.Literal("naver_pay"),
              Schema.Literal("nz_bank_account"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("payco"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("revolut_pay"),
              Schema.Literal("samsung_pay"),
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
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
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
                    ).annotate({ title: "mandate_options" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            us_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("company"),
                      Schema.Literal("individual"),
                    ]),
                  ),
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("checking"),
                      Schema.Literal("savings"),
                    ]),
                  ),
                  financial_connections_account: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  routing_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            wero: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            zip: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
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
          title: "payment_method_data_params",
          description:
            "If provided, this hash will be used to create a PaymentMethod. The new PaymentMethod will appear\nin the [payment_method](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-payment_method)\nproperty on the PaymentIntent.",
        }),
      ),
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
                          custom_mandate_url: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(
                                Schema.isMinLength(1),
                                Schema.isMaxCodePoints(2048),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          interval_description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(500)),
                          ),
                          payment_schedule: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("combined"),
                              Schema.Literal("interval"),
                              Schema.Literal("sporadic"),
                            ]),
                          ),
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
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            affirm: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(30)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(128)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            alipay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          reference_prefix: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(12)),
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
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
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            billie: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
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
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                            registration_number: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "company_details_param" }),
                        Schema.Literal(""),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            bizum: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            blik: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          expires_at: Schema.optionalKey(
                            Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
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
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            boleto: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    expires_after_days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                        Schema.isLessThanOrEqualTo(60).annotate({
                          expected: "a value less than or equal to 60",
                        }),
                      ),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            card: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    cvc_token: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    installments: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.optionalKey(Schema.Boolean),
                          plan: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  count: Schema.optionalKey(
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
                                  interval: Schema.optionalKey(
                                    Schema.Literal("month"),
                                  ),
                                  type: Schema.Union([
                                    Schema.Literal("bonus"),
                                    Schema.Literal("fixed_count"),
                                    Schema.Literal("revolving"),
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
                              ).annotate({ title: "installment_plan" }),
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
                      ).annotate({ title: "installments_param" }),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          amount: Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          amount_type: Schema.Union([
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                          description: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(200)),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.Number.annotate({
                              format: "unix-time",
                            }).check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          interval: Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("sporadic"),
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
                          reference: Schema.String.check(
                            Schema.isMaxCodePoints(80),
                          ),
                          start_date: Schema.Number.annotate({
                            format: "unix-time",
                          }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          supported_types: Schema.optionalKey(
                            Schema.Array(Schema.Literal("india")),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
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
                    request_extended_authorization: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_incremental_authorization: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_multicapture: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_overcapture: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("if_available"),
                        Schema.Literal("never"),
                      ]),
                    ),
                    request_three_d_secure: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("any"),
                        Schema.Literal("automatic"),
                        Schema.Literal("challenge"),
                      ]),
                    ),
                    require_cvc_recollection: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                    setup_credential_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("installment"),
                        Schema.Literal("recurring"),
                        Schema.Literal("unscheduled"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    statement_descriptor_suffix_kana: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(22)),
                        Schema.Literal(""),
                      ]),
                    ),
                    statement_descriptor_suffix_kanji: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(17)),
                        Schema.Literal(""),
                      ]),
                    ),
                    stored_credential_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("installment"),
                        Schema.Literal("recurring"),
                        Schema.Literal("unscheduled"),
                      ]),
                    ),
                    three_d_secure: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          ares_trans_status: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("A"),
                              Schema.Literal("C"),
                              Schema.Literal("I"),
                              Schema.Literal("N"),
                              Schema.Literal("R"),
                              Schema.Literal("U"),
                              Schema.Literal("Y"),
                            ]),
                          ),
                          cryptogram: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          electronic_commerce_indicator: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("01"),
                              Schema.Literal("02"),
                              Schema.Literal("05"),
                              Schema.Literal("06"),
                              Schema.Literal("07"),
                            ]),
                          ),
                          exemption_indicator: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("low_risk"),
                              Schema.Literal("none"),
                            ]),
                          ),
                          network_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                cartes_bancaires: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      cb_avalgo: Schema.Union([
                                        Schema.Literal("0"),
                                        Schema.Literal("1"),
                                        Schema.Literal("2"),
                                        Schema.Literal("3"),
                                        Schema.Literal("4"),
                                        Schema.Literal("A"),
                                      ]),
                                      cb_exemption: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isMaxCodePoints(4),
                                        ),
                                      ),
                                      cb_score: Schema.optionalKey(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(
                                            0,
                                          ).annotate({
                                            expected:
                                              "a value greater than or equal to 0",
                                          }),
                                          Schema.isLessThanOrEqualTo(
                                            99,
                                          ).annotate({
                                            expected:
                                              "a value less than or equal to 99",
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
                                      "cartes_bancaires_network_options_param",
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
                            ).annotate({ title: "network_options_param" }),
                          ),
                          requestor_challenge_indicator: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(2)),
                          ),
                          transaction_id: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          version: Schema.Union([
                            Schema.Literal("1.0.2"),
                            Schema.Literal("2.1.0"),
                            Schema.Literal("2.2.0"),
                            Schema.Literal("2.3.0"),
                            Schema.Literal("2.3.1"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "payment_method_options_param" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_intent_param" }),
                Schema.Literal(""),
              ]),
            ),
            card_present: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("manual"),
                        Schema.Literal("manual_preferred"),
                      ]),
                    ),
                    request_extended_authorization: Schema.optionalKey(
                      Schema.Boolean,
                    ),
                    request_incremental_authorization_support:
                      Schema.optionalKey(Schema.Boolean),
                    routing: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          requested_priority: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("domestic"),
                              Schema.Literal("international"),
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
                        title: "routing_payment_method_options_param",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            cashapp: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            crypto: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                            ).annotate({ title: "eu_bank_transfer_params" }),
                          ),
                          requested_address_types: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Literal("aba"),
                                Schema.Literal("iban"),
                                Schema.Literal("sepa"),
                                Schema.Literal("sort_code"),
                                Schema.Literal("spei"),
                                Schema.Literal("swift"),
                                Schema.Literal("zengin"),
                              ]),
                            ),
                          ),
                          type: Schema.Union([
                            Schema.Literal("eu_bank_transfer"),
                            Schema.Literal("gb_bank_transfer"),
                            Schema.Literal("jp_bank_transfer"),
                            Schema.Literal("mx_bank_transfer"),
                            Schema.Literal("us_bank_transfer"),
                          ]),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "bank_transfer_param" }),
                    ),
                    funding_type: Schema.optionalKey(
                      Schema.Literal("bank_transfer"),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            eps: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            fpx: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            giropay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            grabpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            ideal: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            interac_present: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            klarna: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    on_demand: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          average_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          maximum_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          minimum_amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          purchase_interval: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("day"),
                              Schema.Literal("month"),
                              Schema.Literal("week"),
                              Schema.Literal("year"),
                            ]),
                          ),
                          purchase_interval_count: Schema.optionalKey(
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
                      ).annotate({ title: "on_demand_param" }),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("cs-CZ"),
                        Schema.Literal("da-DK"),
                        Schema.Literal("de-AT"),
                        Schema.Literal("de-CH"),
                        Schema.Literal("de-DE"),
                        Schema.Literal("el-GR"),
                        Schema.Literal("en-AT"),
                        Schema.Literal("en-AU"),
                        Schema.Literal("en-BE"),
                        Schema.Literal("en-CA"),
                        Schema.Literal("en-CH"),
                        Schema.Literal("en-CZ"),
                        Schema.Literal("en-DE"),
                        Schema.Literal("en-DK"),
                        Schema.Literal("en-ES"),
                        Schema.Literal("en-FI"),
                        Schema.Literal("en-FR"),
                        Schema.Literal("en-GB"),
                        Schema.Literal("en-GR"),
                        Schema.Literal("en-IE"),
                        Schema.Literal("en-IT"),
                        Schema.Literal("en-NL"),
                        Schema.Literal("en-NO"),
                        Schema.Literal("en-NZ"),
                        Schema.Literal("en-PL"),
                        Schema.Literal("en-PT"),
                        Schema.Literal("en-RO"),
                        Schema.Literal("en-SE"),
                        Schema.Literal("en-US"),
                        Schema.Literal("es-ES"),
                        Schema.Literal("es-US"),
                        Schema.Literal("fi-FI"),
                        Schema.Literal("fr-BE"),
                        Schema.Literal("fr-CA"),
                        Schema.Literal("fr-CH"),
                        Schema.Literal("fr-FR"),
                        Schema.Literal("it-CH"),
                        Schema.Literal("it-IT"),
                        Schema.Literal("nb-NO"),
                        Schema.Literal("nl-BE"),
                        Schema.Literal("nl-NL"),
                        Schema.Literal("pl-PL"),
                        Schema.Literal("pt-PT"),
                        Schema.Literal("ro-RO"),
                        Schema.Literal("sv-FI"),
                        Schema.Literal("sv-SE"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    subscriptions: Schema.optionalKey(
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
                              name: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isMaxCodePoints(255),
                                ),
                              ),
                              next_billing: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    amount: Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(1).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 1",
                                        },
                                      ),
                                    ),
                                    date: Schema.String.check(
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
                                  title: "subscription_next_billing_param",
                                }),
                              ),
                              reference: Schema.String.check(
                                Schema.isMaxCodePoints(255),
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
                          ).annotate({ title: "subscription_param" }),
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
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            konbini: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    confirmation_number: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(11)),
                        Schema.Literal(""),
                      ]),
                    ),
                    expires_after_days: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(60).annotate({
                            expected: "a value less than or equal to 60",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    expires_at: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    product_description: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(22)),
                        Schema.Literal(""),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            kr_card: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            link: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            mb_way: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            multibanco: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            naver_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            oxxo: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    expires_after_days: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(7).annotate({
                          expected: "a value less than or equal to 7",
                        }),
                      ),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            p24: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                    tos_shown_and_accepted: Schema.optionalKey(Schema.Boolean),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            payco: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paynow: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paypal: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    preferred_locale: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("cs-CZ"),
                        Schema.Literal("da-DK"),
                        Schema.Literal("de-AT"),
                        Schema.Literal("de-DE"),
                        Schema.Literal("de-LU"),
                        Schema.Literal("el-GR"),
                        Schema.Literal("en-GB"),
                        Schema.Literal("en-US"),
                        Schema.Literal("es-ES"),
                        Schema.Literal("fi-FI"),
                        Schema.Literal("fr-BE"),
                        Schema.Literal("fr-FR"),
                        Schema.Literal("fr-LU"),
                        Schema.Literal("hu-HU"),
                        Schema.Literal("it-IT"),
                        Schema.Literal("nl-BE"),
                        Schema.Literal("nl-NL"),
                        Schema.Literal("pl-PL"),
                        Schema.Literal("pt-PT"),
                        Schema.Literal("sk-SK"),
                        Schema.Literal("sv-SE"),
                      ]),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(127)),
                    ),
                    risk_correlation_id: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(32)),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            paypay: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "payment_method_options_param" }),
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
                            Schema.Union([
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          amount_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("fixed"),
                              Schema.Literal("maximum"),
                            ]),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(5000)),
                              Schema.Literal(""),
                            ]),
                          ),
                          payment_schedule: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("adhoc"),
                              Schema.Literal("annual"),
                              Schema.Literal("daily"),
                              Schema.Literal("fortnightly"),
                              Schema.Literal("monthly"),
                              Schema.Literal("quarterly"),
                              Schema.Literal("semi_annual"),
                              Schema.Literal("weekly"),
                            ]),
                          ),
                          payments_per_period: Schema.optionalKey(
                            Schema.Union([
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                              Schema.Literal(""),
                            ]),
                          ),
                          purpose: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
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
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title:
                          "payment_intent_payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            pix: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    amount_includes_iof: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("always"),
                        Schema.Literal("never"),
                      ]),
                    ),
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
                    expires_at: Schema.optionalKey(
                      Schema.Number.annotate({ format: "unix-time" }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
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
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          amount_includes_iof: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("always"),
                              Schema.Literal("never"),
                            ]),
                          ),
                          amount_type: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("fixed"),
                              Schema.Literal("maximum"),
                            ]),
                          ),
                          currency: Schema.optionalKey(
                            Schema.String.annotate({ format: "currency" }),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                          reference: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(35)),
                          ),
                          start_date: Schema.optionalKey(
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            promptpay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            satispay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            scalapay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          reference_prefix: Schema.optionalKey(
                            Schema.Union([
                              Schema.String.check(Schema.isMaxCodePoints(12)),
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            sequra: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sofort: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    preferred_language: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("de"),
                        Schema.Literal("en"),
                        Schema.Literal("es"),
                        Schema.Literal("fr"),
                        Schema.Literal("it"),
                        Schema.Literal("nl"),
                        Schema.Literal("pl"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sunbit: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    capture_method: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("manual"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            swish: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    reference: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                        Schema.Literal(""),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            twint: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                                expected: "a value greater than or equal to 1",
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
                        title: "payment_method_options_mandate_options_param",
                      }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
                              title: "linked_account_options_filters_param",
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
                          return_url: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "linked_account_options_param" }),
                    ),
                    mandate_options: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          collection_method: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal(""),
                              Schema.Literal("paper"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "mandate_options_param" }),
                    ),
                    networks: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          requested: Schema.optionalKey(
                            Schema.Array(
                              Schema.Union([
                                Schema.Literal("ach"),
                                Schema.Literal("us_domestic_wire"),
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
                      ).annotate({ title: "networks_options_param" }),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("none"),
                        Schema.Literal("off_session"),
                        Schema.Literal("on_session"),
                      ]),
                    ),
                    target_date: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    transaction_purpose: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal(""),
                        Schema.Literal("goods"),
                        Schema.Literal("other"),
                        Schema.Literal("services"),
                        Schema.Literal("unspecified"),
                      ]),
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
                  title: "payment_intent_payment_method_options_param",
                }),
                Schema.Literal(""),
              ]),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    app_id: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                    client: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("android"),
                        Schema.Literal("ios"),
                        Schema.Literal("web"),
                      ]),
                    ),
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            wero: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            zip: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    setup_future_usage: Schema.optionalKey(
                      Schema.Literal("none"),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "payment_method_options_param" }),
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
          title: "payment_method_options_param",
          description:
            "Payment method-specific configuration for this PaymentIntent.",
        }),
      ),
      radar_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            is_free_trial: Schema.optionalKey(Schema.Boolean),
            referrer: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            session: Schema.optionalKey(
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
          title: "radar_options_with_peval_options",
          description:
            "Options to configure Radar. Learn more about [Radar Sessions](https://docs.stripe.com/radar/radar-session).",
        }),
      ),
      receipt_email: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(5000),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Email address that the receipt for the resulting payment will be sent to. If `receipt_email` is specified for a payment in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).",
        }),
      ),
      return_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site.\nIf you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme.\nThis parameter is only used for cards and other redirect-based payment methods.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ),
      setup_future_usage: Schema.optionalKey(
        Schema.Union([
          Schema.Literal(""),
          Schema.Literal("off_session"),
          Schema.Literal("on_session"),
        ]).annotate({
          description:
            "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).\n\nIf you've already set `setup_future_usage` and you're performing a request using a publishable key, you can only update the value from `on_session` to `off_session`.",
        }),
      ),
      shipping: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              address: Schema.StructWithRest(
                Schema.Struct({
                  city: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  country: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  line1: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  line2: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  postal_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  state: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "optional_fields_address" }),
              carrier: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              name: Schema.String.check(Schema.isMaxCodePoints(5000)),
              phone: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              tracking_number: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "optional_fields_shipping" }),
          Schema.Literal(""),
        ]).annotate({
          description: "Shipping information for this PaymentIntent.",
        }),
      ),
      use_stripe_sdk: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentConfirmInput =
  typeof PostPaymentIntentsIntentConfirmInput.Type;
export const PostPaymentIntentsIntentIncrementAuthorizationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.Number.annotate({
        description:
          "The updated total amount that you intend to collect from the cardholder. This amount must be greater than the currently authorized amount.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      amount_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            discount_amount: Schema.optionalKey(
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
            enforce_arithmetic_validation: Schema.optionalKey(Schema.Boolean),
            line_items: Schema.optionalKey(
              Schema.Union([
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      discount_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      payment_method_options: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            card: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  commodity_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(12),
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
                                  "payment_intent_amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            card_present: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  commodity_code: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(12),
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
                                  "amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            klarna: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  image_url: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(4096),
                                    ),
                                  ),
                                  product_url: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(4096),
                                    ),
                                  ),
                                  reference: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(255),
                                    ),
                                  ),
                                  subscription_reference: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(255),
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
                                  "payment_intent_amount_details_line_item_payment_method_options_param",
                              }),
                            ),
                            paypal: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  category: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("digital_goods"),
                                      Schema.Literal("donation"),
                                      Schema.Literal("physical_goods"),
                                    ]),
                                  ),
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(127),
                                    ),
                                  ),
                                  sold_by: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(127),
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
                                  "amount_details_line_item_payment_method_options_param",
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
                          title:
                            "amount_details_line_item_payment_method_options_param",
                        }),
                      ),
                      product_code: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(12)),
                      ),
                      product_name: Schema.String.check(
                        Schema.isMaxCodePoints(1024),
                      ),
                      quantity: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      tax: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            total_tax_amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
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
                          title: "amount_details_line_item_tax_param",
                        }),
                      ),
                      unit_cost: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0).annotate({
                          expected: "a value greater than or equal to 0",
                        }),
                      ),
                      unit_of_measure: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(12)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "amount_details_line_item_param" }),
                ).check(Schema.isMaxLength(200)),
                Schema.Literal(""),
              ]),
            ),
            shipping: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    amount: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        Schema.Literal(""),
                      ]),
                    ),
                    from_postal_code: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(10)),
                        Schema.Literal(""),
                      ]),
                    ),
                    to_postal_code: Schema.optionalKey(
                      Schema.Union([
                        Schema.String.check(Schema.isMaxCodePoints(10)),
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
                ).annotate({ title: "amount_details_shipping_param" }),
                Schema.Literal(""),
              ]),
            ),
            tax: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    total_tax_amount: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "amount_details_tax_param" }),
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
          title: "amount_details_param",
          description:
            "Provides industry-specific information about the amount.",
        }),
      ),
      application_fee_amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account. The amount of the application fee collected will be capped at the total amount captured. For more information, see the PaymentIntents [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(1000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      hooks: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            inputs: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        calculation: Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                          Schema.Literal(""),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "async_workflows_inputs_tax_param" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "async_workflows_inputs_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "async_workflows_param",
          description:
            "Automations to be run during the PaymentIntent lifecycle",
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
      payment_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            customer_reference: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            order_reference: Schema.optionalKey(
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
          title: "payment_details_order_customer_reference_param",
          description:
            "Provides industry-specific information about the charge.",
        }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Text that appears on the customer's statement as the statement descriptor for a non-card or card charge. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).",
        }).check(Schema.isMaxCodePoints(22)),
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
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "transfer_data_update_auth_params",
          description:
            "The parameters used to automatically create a transfer after the payment is captured.\nLearn more about the [use case for connected accounts](https://docs.stripe.com/payments/connected-accounts).",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentIncrementAuthorizationInput =
  typeof PostPaymentIntentsIntentIncrementAuthorizationInput.Type;
export const PostPaymentIntentsIntentVerifyMicrodepositsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amounts: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            "Two positive integers, in *cents*, equal to the values of the microdeposits sent to the bank account.",
        }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: "The client secret of the PaymentIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      descriptor_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A six-character code starting with SM present in the microdeposit sent to the bank account.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentIntentsIntentVerifyMicrodepositsInput =
  typeof PostPaymentIntentsIntentVerifyMicrodepositsInput.Type;
export const GetPaymentIntentsIntentAmountDetailsLineItemsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Stripepayment_intent_amount_details_line_item,
        ).annotate({ description: "Details about each object." }),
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
    ).annotate({
      title: "PaymentFlowsAmountDetailsResourceLineItemsList",
      description: "",
    }),
  );
export type GetPaymentIntentsIntentAmountDetailsLineItemsOutput =
  typeof GetPaymentIntentsIntentAmountDetailsLineItemsOutput.Type;
export const GetPaymentIntentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripepayment_intent),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_22),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PaymentFlowsPaymentIntentList", description: "" }),
);
export type GetPaymentIntentsOutput = typeof GetPaymentIntentsOutput.Type;
export const PostPaymentIntentsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripepayment_intent,
);
export type PostPaymentIntentsOutput = typeof PostPaymentIntentsOutput.Type;
export const GetPaymentIntentsSearchOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripepayment_intent),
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
export type GetPaymentIntentsSearchOutput =
  typeof GetPaymentIntentsSearchOutput.Type;
export const GetPaymentIntentsIntentOutput = PostPaymentIntentsOutput;
export type GetPaymentIntentsIntentOutput =
  typeof GetPaymentIntentsIntentOutput.Type;
export const PostPaymentIntentsIntentOutput = PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentOutput =
  typeof PostPaymentIntentsIntentOutput.Type;
export const PostPaymentIntentsIntentApplyCustomerBalanceOutput =
  PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentApplyCustomerBalanceOutput =
  typeof PostPaymentIntentsIntentApplyCustomerBalanceOutput.Type;
export const PostPaymentIntentsIntentCancelOutput = PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentCancelOutput =
  typeof PostPaymentIntentsIntentCancelOutput.Type;
export const PostPaymentIntentsIntentCaptureOutput = PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentCaptureOutput =
  typeof PostPaymentIntentsIntentCaptureOutput.Type;
export const PostPaymentIntentsIntentConfirmOutput = PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentConfirmOutput =
  typeof PostPaymentIntentsIntentConfirmOutput.Type;
export const PostPaymentIntentsIntentIncrementAuthorizationOutput =
  PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentIncrementAuthorizationOutput =
  typeof PostPaymentIntentsIntentIncrementAuthorizationOutput.Type;
export const PostPaymentIntentsIntentVerifyMicrodepositsOutput =
  PostPaymentIntentsOutput;
export type PostPaymentIntentsIntentVerifyMicrodepositsOutput =
  typeof PostPaymentIntentsIntentVerifyMicrodepositsOutput.Type;
export const GetPaymentIntentsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPaymentIntentsError = typeof GetPaymentIntentsError.Type;
export const PostPaymentIntentsError = GetPaymentIntentsError;
export type PostPaymentIntentsError = typeof PostPaymentIntentsError.Type;
export const GetPaymentIntentsSearchError = GetPaymentIntentsError;
export type GetPaymentIntentsSearchError =
  typeof GetPaymentIntentsSearchError.Type;
export const GetPaymentIntentsIntentError = GetPaymentIntentsError;
export type GetPaymentIntentsIntentError =
  typeof GetPaymentIntentsIntentError.Type;
export const PostPaymentIntentsIntentError = GetPaymentIntentsError;
export type PostPaymentIntentsIntentError =
  typeof PostPaymentIntentsIntentError.Type;
export const GetPaymentIntentsIntentAmountDetailsLineItemsError =
  GetPaymentIntentsError;
export type GetPaymentIntentsIntentAmountDetailsLineItemsError =
  typeof GetPaymentIntentsIntentAmountDetailsLineItemsError.Type;
export const PostPaymentIntentsIntentApplyCustomerBalanceError =
  GetPaymentIntentsError;
export type PostPaymentIntentsIntentApplyCustomerBalanceError =
  typeof PostPaymentIntentsIntentApplyCustomerBalanceError.Type;
export const PostPaymentIntentsIntentCancelError = GetPaymentIntentsError;
export type PostPaymentIntentsIntentCancelError =
  typeof PostPaymentIntentsIntentCancelError.Type;
export const PostPaymentIntentsIntentCaptureError = GetPaymentIntentsError;
export type PostPaymentIntentsIntentCaptureError =
  typeof PostPaymentIntentsIntentCaptureError.Type;
export const PostPaymentIntentsIntentConfirmError = GetPaymentIntentsError;
export type PostPaymentIntentsIntentConfirmError =
  typeof PostPaymentIntentsIntentConfirmError.Type;
export const PostPaymentIntentsIntentIncrementAuthorizationError =
  GetPaymentIntentsError;
export type PostPaymentIntentsIntentIncrementAuthorizationError =
  typeof PostPaymentIntentsIntentIncrementAuthorizationError.Type;
export const PostPaymentIntentsIntentVerifyMicrodepositsError =
  GetPaymentIntentsError;
export type PostPaymentIntentsIntentVerifyMicrodepositsError =
  typeof PostPaymentIntentsIntentVerifyMicrodepositsError.Type;

/**
 * The GetPaymentIntentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentIntentsOperation: StripeOperation & {
  readonly input: typeof GetPaymentIntentsInput;
  readonly output: typeof GetPaymentIntentsOutput;
  readonly error: typeof GetPaymentIntentsError;
} = {
  name: "GetPaymentIntents",
  method: "GET",
  path: "/v1/payment_intents",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentIntentsInput,
  output: GetPaymentIntentsOutput,
  error: GetPaymentIntentsError,
};
/**
 * The PostPaymentIntentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsInput;
  readonly output: typeof PostPaymentIntentsOutput;
  readonly error: typeof PostPaymentIntentsError;
} = {
  name: "PostPaymentIntents",
  method: "POST",
  path: "/v1/payment_intents",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsInput,
  output: PostPaymentIntentsOutput,
  error: PostPaymentIntentsError,
};
/**
 * The GetPaymentIntentsSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentIntentsSearchOperation: StripeOperation & {
  readonly input: typeof GetPaymentIntentsSearchInput;
  readonly output: typeof GetPaymentIntentsSearchOutput;
  readonly error: typeof GetPaymentIntentsSearchError;
} = {
  name: "GetPaymentIntentsSearch",
  method: "GET",
  path: "/v1/payment_intents/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentIntentsSearchInput,
  output: GetPaymentIntentsSearchOutput,
  error: GetPaymentIntentsSearchError,
};
/**
 * The GetPaymentIntentsIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentIntentsIntentOperation: StripeOperation & {
  readonly input: typeof GetPaymentIntentsIntentInput;
  readonly output: typeof GetPaymentIntentsIntentOutput;
  readonly error: typeof GetPaymentIntentsIntentError;
} = {
  name: "GetPaymentIntentsIntent",
  method: "GET",
  path: "/v1/payment_intents/{intent}",
  pathParameters: ["intent"],
  queryParameters: ["client_secret", "expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentIntentsIntentInput,
  output: GetPaymentIntentsIntentOutput,
  error: GetPaymentIntentsIntentError,
};
/**
 * The PostPaymentIntentsIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentInput;
  readonly output: typeof PostPaymentIntentsIntentOutput;
  readonly error: typeof PostPaymentIntentsIntentError;
} = {
  name: "PostPaymentIntentsIntent",
  method: "POST",
  path: "/v1/payment_intents/{intent}",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentInput,
  output: PostPaymentIntentsIntentOutput,
  error: PostPaymentIntentsIntentError,
};
/**
 * The GetPaymentIntentsIntentAmountDetailsLineItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentIntentsIntentAmountDetailsLineItemsOperation: StripeOperation & {
  readonly input: typeof GetPaymentIntentsIntentAmountDetailsLineItemsInput;
  readonly output: typeof GetPaymentIntentsIntentAmountDetailsLineItemsOutput;
  readonly error: typeof GetPaymentIntentsIntentAmountDetailsLineItemsError;
} = {
  name: "GetPaymentIntentsIntentAmountDetailsLineItems",
  method: "GET",
  path: "/v1/payment_intents/{intent}/amount_details_line_items",
  pathParameters: ["intent"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentIntentsIntentAmountDetailsLineItemsInput,
  output: GetPaymentIntentsIntentAmountDetailsLineItemsOutput,
  error: GetPaymentIntentsIntentAmountDetailsLineItemsError,
};
/**
 * The PostPaymentIntentsIntentApplyCustomerBalanceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentApplyCustomerBalanceOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentApplyCustomerBalanceInput;
  readonly output: typeof PostPaymentIntentsIntentApplyCustomerBalanceOutput;
  readonly error: typeof PostPaymentIntentsIntentApplyCustomerBalanceError;
} = {
  name: "PostPaymentIntentsIntentApplyCustomerBalance",
  method: "POST",
  path: "/v1/payment_intents/{intent}/apply_customer_balance",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentApplyCustomerBalanceInput,
  output: PostPaymentIntentsIntentApplyCustomerBalanceOutput,
  error: PostPaymentIntentsIntentApplyCustomerBalanceError,
};
/**
 * The PostPaymentIntentsIntentCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentCancelOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentCancelInput;
  readonly output: typeof PostPaymentIntentsIntentCancelOutput;
  readonly error: typeof PostPaymentIntentsIntentCancelError;
} = {
  name: "PostPaymentIntentsIntentCancel",
  method: "POST",
  path: "/v1/payment_intents/{intent}/cancel",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentCancelInput,
  output: PostPaymentIntentsIntentCancelOutput,
  error: PostPaymentIntentsIntentCancelError,
};
/**
 * The PostPaymentIntentsIntentCaptureOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentCaptureOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentCaptureInput;
  readonly output: typeof PostPaymentIntentsIntentCaptureOutput;
  readonly error: typeof PostPaymentIntentsIntentCaptureError;
} = {
  name: "PostPaymentIntentsIntentCapture",
  method: "POST",
  path: "/v1/payment_intents/{intent}/capture",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentCaptureInput,
  output: PostPaymentIntentsIntentCaptureOutput,
  error: PostPaymentIntentsIntentCaptureError,
};
/**
 * The PostPaymentIntentsIntentConfirmOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentConfirmOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentConfirmInput;
  readonly output: typeof PostPaymentIntentsIntentConfirmOutput;
  readonly error: typeof PostPaymentIntentsIntentConfirmError;
} = {
  name: "PostPaymentIntentsIntentConfirm",
  method: "POST",
  path: "/v1/payment_intents/{intent}/confirm",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentConfirmInput,
  output: PostPaymentIntentsIntentConfirmOutput,
  error: PostPaymentIntentsIntentConfirmError,
};
/**
 * The PostPaymentIntentsIntentIncrementAuthorizationOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentIncrementAuthorizationOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentIncrementAuthorizationInput;
  readonly output: typeof PostPaymentIntentsIntentIncrementAuthorizationOutput;
  readonly error: typeof PostPaymentIntentsIntentIncrementAuthorizationError;
} = {
  name: "PostPaymentIntentsIntentIncrementAuthorization",
  method: "POST",
  path: "/v1/payment_intents/{intent}/increment_authorization",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentIncrementAuthorizationInput,
  output: PostPaymentIntentsIntentIncrementAuthorizationOutput,
  error: PostPaymentIntentsIntentIncrementAuthorizationError,
};
/**
 * The PostPaymentIntentsIntentVerifyMicrodepositsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentIntentsIntentVerifyMicrodepositsOperation: StripeOperation & {
  readonly input: typeof PostPaymentIntentsIntentVerifyMicrodepositsInput;
  readonly output: typeof PostPaymentIntentsIntentVerifyMicrodepositsOutput;
  readonly error: typeof PostPaymentIntentsIntentVerifyMicrodepositsError;
} = {
  name: "PostPaymentIntentsIntentVerifyMicrodeposits",
  method: "POST",
  path: "/v1/payment_intents/{intent}/verify_microdeposits",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentIntentsIntentVerifyMicrodepositsInput,
  output: PostPaymentIntentsIntentVerifyMicrodepositsOutput,
  error: PostPaymentIntentsIntentVerifyMicrodepositsError,
};
/**
 * The makePaymentIntentsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePaymentIntentsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetPaymentIntents function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentIntents = Effect.fn("paymentIntents.GetPaymentIntents")(
      function* (input: GetPaymentIntentsInput) {
        const response: GetPaymentIntentsOutput = yield* client.invoke(
          GetPaymentIntentsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostPaymentIntents function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntents = Effect.fn("paymentIntents.PostPaymentIntents")(
      function* (input: PostPaymentIntentsInput) {
        const response: PostPaymentIntentsOutput = yield* client.invoke(
          PostPaymentIntentsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The GetPaymentIntentsSearch function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentIntentsSearch = Effect.fn(
      "paymentIntents.GetPaymentIntentsSearch",
    )(function* (input: GetPaymentIntentsSearchInput) {
      const response: GetPaymentIntentsSearchOutput = yield* client.invoke(
        GetPaymentIntentsSearchOperation,
        input,
      );
      return response;
    });
    /**
     * The GetPaymentIntentsIntent function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentIntentsIntent = Effect.fn(
      "paymentIntents.GetPaymentIntentsIntent",
    )(function* (input: GetPaymentIntentsIntentInput) {
      const response: GetPaymentIntentsIntentOutput = yield* client.invoke(
        GetPaymentIntentsIntentOperation,
        input,
      );
      return response;
    });
    /**
     * The PostPaymentIntentsIntent function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntent = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntent",
    )(function* (input: PostPaymentIntentsIntentInput) {
      const response: PostPaymentIntentsIntentOutput = yield* client.invoke(
        PostPaymentIntentsIntentOperation,
        input,
      );
      return response;
    });
    /**
     * The GetPaymentIntentsIntentAmountDetailsLineItems function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentIntentsIntentAmountDetailsLineItems = Effect.fn(
      "paymentIntents.GetPaymentIntentsIntentAmountDetailsLineItems",
    )(function* (input: GetPaymentIntentsIntentAmountDetailsLineItemsInput) {
      const response: GetPaymentIntentsIntentAmountDetailsLineItemsOutput =
        yield* client.invoke(
          GetPaymentIntentsIntentAmountDetailsLineItemsOperation,
          input,
        );
      return response;
    });
    /**
     * The PostPaymentIntentsIntentApplyCustomerBalance function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentApplyCustomerBalance = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentApplyCustomerBalance",
    )(function* (input: PostPaymentIntentsIntentApplyCustomerBalanceInput) {
      const response: PostPaymentIntentsIntentApplyCustomerBalanceOutput =
        yield* client.invoke(
          PostPaymentIntentsIntentApplyCustomerBalanceOperation,
          input,
        );
      return response;
    });
    /**
     * The PostPaymentIntentsIntentCancel function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentCancel = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentCancel",
    )(function* (input: PostPaymentIntentsIntentCancelInput) {
      const response: PostPaymentIntentsIntentCancelOutput =
        yield* client.invoke(PostPaymentIntentsIntentCancelOperation, input);
      return response;
    });
    /**
     * The PostPaymentIntentsIntentCapture function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentCapture = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentCapture",
    )(function* (input: PostPaymentIntentsIntentCaptureInput) {
      const response: PostPaymentIntentsIntentCaptureOutput =
        yield* client.invoke(PostPaymentIntentsIntentCaptureOperation, input);
      return response;
    });
    /**
     * The PostPaymentIntentsIntentConfirm function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentConfirm = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentConfirm",
    )(function* (input: PostPaymentIntentsIntentConfirmInput) {
      const response: PostPaymentIntentsIntentConfirmOutput =
        yield* client.invoke(PostPaymentIntentsIntentConfirmOperation, input);
      return response;
    });
    /**
     * The PostPaymentIntentsIntentIncrementAuthorization function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentIncrementAuthorization = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentIncrementAuthorization",
    )(function* (input: PostPaymentIntentsIntentIncrementAuthorizationInput) {
      const response: PostPaymentIntentsIntentIncrementAuthorizationOutput =
        yield* client.invoke(
          PostPaymentIntentsIntentIncrementAuthorizationOperation,
          input,
        );
      return response;
    });
    /**
     * The PostPaymentIntentsIntentVerifyMicrodeposits function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentIntentsIntentVerifyMicrodeposits = Effect.fn(
      "paymentIntents.PostPaymentIntentsIntentVerifyMicrodeposits",
    )(function* (input: PostPaymentIntentsIntentVerifyMicrodepositsInput) {
      const response: PostPaymentIntentsIntentVerifyMicrodepositsOutput =
        yield* client.invoke(
          PostPaymentIntentsIntentVerifyMicrodepositsOperation,
          input,
        );
      return response;
    });
    return {
      GetPaymentIntents,
      PostPaymentIntents,
      GetPaymentIntentsSearch,
      GetPaymentIntentsIntent,
      PostPaymentIntentsIntent,
      GetPaymentIntentsIntentAmountDetailsLineItems,
      PostPaymentIntentsIntentApplyCustomerBalance,
      PostPaymentIntentsIntentCancel,
      PostPaymentIntentsIntentCapture,
      PostPaymentIntentsIntentConfirm,
      PostPaymentIntentsIntentIncrementAuthorization,
      PostPaymentIntentsIntentVerifyMicrodeposits,
    };
  },
);
