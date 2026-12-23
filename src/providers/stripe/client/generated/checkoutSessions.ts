// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripecheckout_session,
  Stripeerror,
  Stripeitem,
} from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetCheckoutSessionsInput = /* @__PURE__ */ initializeSchema(() =>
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
    customer_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(800),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "customer_details_params" }),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    payment_intent: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    payment_link: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("complete"),
        Schema.Literal("expired"),
        Schema.Literal("open"),
      ]),
    ),
    subscription: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetCheckoutSessionsInput = typeof GetCheckoutSessionsInput.Type;
export const PostCheckoutSessionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    adaptive_pricing: Schema.optionalKey(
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
        title: "adaptive_pricing_api_params",
        description:
          "Settings for price localization with [Adaptive Pricing](https://docs.stripe.com/payments/checkout/adaptive-pricing).",
      }),
    ),
    after_expiration: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          recovery: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                allow_promotion_codes: Schema.optionalKey(Schema.Boolean),
                enabled: Schema.Boolean,
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "recovery_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "after_expiration_api_params",
        description:
          "Configure actions after a Checkout Session has expired. You can't set this parameter if `ui_mode` is `elements`.",
      }),
    ),
    allow_promotion_codes: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Enables user redeemable promotion codes.",
      }),
    ),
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
      ).annotate({
        description:
          "A list of the types of payment methods (e.g., `card`) this Checkout Session can accept.\n\nUnlike `payment_method_types`, this acts as a filter on the dynamically computed set of\neligible payment methods rather than an explicit static list. Only payment methods that\nare both dynamically eligible and present in this list will be offered to the customer.",
      }),
    ),
    automatic_tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address_collection_precision: Schema.optionalKey(
            Schema.Union([Schema.Literal("full"), Schema.Literal("minimal")]),
          ),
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
        title: "automatic_tax_api_params",
        description:
          "Settings for automatic tax lookup for this session and resulting payments, invoices, and subscriptions.",
      }),
    ),
    billing_address_collection: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("auto"),
        Schema.Literal("required"),
      ]).annotate({
        description:
          "Specify whether Checkout should collect the customer's billing address. Defaults to `auto`.",
      }),
    ),
    branding_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          background_color: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          border_style: Schema.optionalKey(
            Schema.Union([
              Schema.Literal(""),
              Schema.Literal("pill"),
              Schema.Literal("rectangular"),
              Schema.Literal("rounded"),
            ]),
          ),
          button_color: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Literal(""),
            ]),
          ),
          display_name: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          font_family: Schema.optionalKey(
            Schema.Union([
              Schema.Literal(""),
              Schema.Literal("be_vietnam_pro"),
              Schema.Literal("bitter"),
              Schema.Literal("chakra_petch"),
              Schema.Literal("default"),
              Schema.Literal("hahmlet"),
              Schema.Literal("inconsolata"),
              Schema.Literal("inter"),
              Schema.Literal("lato"),
              Schema.Literal("lora"),
              Schema.Literal("m_plus_1_code"),
              Schema.Literal("montserrat"),
              Schema.Literal("noto_sans"),
              Schema.Literal("noto_sans_jp"),
              Schema.Literal("noto_serif"),
              Schema.Literal("nunito"),
              Schema.Literal("open_sans"),
              Schema.Literal("pridi"),
              Schema.Literal("pt_sans"),
              Schema.Literal("pt_serif"),
              Schema.Literal("raleway"),
              Schema.Literal("roboto"),
              Schema.Literal("roboto_slab"),
              Schema.Literal("source_sans_pro"),
              Schema.Literal("titillium_web"),
              Schema.Literal("ubuntu_mono"),
              Schema.Literal("zen_maru_gothic"),
            ]),
          ),
          icon: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                file: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("file"),
                  Schema.Literal("url"),
                ]),
                url: Schema.optionalKey(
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
            ).annotate({ title: "icon_params" }),
          ),
          logo: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                file: Schema.optionalKey(Schema.String),
                type: Schema.Union([
                  Schema.Literal("file"),
                  Schema.Literal("url"),
                ]),
                url: Schema.optionalKey(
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
            ).annotate({ title: "logo_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "branding_settings_api_params",
        description:
          "The branding settings for the Checkout Session. This parameter is not allowed if ui_mode is `elements`.",
      }),
    ),
    cancel_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If set, Checkout displays a back button and customers will be directed to this URL if they decide to cancel payment and return to your website. This parameter is not allowed if ui_mode is `embedded_page` or `elements`.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
    ),
    client_reference_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A unique string to reference the Checkout Session. This can be a\ncustomer ID, a cart ID, or similar, and can be used to reconcile the\nsession with your internal systems.",
      }).check(Schema.isMaxCodePoints(200)),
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
          "Configure fields for the Checkout Session to gather active consent from customers.",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Required in `setup` mode when `allowed_payment_method_types` is not set.",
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
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of an existing Customer, if one exists. In `payment` mode, the customer\u2019s most recently saved card\npayment method will be used to prefill the email, name, card details, and billing address\non the Checkout page. In `subscription` mode, the customer\u2019s [default payment method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method)\nwill be used if it\u2019s a card, otherwise the most recently saved card will be used. A valid billing address, billing name and billing email are required on the payment method for Checkout to prefill the customer's card details.\n\nIf the Customer already has a valid [email](https://docs.stripe.com/api/customers/object#customer_object-email) set, the email will be prefilled and not editable in Checkout.\nIf the Customer does not have a valid `email`, Checkout will set the email entered during the session on the Customer.\n\nIf blank for Checkout Sessions in `subscription` mode or with `customer_creation` set as `always` in `payment` mode, Checkout will create a new Customer object based on information provided during the payment flow.\n\nYou can set [`payment_intent_data.setup_future_usage`](https://docs.stripe.com/api/checkout/sessions/create#create_checkout_session-payment_intent_data-setup_future_usage) to have Checkout automatically attach the payment method to the Customer you pass in for future reuse.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of an existing Account, if one exists. Has the same behavior as `customer`.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_creation: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("if_required"),
      ]).annotate({
        description:
          "Configure whether a Checkout Session creates a [Customer](https://docs.stripe.com/api/customers) during Session confirmation.\n\nWhen a Customer is not created, you can still retrieve email, address, and other customer data entered in Checkout\nwith [customer_details](https://docs.stripe.com/api/checkout/sessions/object#checkout_session_object-customer_details).\n\nSessions that don't create Customers instead are grouped by [guest customers](https://docs.stripe.com/payments/checkout/guest-customers)\nin the Dashboard. Promotion codes limited to first time customers will return invalid for these Sessions.\n\nCan only be set in `payment` and `setup` mode.",
      }),
    ),
    customer_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If provided, this value will be used when the Customer object is created.\nIf not provided, customers will be asked to enter their email address.\nUse this parameter to prefill customer data if you already have an email\non file. To access information about the customer once a session is\ncomplete, use the `customer` field.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(800)),
    ),
    customer_update: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([Schema.Literal("auto"), Schema.Literal("never")]),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.Literal("auto"), Schema.Literal("never")]),
          ),
          shipping: Schema.optionalKey(
            Schema.Union([Schema.Literal("auto"), Schema.Literal("never")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "customer_update_params",
        description:
          "Controls what fields on Customer can be updated by the Checkout Session. Can only be provided when `customer` is provided.",
      }),
    ),
    discounts: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            coupon: Schema.optionalKey(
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
        ).annotate({ title: "discount_api_params" }),
      )
        .annotate({
          description:
            "The coupon or promotion code to apply to this Session. Currently, only up to one may be specified.",
        })
        .check(Schema.isMaxLength(1)),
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
          "A list of the types of payment methods (e.g., `card`) that should be excluded from this Checkout Session. This should only be used when payment methods for this Checkout Session are managed through the [Stripe Dashboard](https://dashboard.stripe.com/settings/payment_methods).",
      }),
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
          "The Epoch time in seconds at which the Checkout Session will expire. It can be anywhere from 30 minutes to 24 hours after Checkout Session creation. By default, this value is 24 hours from creation.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    integration_identifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The integration identifier for this Checkout Session. Multiple Checkout Sessions can have the same integration identifier.",
      }).check(Schema.isMaxCodePoints(200)),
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
                  Schema.Record(
                    Schema.String,
                    Schema.String.check(Schema.isMaxCodePoints(500)),
                  ),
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
                    ).annotate({ title: "checkout_rendering_options_param" }),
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
            ).annotate({ title: "invoice_data_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "invoice_creation_params",
        description: "Generate a post-purchase Invoice for one-time payments.",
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
                                Schema.String.check(
                                  Schema.isMaxCodePoints(5000),
                                ),
                              ),
                              tax_code: Schema.optionalKey(
                                Schema.Union([
                                  Schema.String,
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
              ).annotate({ title: "price_data_with_product_data" }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
                Schema.isLessThanOrEqualTo(10000000000).annotate({
                  expected: "a value less than or equal to 10000000000",
                }),
              ),
            ),
            tax_rates: Schema.optionalKey(
              Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "line_item_api_params" }),
      ).annotate({
        description:
          "A list of items the customer is purchasing. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices). The parameter is required for `payment` and `subscription` mode.\n\nFor `payment` mode, there is a maximum of 100 line items, however it is recommended to consolidate line items if there are more than a few dozen.\n\nFor `subscription` mode, there is a maximum of 20 line items with recurring Prices and 20 line items with one-time Prices. Line items with one-time Prices will be on the initial invoice only.",
      }),
    ),
    locale: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("ar"),
        Schema.Literal("auto"),
        Schema.Literal("bg"),
        Schema.Literal("cs"),
        Schema.Literal("da"),
        Schema.Literal("de"),
        Schema.Literal("el"),
        Schema.Literal("en"),
        Schema.Literal("en-GB"),
        Schema.Literal("es"),
        Schema.Literal("es-419"),
        Schema.Literal("et"),
        Schema.Literal("fi"),
        Schema.Literal("fil"),
        Schema.Literal("fr"),
        Schema.Literal("fr-CA"),
        Schema.Literal("he"),
        Schema.Literal("hi-IN"),
        Schema.Literal("hr"),
        Schema.Literal("hu"),
        Schema.Literal("id"),
        Schema.Literal("it"),
        Schema.Literal("ja"),
        Schema.Literal("ko"),
        Schema.Literal("lt"),
        Schema.Literal("lv"),
        Schema.Literal("ms"),
        Schema.Literal("mt"),
        Schema.Literal("nb"),
        Schema.Literal("nl"),
        Schema.Literal("pl"),
        Schema.Literal("pt"),
        Schema.Literal("pt-BR"),
        Schema.Literal("ro"),
        Schema.Literal("ru"),
        Schema.Literal("sk"),
        Schema.Literal("sl"),
        Schema.Literal("sv"),
        Schema.Literal("th"),
        Schema.Literal("tr"),
        Schema.Literal("vi"),
        Schema.Literal("zh"),
        Schema.Literal("zh-HK"),
        Schema.Literal("zh-TW"),
      ]).annotate({
        description:
          "The IETF language tag of the locale Checkout is displayed in. If blank or `auto`, the browser's locale is used.",
      }),
    ),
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
          "Settings for Managed Payments for this Checkout Session and resulting [PaymentIntents](/api/payment_intents/object), [Invoices](/api/invoices/object), and [Subscriptions](/api/subscriptions/object).",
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
    mode: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("payment"),
        Schema.Literal("setup"),
        Schema.Literal("subscription"),
      ]).annotate({
        description:
          "The mode of the Checkout Session. Pass `subscription` if the Checkout Session includes at least one recurring item.",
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
            ).annotate({ title: "name_collection_business_api_params" }),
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
            ).annotate({ title: "name_collection_individual_api_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "name_collection_api_params",
        description:
          "Controls name collection settings for the session.\n\nYou can configure Checkout to collect your customers' business names, individual names, or both. Each name field can be either required or optional.\n\nIf a [Customer](https://docs.stripe.com/api/customers) is created or provided, the names can be saved to the Customer object as well.",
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
              ).annotate({
                title: "optional_item_adjustable_quantity_api_params",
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
        ).annotate({ title: "optional_item_api_params" }),
      )
        .annotate({
          description:
            "A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices).\n\nThere is a maximum of 10 optional items allowed on a Checkout Session, and the existing limits on the number of line items allowed on a Checkout Session apply to the combined number of line items and optional items.\n\nFor `payment` mode, there is a maximum of 100 combined line items and optional items, however it is recommended to consolidate items if there are more than a few dozen.\n\nFor `subscription` mode, there is a maximum of 20 line items and optional items with recurring Prices and 20 line items and optional items with one-time Prices.\n\nYou can't set this parameter if `ui_mode` is `elements` or `form`.",
        })
        .check(Schema.isMaxLength(10)),
    ),
    origin_context: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("mobile_app"),
        Schema.Literal("web"),
      ]).annotate({
        description:
          "Where the user is coming from. This informs the optimizations that are applied to the session. You can't set this parameter if `ui_mode` is `elements`.",
      }),
    ),
    payment_intent_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          application_fee_amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
          capture_method: Schema.optionalKey(
            Schema.Union([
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
          on_behalf_of: Schema.optionalKey(Schema.String),
          receipt_email: Schema.optionalKey(
            Schema.String.check(
              Schema.isMinLength(1),
              Schema.isMaxCodePoints(5000),
            ),
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]),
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
                    line1: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                ).annotate({ title: "address" }),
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
            ).annotate({ title: "shipping" }),
          ),
          statement_descriptor: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(22)),
          ),
          statement_descriptor_suffix: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(22)),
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
            ).annotate({ title: "transfer_data_params" }),
          ),
          transfer_group: Schema.optionalKey(Schema.String),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_intent_data_api_params",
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
          "Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.\nThis may occur if the Checkout Session includes a free trial or a discount.\n\nCan only be set in `subscription` mode. Defaults to `always`.\n\nIf you'd like information on how to collect a payment method outside of Checkout, read the guide on configuring [subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
      }),
    ),
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the payment method configuration to use with this Checkout session.",
      }).check(Schema.isMaxCodePoints(100)),
    ),
    payment_method_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          allow_redisplay: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("limited"),
              Schema.Literal("unspecified"),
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
        title: "payment_method_data_param_api_params",
        description:
          "This parameter allows you to set some attributes on the payment method created during a Checkout session.",
      }),
    ),
    payment_method_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.optionalKey(
                  Schema.Union([Schema.Literal("cad"), Schema.Literal("usd")]),
                ),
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
                      default_for: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("invoice"),
                            Schema.Literal("subscription"),
                          ]),
                        ),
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
                  ).annotate({ title: "mandate_options_param" }),
                ),
                setup_future_usage: Schema.optionalKey(
                  Schema.Union([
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          affirm: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          afterpay_clearpay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          alipay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          alma: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          au_becs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          bacs_debit: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          bancontact: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          billie: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          blik: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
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
                      "subscription_payment_method_options_mandate_options_param",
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          boleto: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          card: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                installments: Schema.optionalKey(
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
                  ).annotate({ title: "installments_param" }),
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
                      funding_types_blocked: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("credit"),
                            Schema.Literal("debit"),
                            Schema.Literal("prepaid"),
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
                  ).annotate({ title: "restrictions_param" }),
                ),
                setup_future_usage: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("off_session"),
                    Schema.Literal("on_session"),
                  ]),
                ),
                statement_descriptor_suffix_kana: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(22)),
                ),
                statement_descriptor_suffix_kanji: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(17)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param" }),
          ),
          cashapp: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(
                  Schema.Union([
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          crypto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          customer_balance: Schema.optionalKey(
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
                              Schema.Json.annotate({ expected: "JSON value" }),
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
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          demo_pay: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          eps: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          fpx: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          giropay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          grabpay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          ideal: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          kakao_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          klarna: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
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
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                          next_billing: Schema.StructWithRest(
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
                      ).annotate({ title: "setup_intent_subscription_param" }),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          konbini: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                expires_after_days: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                    Schema.isLessThanOrEqualTo(60).annotate({
                      expected: "a value less than or equal to 60",
                    }),
                  ),
                ),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          kr_card: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          link: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          mobilepay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          multibanco: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          naver_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          oxxo: Schema.optionalKey(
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
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          p24: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
                tos_shown_and_accepted: Schema.optionalKey(Schema.Boolean),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          pay_by_bank: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          payco: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          paynow: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          paypal: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(
                  Schema.Union([Schema.Literal(""), Schema.Literal("manual")]),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          payto: Schema.optionalKey(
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
                      start_date: Schema.optionalKey(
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
                    title:
                      "setup_intent_payment_method_options_mandate_options_param",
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          pix: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          revolut_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          samsung_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          satispay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          scalapay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          sepa_debit: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          sequra: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          sofort: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          sunbit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                capture_method: Schema.optionalKey(Schema.Literal("manual")),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          swish: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          twint: Schema.optionalKey(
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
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
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          us_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                financial_connections: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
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
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    title: "linked_account_options_param_api_params",
                  }),
                ),
                setup_future_usage: Schema.optionalKey(
                  Schema.Union([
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
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
          wechat_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                client: Schema.Union([
                  Schema.Literal("android"),
                  Schema.Literal("ios"),
                  Schema.Literal("web"),
                ]),
                setup_future_usage: Schema.optionalKey(Schema.Literal("none")),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param_api_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_method_options_param_api_params",
        description: "Payment-method-specific configuration.",
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          update_shipping_details: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("client_only"),
              Schema.Literal("server_only"),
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
        title: "permissions_param_api_params",
        description:
          "This property is used to set up permissions for various actions (for example, update) on the CheckoutSession object. Can only be set when creating `embedded_page` or `elements` sessions.\n\nFor specific permissions, please refer to their dedicated subsections, such as `permissions.update_shipping_details`.",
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
        title: "phone_number_collection_api_params",
        description:
          "Controls phone number collection settings for the session.\n\nWe recommend that you review your privacy policy and check with your legal contacts\nbefore using this feature. Learn more about [collecting phone numbers with Checkout](https://docs.stripe.com/payments/checkout/phone-numbers).",
      }),
    ),
    redirect_on_completion: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("if_required"),
        Schema.Literal("never"),
      ]).annotate({
        description:
          "This parameter applies to `ui_mode: embedded_page`. Learn more about the [redirect behavior](https://docs.stripe.com/payments/checkout/custom-success-page?payment-ui=embedded-form) of embedded sessions. Defaults to `always`.",
      }),
    ),
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the\npayment method's app or site. This parameter is required if `ui_mode` is `embedded_page` or `elements`\nand redirect-based payment methods are enabled on the session.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
    ),
    saved_payment_method_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          allow_redisplay_filters: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
          ),
          payment_method_remove: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
            ]),
          ),
          payment_method_save: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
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
        title: "saved_payment_method_options_param",
        description:
          "Controls saved payment method settings for the session. Only available in `payment` and `subscription` mode.",
      }),
    ),
    setup_intent_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(1000)),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          on_behalf_of: Schema.optionalKey(Schema.String),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "setup_intent_data_param_api_params",
        description:
          "A subset of parameters to be passed to SetupIntent creation for Checkout Sessions in `setup` mode.",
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
          "When set, provides configuration for Checkout to collect a shipping address from a customer.",
      }),
    ),
    shipping_options: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            shipping_rate: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            shipping_rate_data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  delivery_estimate: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        maximum: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              unit: Schema.Union([
                                Schema.Literal("business_day"),
                                Schema.Literal("day"),
                                Schema.Literal("hour"),
                                Schema.Literal("month"),
                                Schema.Literal("week"),
                              ]),
                              value: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                                Schema.isLessThanOrEqualTo(2400).annotate({
                                  expected:
                                    "a value less than or equal to 2400",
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
                          ).annotate({ title: "delivery_estimate_bound" }),
                        ),
                        minimum: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              unit: Schema.Union([
                                Schema.Literal("business_day"),
                                Schema.Literal("day"),
                                Schema.Literal("hour"),
                                Schema.Literal("month"),
                                Schema.Literal("week"),
                              ]),
                              value: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                                Schema.isLessThanOrEqualTo(2400).annotate({
                                  expected:
                                    "a value less than or equal to 2400",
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
                          ).annotate({ title: "delivery_estimate_bound" }),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "delivery_estimate" }),
                  ),
                  display_name: Schema.String.check(
                    Schema.isMaxCodePoints(100),
                  ),
                  fixed_amount: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0).annotate({
                            expected: "a value greater than or equal to 0",
                          }),
                        ),
                        currency: Schema.String.annotate({
                          format: "currency",
                        }),
                        currency_options: Schema.optionalKey(
                          Schema.Record(
                            Schema.String,
                            Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(0).annotate({
                                    expected:
                                      "a value greater than or equal to 0",
                                  }),
                                ),
                                tax_behavior: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("exclusive"),
                                    Schema.Literal("inclusive"),
                                    Schema.Literal("unspecified"),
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
                            ).annotate({ title: "currency_option" }),
                          ).check(
                            Schema.isMinProperties(1).annotate({
                              expected: "a value with at least 1 entry",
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
                    ).annotate({ title: "fixed_amount" }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.String.check(Schema.isMaxCodePoints(500)),
                    ),
                  ),
                  tax_behavior: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("exclusive"),
                      Schema.Literal("inclusive"),
                      Schema.Literal("unspecified"),
                    ]),
                  ),
                  tax_code: Schema.optionalKey(Schema.String),
                  type: Schema.optionalKey(Schema.Literal("fixed_amount")),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "create_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "shipping_option_api_params" }),
      )
        .annotate({
          description:
            "The shipping rate options to apply to this Session. Up to a maximum of 5.",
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
          "Describes the type of transaction being performed by Checkout in order\nto customize relevant text on the page, such as the submit button.\n `submit_type` can only be specified on Checkout Sessions in\n`payment` or `subscription` mode. If blank or `auto`, `pay` is used for\n`payment` mode sessions and `subscribe` for `subscription` mode sessions.\nYou can't set this parameter if `ui_mode` is `elements`.",
      }),
    ),
    subscription_data: Schema.optionalKey(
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
          billing_cycle_anchor: Schema.optionalKey(
            Schema.Number.annotate({ format: "unix-time" }).check(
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
            ).annotate({ title: "cycle_anchor_config_param" }),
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
            ).annotate({ title: "billing_mode" }),
          ),
          default_tax_rates: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          ),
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
            ).annotate({ title: "invoice_settings_api_params" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          on_behalf_of: Schema.optionalKey(Schema.String),
          pending_invoice_item_interval: Schema.optionalKey(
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
          ),
          proration_behavior: Schema.optionalKey(
            Schema.Union([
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
          trial_end: Schema.optionalKey(
            Schema.Number.annotate({ format: "unix-time" }).check(
              Schema.isInt(),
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
        title: "subscription_data_api_params",
        description:
          "A subset of parameters to be passed to subscription creation for Checkout Sessions in `subscription` mode.",
      }),
    ),
    success_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to which Stripe should send customers when payment or setup\nis complete.\nThis parameter is not allowed if ui_mode is `embedded_page` or `elements`. If you'd like to use\ninformation from the successful Checkout Session on your page, read the\nguide on [customizing your success page](https://docs.stripe.com/payments/checkout/custom-success-page).",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(5000)),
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
    ui_mode: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("elements"),
        Schema.Literal("embedded_page"),
        Schema.Literal("form"),
        Schema.Literal("hosted_page"),
      ]).annotate({
        description: "The UI mode of the Session. Defaults to `hosted_page`.",
      }),
    ),
    wallet_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          link: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                display: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("auto"),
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
            ).annotate({ title: "wallet_options_param_api_params" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "wallet_options_param_api_params",
        description: "Wallet-specific configuration.",
      }),
    ),
  }),
);
export type PostCheckoutSessionsInput = typeof PostCheckoutSessionsInput.Type;
export const GetCheckoutSessionsSessionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      session: Schema.String.check(Schema.isMaxCodePoints(66)),
    }),
);
export type GetCheckoutSessionsSessionInput =
  typeof GetCheckoutSessionsSessionInput.Type;
export const PostCheckoutSessionsSessionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      collected_information: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            shipping_details: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  address: Schema.StructWithRest(
                    Schema.Struct({
                      city: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      country: Schema.String.check(
                        Schema.isMaxCodePoints(5000),
                      ),
                      line1: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                  ).annotate({ title: "shipping_address" }),
                  name: Schema.String.check(Schema.isMaxCodePoints(255)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "shipping_details_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "collected_information_params",
          description:
            "Information about the customer collected within the Checkout Session. Can only be set when updating `embedded_page` or `elements` sessions.",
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
                          name: Schema.String.check(
                            Schema.isMaxCodePoints(5000),
                          ),
                          tax_code: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                          ),
                          tax_details: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                performance_location: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                ),
                                tax_code: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String,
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
                ).annotate({ title: "price_data_with_product_data" }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isLessThanOrEqualTo(10000000000).annotate({
                    expected: "a value less than or equal to 10000000000",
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
          ).annotate({ title: "line_item_params" }),
        ).annotate({
          description:
            "A list of items the customer is purchasing.\n\nWhen updating line items, you must retransmit the entire array of line items.\n\nTo retain an existing line item, specify its `id`.\n\nTo update an existing line item, specify its `id` along with the new values of the fields to update.\n\nTo add a new line item, specify one of `price` or `price_data` and `quantity`.\n\nTo remove an existing line item, omit the line item's ID from the retransmitted array.\n\nTo reorder a line item, specify it at the desired position in the retransmitted array.",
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
      payment_intent_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
            "A subset of parameters to apply to the PaymentIntent for Checkout Sessions in `payment` mode.\n\nYou can only update these parameters when `ui_mode` is `elements` and while the session is active. If the PaymentIntent requires customer action or confirmation, updating these parameters abandons the current payment attempt and returns the PaymentIntent to `requires_payment_method`. You can't update these parameters after the PaymentIntent begins processing, requires capture, succeeds, or is canceled.",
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
                shipping_rate_data: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      delivery_estimate: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            maximum: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  unit: Schema.Union([
                                    Schema.Literal("business_day"),
                                    Schema.Literal("day"),
                                    Schema.Literal("hour"),
                                    Schema.Literal("month"),
                                    Schema.Literal("week"),
                                  ]),
                                  value: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                    Schema.isLessThanOrEqualTo(2400).annotate({
                                      expected:
                                        "a value less than or equal to 2400",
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
                              ).annotate({ title: "delivery_estimate_bound" }),
                            ),
                            minimum: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  unit: Schema.Union([
                                    Schema.Literal("business_day"),
                                    Schema.Literal("day"),
                                    Schema.Literal("hour"),
                                    Schema.Literal("month"),
                                    Schema.Literal("week"),
                                  ]),
                                  value: Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                    Schema.isLessThanOrEqualTo(2400).annotate({
                                      expected:
                                        "a value less than or equal to 2400",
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
                              ).annotate({ title: "delivery_estimate_bound" }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "delivery_estimate" }),
                      ),
                      display_name: Schema.String.check(
                        Schema.isMaxCodePoints(100),
                      ),
                      fixed_amount: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            amount: Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(0).annotate({
                                expected: "a value greater than or equal to 0",
                              }),
                            ),
                            currency: Schema.String.annotate({
                              format: "currency",
                            }),
                            currency_options: Schema.optionalKey(
                              Schema.Record(
                                Schema.String,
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
                                    tax_behavior: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("exclusive"),
                                        Schema.Literal("inclusive"),
                                        Schema.Literal("unspecified"),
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
                                ).annotate({ title: "currency_option" }),
                              ).check(
                                Schema.isMinProperties(1).annotate({
                                  expected: "a value with at least 1 entry",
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
                        ).annotate({ title: "fixed_amount" }),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Record(
                          Schema.String,
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                      ),
                      tax_behavior: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("exclusive"),
                          Schema.Literal("inclusive"),
                          Schema.Literal("unspecified"),
                        ]),
                      ),
                      tax_code: Schema.optionalKey(Schema.String),
                      type: Schema.optionalKey(Schema.Literal("fixed_amount")),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "create_params" }),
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
            "The shipping rate options to apply to this Session. Up to a maximum of 5.",
        }),
      ),
      session: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCheckoutSessionsSessionInput =
  typeof PostCheckoutSessionsSessionInput.Type;
export const PostCheckoutSessionsSessionExpireInput =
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
      session: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCheckoutSessionsSessionExpireInput =
  typeof PostCheckoutSessionsSessionExpireInput.Type;
export const GetCheckoutSessionsSessionLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      session: Schema.String.check(Schema.isMaxCodePoints(5000)),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetCheckoutSessionsSessionLineItemsInput =
  typeof GetCheckoutSessionsSessionLineItemsInput.Type;
export const GetCheckoutSessionsSessionLineItemsOutput =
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
    ).annotate({
      title: "PaymentPagesCheckoutSessionListLineItems",
      description: "",
    }),
  );
export type GetCheckoutSessionsSessionLineItemsOutput =
  typeof GetCheckoutSessionsSessionLineItemsOutput.Type;
export const GetCheckoutSessionsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetCheckoutSessionsError = typeof GetCheckoutSessionsError.Type;
export const PostCheckoutSessionsError = GetCheckoutSessionsError;
export type PostCheckoutSessionsError = typeof PostCheckoutSessionsError.Type;
export const GetCheckoutSessionsSessionError = GetCheckoutSessionsError;
export type GetCheckoutSessionsSessionError =
  typeof GetCheckoutSessionsSessionError.Type;
export const PostCheckoutSessionsSessionError = GetCheckoutSessionsError;
export type PostCheckoutSessionsSessionError =
  typeof PostCheckoutSessionsSessionError.Type;
export const PostCheckoutSessionsSessionExpireError = GetCheckoutSessionsError;
export type PostCheckoutSessionsSessionExpireError =
  typeof PostCheckoutSessionsSessionExpireError.Type;
export const GetCheckoutSessionsSessionLineItemsError =
  GetCheckoutSessionsError;
export type GetCheckoutSessionsSessionLineItemsError =
  typeof GetCheckoutSessionsSessionLineItemsError.Type;
export const GetCheckoutSessionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecheckout_session),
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
  ).annotate({ title: "PaymentPagesCheckoutSessionList", description: "" }),
);
export type GetCheckoutSessionsOutput = typeof GetCheckoutSessionsOutput.Type;
export const PostCheckoutSessionsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripecheckout_session,
);
export type PostCheckoutSessionsOutput = typeof PostCheckoutSessionsOutput.Type;
export const GetCheckoutSessionsSessionOutput = PostCheckoutSessionsOutput;
export type GetCheckoutSessionsSessionOutput =
  typeof GetCheckoutSessionsSessionOutput.Type;
export const PostCheckoutSessionsSessionOutput = PostCheckoutSessionsOutput;
export type PostCheckoutSessionsSessionOutput =
  typeof PostCheckoutSessionsSessionOutput.Type;
export const PostCheckoutSessionsSessionExpireOutput =
  PostCheckoutSessionsOutput;
export type PostCheckoutSessionsSessionExpireOutput =
  typeof PostCheckoutSessionsSessionExpireOutput.Type;

/**
 * The GetCheckoutSessionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCheckoutSessionsOperation: StripeOperation & {
  readonly input: typeof GetCheckoutSessionsInput;
  readonly output: typeof GetCheckoutSessionsOutput;
  readonly error: typeof GetCheckoutSessionsError;
} = {
  name: "GetCheckoutSessions",
  method: "GET",
  path: "/v1/checkout/sessions",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
    "customer_account",
    "customer_details",
    "ending_before",
    "expand",
    "limit",
    "payment_intent",
    "payment_link",
    "starting_after",
    "status",
    "subscription",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCheckoutSessionsInput,
  output: GetCheckoutSessionsOutput,
  error: GetCheckoutSessionsError,
};
/**
 * The PostCheckoutSessionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCheckoutSessionsOperation: StripeOperation & {
  readonly input: typeof PostCheckoutSessionsInput;
  readonly output: typeof PostCheckoutSessionsOutput;
  readonly error: typeof PostCheckoutSessionsError;
} = {
  name: "PostCheckoutSessions",
  method: "POST",
  path: "/v1/checkout/sessions",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCheckoutSessionsInput,
  output: PostCheckoutSessionsOutput,
  error: PostCheckoutSessionsError,
};
/**
 * The GetCheckoutSessionsSessionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCheckoutSessionsSessionOperation: StripeOperation & {
  readonly input: typeof GetCheckoutSessionsSessionInput;
  readonly output: typeof GetCheckoutSessionsSessionOutput;
  readonly error: typeof GetCheckoutSessionsSessionError;
} = {
  name: "GetCheckoutSessionsSession",
  method: "GET",
  path: "/v1/checkout/sessions/{session}",
  pathParameters: ["session"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCheckoutSessionsSessionInput,
  output: GetCheckoutSessionsSessionOutput,
  error: GetCheckoutSessionsSessionError,
};
/**
 * The PostCheckoutSessionsSessionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCheckoutSessionsSessionOperation: StripeOperation & {
  readonly input: typeof PostCheckoutSessionsSessionInput;
  readonly output: typeof PostCheckoutSessionsSessionOutput;
  readonly error: typeof PostCheckoutSessionsSessionError;
} = {
  name: "PostCheckoutSessionsSession",
  method: "POST",
  path: "/v1/checkout/sessions/{session}",
  pathParameters: ["session"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCheckoutSessionsSessionInput,
  output: PostCheckoutSessionsSessionOutput,
  error: PostCheckoutSessionsSessionError,
};
/**
 * The PostCheckoutSessionsSessionExpireOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCheckoutSessionsSessionExpireOperation: StripeOperation & {
  readonly input: typeof PostCheckoutSessionsSessionExpireInput;
  readonly output: typeof PostCheckoutSessionsSessionExpireOutput;
  readonly error: typeof PostCheckoutSessionsSessionExpireError;
} = {
  name: "PostCheckoutSessionsSessionExpire",
  method: "POST",
  path: "/v1/checkout/sessions/{session}/expire",
  pathParameters: ["session"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCheckoutSessionsSessionExpireInput,
  output: PostCheckoutSessionsSessionExpireOutput,
  error: PostCheckoutSessionsSessionExpireError,
};
/**
 * The GetCheckoutSessionsSessionLineItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCheckoutSessionsSessionLineItemsOperation: StripeOperation & {
  readonly input: typeof GetCheckoutSessionsSessionLineItemsInput;
  readonly output: typeof GetCheckoutSessionsSessionLineItemsOutput;
  readonly error: typeof GetCheckoutSessionsSessionLineItemsError;
} = {
  name: "GetCheckoutSessionsSessionLineItems",
  method: "GET",
  path: "/v1/checkout/sessions/{session}/line_items",
  pathParameters: ["session"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCheckoutSessionsSessionLineItemsInput,
  output: GetCheckoutSessionsSessionLineItemsOutput,
  error: GetCheckoutSessionsSessionLineItemsError,
};
/**
 * The makeCheckoutSessionsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCheckoutSessionsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetCheckoutSessions function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetCheckoutSessions = Effect.fn(
      "checkoutSessions.GetCheckoutSessions",
    )(function* (input: GetCheckoutSessionsInput) {
      const response: GetCheckoutSessionsOutput = yield* client.invoke(
        GetCheckoutSessionsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostCheckoutSessions function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostCheckoutSessions = Effect.fn(
      "checkoutSessions.PostCheckoutSessions",
    )(function* (input: PostCheckoutSessionsInput) {
      const response: PostCheckoutSessionsOutput = yield* client.invoke(
        PostCheckoutSessionsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetCheckoutSessionsSession function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetCheckoutSessionsSession = Effect.fn(
      "checkoutSessions.GetCheckoutSessionsSession",
    )(function* (input: GetCheckoutSessionsSessionInput) {
      const response: GetCheckoutSessionsSessionOutput = yield* client.invoke(
        GetCheckoutSessionsSessionOperation,
        input,
      );
      return response;
    });
    /**
     * The PostCheckoutSessionsSession function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostCheckoutSessionsSession = Effect.fn(
      "checkoutSessions.PostCheckoutSessionsSession",
    )(function* (input: PostCheckoutSessionsSessionInput) {
      const response: PostCheckoutSessionsSessionOutput = yield* client.invoke(
        PostCheckoutSessionsSessionOperation,
        input,
      );
      return response;
    });
    /**
     * The PostCheckoutSessionsSessionExpire function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostCheckoutSessionsSessionExpire = Effect.fn(
      "checkoutSessions.PostCheckoutSessionsSessionExpire",
    )(function* (input: PostCheckoutSessionsSessionExpireInput) {
      const response: PostCheckoutSessionsSessionExpireOutput =
        yield* client.invoke(PostCheckoutSessionsSessionExpireOperation, input);
      return response;
    });
    /**
     * The GetCheckoutSessionsSessionLineItems function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetCheckoutSessionsSessionLineItems = Effect.fn(
      "checkoutSessions.GetCheckoutSessionsSessionLineItems",
    )(function* (input: GetCheckoutSessionsSessionLineItemsInput) {
      const response: GetCheckoutSessionsSessionLineItemsOutput =
        yield* client.invoke(
          GetCheckoutSessionsSessionLineItemsOperation,
          input,
        );
      return response;
    });
    return {
      GetCheckoutSessions,
      PostCheckoutSessions,
      GetCheckoutSessionsSession,
      PostCheckoutSessionsSession,
      PostCheckoutSessionsSessionExpire,
      GetCheckoutSessionsSessionLineItems,
    };
  },
);
