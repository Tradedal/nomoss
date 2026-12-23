// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaccount } from "./accounts.js";
import { Stripetax_id } from "./catalog.js";
import {
  Stripeaddress,
  Stripeapplication,
  Stripeconnect_account_reference,
  Stripecoupon,
  Stripedeleted_application,
  Stripedeleted_tax_id,
  Stripeitem,
  Stripeline_items_discount_amount,
  Stripeline_items_tax_amount,
  Stripepromotion_code,
  Stripeshipping_rate,
  Stripesmor_resource_managed_payments,
} from "./common.js";
import {
  Stripeinvoice_setting_checkout_rendering_options,
  Stripeinvoice_setting_custom_field,
} from "./invoices.js";
import { Stripepayment_intent_amount_details_line_item } from "./paymentIntents.js";
import {
  Stripepayment_method_details_ach_credit_transfer,
  Stripepayment_method_details_ach_debit,
  Stripepayment_method_details_card_installments_plan,
  Stripepayment_method_details_card_present,
  Stripepayment_method_details_crypto,
  Stripepayment_method_details_customer_balance,
  Stripepayment_method_details_fpx,
  Stripepayment_method_details_grabpay,
  Stripepayment_method_details_interac_present,
  Stripepayment_method_details_kr_card,
  Stripepayment_method_details_payment_record_acss_debit,
  Stripepayment_method_details_payment_record_affirm,
  Stripepayment_method_details_payment_record_afterpay_clearpay,
  Stripepayment_method_details_payment_record_alipay,
  Stripepayment_method_details_payment_record_alma,
  Stripepayment_method_details_payment_record_amazon_pay,
  Stripepayment_method_details_payment_record_au_becs_debit,
  Stripepayment_method_details_payment_record_bacs_debit,
  Stripepayment_method_details_payment_record_bancontact,
  Stripepayment_method_details_payment_record_billie,
  Stripepayment_method_details_payment_record_bizum,
  Stripepayment_method_details_payment_record_blik,
  Stripepayment_method_details_payment_record_boleto,
  Stripepayment_method_details_payment_record_cashapp,
  Stripepayment_method_details_payment_record_eps,
  Stripepayment_method_details_payment_record_giropay,
  Stripepayment_method_details_payment_record_ideal,
  Stripepayment_method_details_payment_record_kakao_pay,
  Stripepayment_method_details_payment_record_klarna,
  Stripepayment_method_details_payment_record_konbini,
  Stripepayment_method_details_payment_record_link,
  Stripepayment_method_details_payment_record_mb_way,
  Stripepayment_method_details_payment_record_mobilepay,
  Stripepayment_method_details_payment_record_momo,
  Stripepayment_method_details_payment_record_multibanco,
  Stripepayment_method_details_payment_record_naver_pay,
  Stripepayment_method_details_payment_record_nz_bank_account,
  Stripepayment_method_details_payment_record_oxxo,
  Stripepayment_method_details_payment_record_p24,
  Stripepayment_method_details_payment_record_pay_by_bank,
  Stripepayment_method_details_payment_record_payco,
  Stripepayment_method_details_payment_record_paynow,
  Stripepayment_method_details_payment_record_paypay,
  Stripepayment_method_details_payment_record_payto,
  Stripepayment_method_details_payment_record_pix,
  Stripepayment_method_details_payment_record_promptpay,
  Stripepayment_method_details_payment_record_revolut_pay,
  Stripepayment_method_details_payment_record_samsung_pay,
  Stripepayment_method_details_payment_record_satispay,
  Stripepayment_method_details_payment_record_scalapay,
  Stripepayment_method_details_payment_record_sepa_debit,
  Stripepayment_method_details_payment_record_sequra,
  Stripepayment_method_details_payment_record_sofort,
  Stripepayment_method_details_payment_record_sunbit,
  Stripepayment_method_details_payment_record_swish,
  Stripepayment_method_details_payment_record_twint,
  Stripepayment_method_details_payment_record_upi,
  Stripepayment_method_details_payment_record_us_bank_account,
  Stripepayment_method_details_payment_record_wechat_pay,
  Stripepayment_method_details_payment_record_wero,
  Stripepayment_method_details_payment_record_zip,
  Stripepayment_method_details_paypal,
  Stripepayment_method_details_stripe_account,
  Stripepayment_method_details_wechat,
} from "./paymentMethodDetails.js";
import { Stripebank_account, Stripecard } from "./paymentSources.js";
import { Stripesource } from "./sources.js";
import { Stripesubscriptions_trials_resource_trial_settings } from "./subscriptions.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripepayment_flows_payment_intent_presentment_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        presentment_amount: Schema.Number.annotate({
          description:
            "Amount intended to be collected by this payment, denominated in `presentment_currency`.",
        }).check(Schema.isInt()),
        presentment_currency: Schema.String.annotate({
          description: "Currency presented to the customer during payment.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_flows_payment_intent_presentment_details",
      title: "PaymentFlowsPaymentIntentPresentmentDetails",
      description: "",
    }),
  );
export type Stripepayment_flows_payment_intent_presentment_details =
  typeof Stripepayment_flows_payment_intent_presentment_details.Type;
export const Stripepayment_pages_checkout_session_adaptive_pricing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "If enabled, Adaptive Pricing is available on [eligible sessions](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted#restrictions).",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_adaptive_pricing",
      title: "PaymentPagesCheckoutSessionAdaptivePricing",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_adaptive_pricing =
  typeof Stripepayment_pages_checkout_session_adaptive_pricing.Type;
export const Stripepayment_pages_checkout_session_consent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        promotions: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("opt_in"),
              Schema.Literal("opt_out"),
            ]).annotate({
              description:
                "If `opt_in`, the customer consents to receiving promotional communications\nfrom the merchant about this Checkout Session.",
            }),
            Schema.Null,
          ]),
        ),
        terms_of_service: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("accepted").annotate({
              description:
                "If `accepted`, the customer in this Checkout Session has agreed to the merchant's terms of service.",
            }),
            Schema.Null,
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
      identifier: "Stripepayment_pages_checkout_session_consent",
      title: "PaymentPagesCheckoutSessionConsent",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_consent =
  typeof Stripepayment_pages_checkout_session_consent.Type;
export const Stripepayment_pages_checkout_session_currency_conversion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_subtotal: Schema.Number.annotate({
          description:
            "Total of all items in source currency before discounts or taxes are applied.",
        }).check(Schema.isInt()),
        amount_total: Schema.Number.annotate({
          description:
            "Total of all items in source currency after discounts and taxes are applied.",
        }).check(Schema.isInt()),
        fx_rate: Schema.String.annotate({
          description:
            "Exchange rate used to convert source currency amounts to customer currency amounts",
          format: "decimal",
        }),
        source_currency: Schema.String.annotate({
          description:
            "Creation currency of the CheckoutSession before localization",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_currency_conversion",
      title: "PaymentPagesCheckoutSessionCurrencyConversion",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_currency_conversion =
  typeof Stripepayment_pages_checkout_session_currency_conversion.Type;
export const Stripepayment_pages_checkout_session_managed_payments =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_managed_payments",
      title: "PaymentPagesCheckoutSessionManagedPayments",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_managed_payments =
  typeof Stripepayment_pages_checkout_session_managed_payments.Type;
export const Stripepayment_pages_checkout_session_permissions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        update_shipping_details: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("client_only"),
              Schema.Literal("server_only"),
            ]).annotate({
              description:
                "Determines which entity is allowed to update the shipping details.\n\nDefault is `client_only`. Stripe Checkout client will automatically update the shipping details. If set to `server_only`, only your server is allowed to update the shipping details.\n\nThis parameter is only supported when `ui_mode=elements`.",
            }),
            Schema.Null,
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
      identifier: "Stripepayment_pages_checkout_session_permissions",
      title: "PaymentPagesCheckoutSessionPermissions",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_permissions =
  typeof Stripepayment_pages_checkout_session_permissions.Type;
export const Stripepayment_pages_checkout_session_phone_number_collection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether phone number collection is enabled for the session",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_pages_checkout_session_phone_number_collection",
      title: "PaymentPagesCheckoutSessionPhoneNumberCollection",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_phone_number_collection =
  typeof Stripepayment_pages_checkout_session_phone_number_collection.Type;
export const Stripepayment_pages_checkout_session_saved_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allow_redisplay_filters: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ).annotate({
              description:
                "Uses the `allow_redisplay` value of each saved payment method to filter the set presented to a returning customer. By default, only saved payment methods with \u2019allow_redisplay: \u2018always\u2019 are shown in Checkout.",
            }),
            Schema.Null,
          ]),
        ),
        payment_method_remove: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
            ]).annotate({
              description:
                "Enable customers to choose if they wish to remove their saved payment methods. Disabled by default.",
            }),
            Schema.Null,
          ]),
        ),
        payment_method_save: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("disabled"),
              Schema.Literal("enabled"),
            ]).annotate({
              description:
                "Enable customers to choose if they wish to save their payment method for future use. Disabled by default.",
            }),
            Schema.Null,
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
      identifier:
        "Stripepayment_pages_checkout_session_saved_payment_method_options",
      title: "PaymentPagesCheckoutSessionSavedPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_saved_payment_method_options =
  typeof Stripepayment_pages_checkout_session_saved_payment_method_options.Type;
export const Stripepayment_pages_checkout_session_shipping_address_collection =
  /* @__PURE__ */ initializeSchema(() =>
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
        ).annotate({
          description:
            "An array of two-letter ISO country codes representing which countries Checkout should provide as options for\nshipping locations. Unsupported country codes: `AS, CX, CC, CU, HM, IR, KP, MH, FM, NF, MP, PW, SY, UM, VI`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_pages_checkout_session_shipping_address_collection",
      title: "PaymentPagesCheckoutSessionShippingAddressCollection",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_shipping_address_collection =
  typeof Stripepayment_pages_checkout_session_shipping_address_collection.Type;
export const Stripepayment_pages_checkout_session_tax_id_collection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether tax ID collection is enabled for the session",
        }),
        required: Schema.Union([
          Schema.Literal("if_supported"),
          Schema.Literal("never"),
        ]).annotate({
          description:
            "Indicates whether a tax ID is required on the payment page",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_tax_id_collection",
      title: "PaymentPagesCheckoutSessionTaxIDCollection",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_tax_id_collection =
  typeof Stripepayment_pages_checkout_session_tax_id_collection.Type;
export const Stripepayment_flows_private_payment_methods_alipay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_flows_private_payment_methods_alipay",
      title: "PaymentFlowsPrivatePaymentMethodsAlipay",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_alipay =
  typeof Stripepayment_flows_private_payment_methods_alipay.Type;
export const Stripepayment_flows_automatic_payment_methods_payment_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allow_redirects: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("always"),
            Schema.Literal("never"),
          ]).annotate({
            description:
              "Controls whether this PaymentIntent will accept redirect-based payment methods.\n\nRedirect-based payment methods may require your customer to be redirected to a payment method's app or site for authentication or additional steps. To [confirm](https://docs.stripe.com/api/payment_intents/confirm) this PaymentIntent, you may be required to provide a `return_url` to redirect customers back to your site after they authenticate or complete the payment.",
          }),
        ),
        enabled: Schema.Boolean.annotate({
          description: "Automatically calculates compatible payment methods",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_automatic_payment_methods_payment_intent",
      title: "PaymentFlowsAutomaticPaymentMethodsPaymentIntent",
      description: "",
    }),
  );
export type Stripepayment_flows_automatic_payment_methods_payment_intent =
  typeof Stripepayment_flows_automatic_payment_methods_payment_intent.Type;
export const Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        total_tax_amount: Schema.Number.annotate({
          description:
            "The total amount of tax on a single line item represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L3 rates. An integer greater than or equal to 0.\n\nThis field is mutually exclusive with the `amount_details[tax][total_tax_amount]` field.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax",
      title:
        "PaymentFlowsAmountDetailsResourceLineItemsListResourceLineItemResourceTax",
      description: "",
    }),
  );
export type Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax =
  typeof Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_tax.Type;
export const Stripepayment_links_resource_payment_intent_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("automatic_async"),
              Schema.Literal("manual"),
            ]).annotate({
              description:
                "Indicates when the funds will be captured from the customer's account.",
            }),
            Schema.Null,
          ]),
        ),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An arbitrary string attached to the object. Often useful for displaying to users.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        metadata: Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on [Payment Intents](https://docs.stripe.com/api/payment_intents) generated from this payment link.",
        }),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("off_session"),
              Schema.Literal("on_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with the payment method collected during checkout.",
            }),
            Schema.Null,
          ]),
        ),
        statement_descriptor: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "For a non-card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        statement_descriptor_suffix: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "For a card payment, information about the charge that appears on the customer's statement when this payment succeeds in creating a charge. Concatenated with the account's statement descriptor prefix to form the complete statement descriptor.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transfer_group: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A string that identifies the resulting payment as part of a group. See the PaymentIntents [use case for connected accounts](https://docs.stripe.com/connect/separate-charges-and-transfers) for details.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_links_resource_payment_intent_data",
      title: "PaymentLinksResourcePaymentIntentData",
      description: "",
    }),
  );
export type Stripepayment_links_resource_payment_intent_data =
  typeof Stripepayment_links_resource_payment_intent_data.Type;
export const Stripepayment_links_resource_phone_number_collection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "If `true`, a phone number will be collected during checkout.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_phone_number_collection",
      title: "PaymentLinksResourcePhoneNumberCollection",
      description: "",
    }),
  );
export type Stripepayment_links_resource_phone_number_collection =
  typeof Stripepayment_links_resource_phone_number_collection.Type;
export const Stripepayment_links_resource_shipping_address_collection =
  /* @__PURE__ */ initializeSchema(() =>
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
        ).annotate({
          description:
            "An array of two-letter ISO country codes representing which countries Checkout should provide as options for shipping locations. Unsupported country codes: `AS, CX, CC, CU, HM, IR, KP, MH, FM, NF, MP, PW, SD, SY, UM, VI`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_shipping_address_collection",
      title: "PaymentLinksResourceShippingAddressCollection",
      description: "",
    }),
  );
export type Stripepayment_links_resource_shipping_address_collection =
  typeof Stripepayment_links_resource_shipping_address_collection.Type;
export const Stripepayment_links_resource_tax_id_collection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether tax ID collection is enabled for the session.",
        }),
        required: Schema.Union([
          Schema.Literal("if_supported"),
          Schema.Literal("never"),
        ]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_tax_id_collection",
      title: "PaymentLinksResourceTaxIdCollection",
      description: "",
    }),
  );
export type Stripepayment_links_resource_tax_id_collection =
  typeof Stripepayment_links_resource_tax_id_collection.Type;
export const Stripepayment_flows_automatic_payment_methods_setup_intent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allow_redirects: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("always"),
            Schema.Literal("never"),
          ]).annotate({
            description:
              "Controls whether this SetupIntent will accept redirect-based payment methods.\n\nRedirect-based payment methods may require your customer to be redirected to a payment method's app or site for authentication or additional steps. To [confirm](https://docs.stripe.com/api/setup_intents/confirm) this SetupIntent, you may be required to provide a `return_url` to redirect customers back to your site after they authenticate or complete the setup.",
          }),
        ),
        enabled: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description:
                "Automatically calculates compatible payment methods",
            }),
            Schema.Null,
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
      identifier: "Stripepayment_flows_automatic_payment_methods_setup_intent",
      title: "PaymentFlowsAutomaticPaymentMethodsSetupIntent",
      description: "",
    }),
  );
export type Stripepayment_flows_automatic_payment_methods_setup_intent =
  typeof Stripepayment_flows_automatic_payment_methods_setup_intent.Type;
export const Stripepayment_pages_checkout_session_after_expiration_recovery =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        allow_promotion_codes: Schema.Boolean.annotate({
          description:
            "Enables user redeemable promotion codes on the recovered Checkout Sessions. Defaults to `false`",
        }),
        enabled: Schema.Boolean.annotate({
          description:
            "If `true`, a recovery url will be generated to recover this Checkout Session if it\nexpires before a transaction is completed. It will be attached to the\nCheckout Session object upon expiration.",
        }),
        expires_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The timestamp at which the recovery URL will expire.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        url: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "URL that creates a new Checkout Session when clicked that is a copy of this expired Checkout Session",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayment_pages_checkout_session_after_expiration_recovery",
      title: "PaymentPagesCheckoutSessionAfterExpirationRecovery",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_after_expiration_recovery =
  typeof Stripepayment_pages_checkout_session_after_expiration_recovery.Type;
export const Stripepayment_pages_checkout_session_branding_settings_icon =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of a [File upload](https://stripe.com/docs/api/files) representing the icon. Purpose must be `business_icon`. Required if `type` is `file` and disallowed otherwise.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        type: Schema.Union([
          Schema.Literal("file"),
          Schema.Literal("url"),
        ]).annotate({
          description:
            "The type of image for the icon. Must be one of `file` or `url`.",
        }),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: "The URL of the image. Present when `type` is `url`.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_branding_settings_icon",
      title: "PaymentPagesCheckoutSessionBrandingSettingsIcon",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_branding_settings_icon =
  typeof Stripepayment_pages_checkout_session_branding_settings_icon.Type;
export const Stripepayment_pages_checkout_session_branding_settings_logo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of a [File upload](https://stripe.com/docs/api/files) representing the logo. Purpose must be `business_logo`. Required if `type` is `file` and disallowed otherwise.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        type: Schema.Union([
          Schema.Literal("file"),
          Schema.Literal("url"),
        ]).annotate({
          description:
            "The type of image for the logo. Must be one of `file` or `url`.",
        }),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: "The URL of the image. Present when `type` is `url`.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_branding_settings_logo",
      title: "PaymentPagesCheckoutSessionBrandingSettingsLogo",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_branding_settings_logo =
  typeof Stripepayment_pages_checkout_session_branding_settings_logo.Type;
export const Stripepayment_pages_checkout_session_payment_method_reuse_agreement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        position: Schema.Union([
          Schema.Literal("auto"),
          Schema.Literal("hidden"),
        ]).annotate({
          description:
            "Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used.\n\nWhen set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_pages_checkout_session_payment_method_reuse_agreement",
      title: "PaymentPagesCheckoutSessionPaymentMethodReuseAgreement",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_payment_method_reuse_agreement =
  typeof Stripepayment_pages_checkout_session_payment_method_reuse_agreement.Type;
export const Stripepayment_pages_checkout_session_custom_fields_label =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        custom: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Custom text for the label, displayed to the customer. Up to 100 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        type: Schema.Literal("custom").annotate({
          description: "The type of the label.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_custom_fields_label",
      title: "PaymentPagesCheckoutSessionCustomFieldsLabel",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_custom_fields_label =
  typeof Stripepayment_pages_checkout_session_custom_fields_label.Type;
export const Stripepayment_pages_checkout_session_custom_fields_numeric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        default_value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The value that pre-fills the field on the payment page.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        maximum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum character length constraint for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum character length requirement for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The value entered by the customer, containing only digits.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_pages_checkout_session_custom_fields_numeric",
      title: "PaymentPagesCheckoutSessionCustomFieldsNumeric",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_custom_fields_numeric =
  typeof Stripepayment_pages_checkout_session_custom_fields_numeric.Type;
export const Stripepayment_pages_checkout_session_custom_fields_text =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        default_value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The value that pre-fills the field on the payment page.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        maximum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum character length constraint for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum character length requirement for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The value entered by the customer.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_pages_checkout_session_custom_fields_text",
      title: "PaymentPagesCheckoutSessionCustomFieldsText",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_custom_fields_text =
  typeof Stripepayment_pages_checkout_session_custom_fields_text.Type;
export const Stripepayment_pages_checkout_session_custom_text_position =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.String.annotate({
          description: "Text can be up to 1200 characters in length.",
        }).check(Schema.isMaxCodePoints(1200)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_custom_text_position",
      title: "PaymentPagesCheckoutSessionCustomTextPosition",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_custom_text_position =
  typeof Stripepayment_pages_checkout_session_custom_text_position.Type;
export const Stripepayment_pages_checkout_session_tax_id =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("ad_nrt"),
          Schema.Literal("ae_trn"),
          Schema.Literal("al_tin"),
          Schema.Literal("am_tin"),
          Schema.Literal("ao_tin"),
          Schema.Literal("ar_cuit"),
          Schema.Literal("au_abn"),
          Schema.Literal("au_acn"),
          Schema.Literal("au_arn"),
          Schema.Literal("au_wpn"),
          Schema.Literal("aw_tin"),
          Schema.Literal("az_tin"),
          Schema.Literal("ba_tin"),
          Schema.Literal("bb_tin"),
          Schema.Literal("bd_bin"),
          Schema.Literal("bf_ifu"),
          Schema.Literal("bg_uic"),
          Schema.Literal("bh_vat"),
          Schema.Literal("bj_ifu"),
          Schema.Literal("bo_tin"),
          Schema.Literal("br_cnpj"),
          Schema.Literal("br_cpf"),
          Schema.Literal("bs_tin"),
          Schema.Literal("bw_vat"),
          Schema.Literal("by_tin"),
          Schema.Literal("ca_bn"),
          Schema.Literal("ca_gst_hst"),
          Schema.Literal("ca_pst_bc"),
          Schema.Literal("ca_pst_mb"),
          Schema.Literal("ca_pst_sk"),
          Schema.Literal("ca_qst"),
          Schema.Literal("cd_nif"),
          Schema.Literal("ch_uid"),
          Schema.Literal("ch_vat"),
          Schema.Literal("ci_vat"),
          Schema.Literal("cl_tin"),
          Schema.Literal("cm_niu"),
          Schema.Literal("cn_tin"),
          Schema.Literal("co_nit"),
          Schema.Literal("cr_tin"),
          Schema.Literal("cv_nif"),
          Schema.Literal("cz_dic"),
          Schema.Literal("de_stn"),
          Schema.Literal("do_rcn"),
          Schema.Literal("ec_ruc"),
          Schema.Literal("eg_tin"),
          Schema.Literal("es_cif"),
          Schema.Literal("et_tin"),
          Schema.Literal("eu_oss_vat"),
          Schema.Literal("eu_vat"),
          Schema.Literal("fo_vat"),
          Schema.Literal("fr_siren"),
          Schema.Literal("fr_siret"),
          Schema.Literal("fr_spi"),
          Schema.Literal("gb_vat"),
          Schema.Literal("ge_vat"),
          Schema.Literal("gh_tin"),
          Schema.Literal("gi_tin"),
          Schema.Literal("gn_nif"),
          Schema.Literal("hk_br"),
          Schema.Literal("hr_oib"),
          Schema.Literal("hu_tin"),
          Schema.Literal("ic_nif"),
          Schema.Literal("id_npwp"),
          Schema.Literal("il_vat"),
          Schema.Literal("in_gst"),
          Schema.Literal("is_kt"),
          Schema.Literal("is_vat"),
          Schema.Literal("it_cf"),
          Schema.Literal("jp_cn"),
          Schema.Literal("jp_rn"),
          Schema.Literal("jp_trn"),
          Schema.Literal("ke_pin"),
          Schema.Literal("kg_tin"),
          Schema.Literal("kh_tin"),
          Schema.Literal("kr_brn"),
          Schema.Literal("kz_bin"),
          Schema.Literal("la_tin"),
          Schema.Literal("li_uid"),
          Schema.Literal("li_vat"),
          Schema.Literal("lk_vat"),
          Schema.Literal("ma_vat"),
          Schema.Literal("md_cf"),
          Schema.Literal("md_vat"),
          Schema.Literal("me_pib"),
          Schema.Literal("mk_vat"),
          Schema.Literal("mr_nif"),
          Schema.Literal("mu_vat"),
          Schema.Literal("mx_rfc"),
          Schema.Literal("my_frp"),
          Schema.Literal("my_itn"),
          Schema.Literal("my_sst"),
          Schema.Literal("mz_nuit"),
          Schema.Literal("ng_tin"),
          Schema.Literal("no_vat"),
          Schema.Literal("no_voec"),
          Schema.Literal("np_pan"),
          Schema.Literal("nz_bn"),
          Schema.Literal("nz_gst"),
          Schema.Literal("om_vat"),
          Schema.Literal("pe_ruc"),
          Schema.Literal("ph_tin"),
          Schema.Literal("pl_nip"),
          Schema.Literal("pt_nif"),
          Schema.Literal("py_ruc"),
          Schema.Literal("ro_tin"),
          Schema.Literal("rs_pib"),
          Schema.Literal("ru_inn"),
          Schema.Literal("ru_kpp"),
          Schema.Literal("sa_vat"),
          Schema.Literal("sg_gst"),
          Schema.Literal("sg_uen"),
          Schema.Literal("si_tin"),
          Schema.Literal("sm_coe"),
          Schema.Literal("sn_ninea"),
          Schema.Literal("sr_fin"),
          Schema.Literal("sv_nit"),
          Schema.Literal("th_vat"),
          Schema.Literal("tj_tin"),
          Schema.Literal("tr_tin"),
          Schema.Literal("tt_bir"),
          Schema.Literal("tt_vat"),
          Schema.Literal("tw_vat"),
          Schema.Literal("tz_vat"),
          Schema.Literal("ua_vat"),
          Schema.Literal("ug_tin"),
          Schema.Literal("unknown"),
          Schema.Literal("us_ein"),
          Schema.Literal("uy_ruc"),
          Schema.Literal("uz_tin"),
          Schema.Literal("uz_vat"),
          Schema.Literal("ve_rif"),
          Schema.Literal("vn_tin"),
          Schema.Literal("za_vat"),
          Schema.Literal("zm_tin"),
          Schema.Literal("zw_tin"),
        ]).annotate({
          description:
            "The type of the tax ID, one of `ad_nrt`, `ar_cuit`, `eu_vat`, `bo_tin`, `br_cnpj`, `br_cpf`, `cn_tin`, `co_nit`, `cr_tin`, `do_rcn`, `ec_ruc`, `eu_oss_vat`, `hr_oib`, `pe_ruc`, `ro_tin`, `rs_pib`, `sv_nit`, `uy_ruc`, `ve_rif`, `vn_tin`, `gb_vat`, `nz_gst`, `au_abn`, `au_arn`, `in_gst`, `no_vat`, `no_voec`, `za_vat`, `ch_vat`, `mx_rfc`, `sg_uen`, `ru_inn`, `ru_kpp`, `ca_bn`, `hk_br`, `es_cif`, `pl_nip`, `it_cf`, `fo_vat`, `gi_tin`, `py_ruc`, `tw_vat`, `th_vat`, `jp_cn`, `jp_rn`, `jp_trn`, `li_uid`, `li_vat`, `lk_vat`, `my_itn`, `us_ein`, `kr_brn`, `ca_qst`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `my_sst`, `sg_gst`, `ae_trn`, `cl_tin`, `sa_vat`, `id_npwp`, `my_frp`, `il_vat`, `ge_vat`, `ua_vat`, `is_vat`, `bg_uic`, `hu_tin`, `si_tin`, `ke_pin`, `tr_tin`, `eg_tin`, `ph_tin`, `al_tin`, `bh_vat`, `kz_bin`, `ng_tin`, `om_vat`, `de_stn`, `ch_uid`, `tz_vat`, `uz_vat`, `uz_tin`, `md_vat`, `ma_vat`, `by_tin`, `ao_tin`, `bs_tin`, `bb_tin`, `cd_nif`, `mr_nif`, `me_pib`, `zw_tin`, `ba_tin`, `gn_nif`, `mk_vat`, `sr_fin`, `sn_ninea`, `am_tin`, `np_pan`, `tj_tin`, `ug_tin`, `zm_tin`, `kh_tin`, `aw_tin`, `az_tin`, `bd_bin`, `au_acn`, `nz_bn`, `pt_nif`, `cz_dic`, `fr_siret`, `fr_siren`, `fr_spi`, `sm_coe`, `tt_vat`, `tt_bir`, `mu_vat`, `mz_nuit`, `au_wpn`, `md_cf`, `is_kt`, `bj_ifu`, `et_tin`, `kg_tin`, `la_tin`, `cm_niu`, `cv_nif`, `bf_ifu`, `ic_nif`, `gh_tin`, `bw_vat`, `ci_vat`, or `unknown`",
        }),
        value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The value of the tax ID.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_pages_checkout_session_tax_id",
      title: "PaymentPagesCheckoutSessionTaxID",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_tax_id =
  typeof Stripepayment_pages_checkout_session_tax_id.Type;
export const Stripepayment_pages_checkout_session_business_name =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether business name collection is enabled for the session",
        }),
        optional: Schema.Boolean.annotate({
          description:
            "Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_business_name",
      title: "PaymentPagesCheckoutSessionBusinessName",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_business_name =
  typeof Stripepayment_pages_checkout_session_business_name.Type;
export const Stripepayment_pages_checkout_session_individual_name =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether individual name collection is enabled for the session",
        }),
        optional: Schema.Boolean.annotate({
          description:
            "Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_individual_name",
      title: "PaymentPagesCheckoutSessionIndividualName",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_individual_name =
  typeof Stripepayment_pages_checkout_session_individual_name.Type;
export const Stripepayment_pages_checkout_session_optional_item_adjustable_quantity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Set to true if the quantity can be adjusted to any non-negative integer.",
        }),
        maximum: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum quantity of this item the customer can purchase. By default this value is 99. You can specify a value up to 999999.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier:
        "Stripepayment_pages_checkout_session_optional_item_adjustable_quantity",
      title: "PaymentPagesCheckoutSessionOptionalItemAdjustableQuantity",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_optional_item_adjustable_quantity =
  typeof Stripepayment_pages_checkout_session_optional_item_adjustable_quantity.Type;
export const Stripepayment_flows_private_payment_methods_card_present_common_wallet =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("apple_pay"),
          Schema.Literal("google_pay"),
          Schema.Literal("samsung_pay"),
          Schema.Literal("unknown"),
        ]).annotate({
          description:
            "The type of mobile wallet, one of `apple_pay`, `google_pay`, `samsung_pay`, or `unknown`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_card_present_common_wallet",
      title: "PaymentFlowsPrivatePaymentMethodsCardPresentCommonWallet",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_present_common_wallet =
  typeof Stripepayment_flows_private_payment_methods_card_present_common_wallet.Type;
export const Stripepayment_flows_private_payment_methods_klarna_dob =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The day of birth, between 1 and 31.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The month of birth, between 1 and 12.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The four-digit year of birth.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier: "Stripepayment_flows_private_payment_methods_klarna_dob",
      title: "PaymentFlowsPrivatePaymentMethodsKlarnaDOB",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_klarna_dob =
  typeof Stripepayment_flows_private_payment_methods_klarna_dob.Type;
export const Stripepayment_flows_amount_details_resource_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("amount_details_amount_mismatch"),
              Schema.Literal(
                "amount_details_tax_shipping_discount_greater_than_amount",
              ),
            ]).annotate({
              description:
                "The code of the error that occurred when validating the current amount details.",
            }),
            Schema.Null,
          ]),
        ),
        message: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "A message providing more details about the error.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_flows_amount_details_resource_error",
      title: "PaymentFlowsAmountDetailsResourceError",
      description: "",
    }),
  );
export type Stripepayment_flows_amount_details_resource_error =
  typeof Stripepayment_flows_amount_details_resource_error.Type;
export const Stripepayment_flows_amount_details_resource_shipping =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "If a physical good is being shipped, the cost of shipping represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than or equal to 0.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        from_postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If a physical good is being shipped, the postal code of where it is being shipped from. At most 10 alphanumeric characters long, hyphens and spaces are allowed.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        to_postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If a physical good is being shipped, the postal code of where it is being shipped to. At most 10 alphanumeric characters long, hyphens and spaces are allowed.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayment_flows_amount_details_resource_shipping",
      title: "PaymentFlowsAmountDetailsResourceShipping",
      description: "",
    }),
  );
export type Stripepayment_flows_amount_details_resource_shipping =
  typeof Stripepayment_flows_amount_details_resource_shipping.Type;
export const Stripepayment_flows_amount_details_resource_tax =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        total_tax_amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The total amount of tax on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Required for L2 rates. An integer greater than or equal to 0.\n\nThis field is mutually exclusive with the `amount_details[line_items][#][tax][total_tax_amount]` field.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier: "Stripepayment_flows_amount_details_resource_tax",
      title: "PaymentFlowsAmountDetailsResourceTax",
      description: "",
    }),
  );
export type Stripepayment_flows_amount_details_resource_tax =
  typeof Stripepayment_flows_amount_details_resource_tax.Type;
export const Stripepayment_flows_amount_details_client_resource_tip =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Portion of the amount that corresponds to a tip.",
          }).check(Schema.isInt()),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_flows_amount_details_client_resource_tip",
      title: "PaymentFlowsAmountDetailsClientResourceTip",
      description: "",
    }),
  );
export type Stripepayment_flows_amount_details_client_resource_tip =
  typeof Stripepayment_flows_amount_details_client_resource_tip.Type;
export const Stripepayment_flows_private_payment_methods_kakao_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier:
        "Stripepayment_flows_private_payment_methods_kakao_pay_payment_method_options",
      title: "PaymentFlowsPrivatePaymentMethodsKakaoPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_kakao_pay_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_kakao_pay_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_naver_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier:
        "Stripepayment_flows_private_payment_methods_naver_pay_payment_method_options",
      title: "PaymentFlowsPrivatePaymentMethodsNaverPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_naver_pay_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_naver_pay_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_payco_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier:
        "Stripepayment_flows_private_payment_methods_payco_payment_method_options",
      title: "PaymentFlowsPrivatePaymentMethodsPaycoPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_payco_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_payco_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_samsung_pay_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier:
        "Stripepayment_flows_private_payment_methods_samsung_pay_payment_method_options",
      title: "PaymentFlowsPrivatePaymentMethodsSamsungPayPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_samsung_pay_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_samsung_pay_payment_method_options.Type;
export const Stripepayments_primitives_payment_records_resource_amount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        currency: Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
        value: Schema.Number.annotate({
          description:
            "A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayments_primitives_payment_records_resource_amount",
      title: "Amount",
      description:
        "A representation of an amount of money, consisting of an amount and a currency.",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_amount =
  typeof Stripepayments_primitives_payment_records_resource_amount.Type;
export const Stripepayments_primitives_payment_records_resource_customer_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        customer: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "ID of the Stripe Customer associated with this payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        email: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The customer's email address.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The customer's name.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        phone: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The customer's phone number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_customer_details",
      title: "Customer Detail",
      description: "Information about the customer for this payment.",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_customer_details =
  typeof Stripepayments_primitives_payment_records_resource_customer_details.Type;
export const Stripepayment_data = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the destination payment. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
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
    identifier: "Stripepayment_data",
    title: "payment_data",
    description: "",
  }),
);
export type Stripepayment_data = typeof Stripepayment_data.Type;
export const Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        commodity_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardPaymentIntentAmountDetailsLineItemPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        commodity_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardPresentAmountDetailsLineItemPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        image_url: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(2048)),
            Schema.Null,
          ]),
        ),
        product_url: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(2048)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(255)),
            Schema.Null,
          ]),
        ),
        subscription_reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(2048)),
            Schema.Null,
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
      identifier:
        "Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options",
      title:
        "PaymentFlowsPrivatePaymentMethodsKlarnaPaymentIntentAmountDetailsLineItemPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options.Type;
export const Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("digital_goods"),
            Schema.Literal("donation"),
            Schema.Literal("physical_goods"),
          ]).annotate({ description: "Type of the line item." }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: "Description of the line item.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sold_by: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The Stripe account ID of the connected account that sells the item. This is only needed when using [Separate Charges and Transfers](https://docs.stripe.com/connect/separate-charges-and-transfers).",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options",
      title:
        "PaymentFlowsPrivatePaymentMethodsPaypalAmountDetailsLineItemPaymentMethodOptions",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options =
  typeof Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options.Type;
export const Stripepayment_links_resource_completion_behavior_confirmation_page =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        custom_message: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The custom message that is displayed to the customer after the purchase is complete.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayment_links_resource_completion_behavior_confirmation_page",
      title: "PaymentLinksResourceCompletionBehaviorConfirmationPage",
      description: "",
    }),
  );
export type Stripepayment_links_resource_completion_behavior_confirmation_page =
  typeof Stripepayment_links_resource_completion_behavior_confirmation_page.Type;
export const Stripepayment_links_resource_completion_behavior_redirect =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        url: Schema.String.annotate({
          description:
            "The URL the customer will be redirected to after the purchase is complete.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_completion_behavior_redirect",
      title: "PaymentLinksResourceCompletionBehaviorRedirect",
      description: "",
    }),
  );
export type Stripepayment_links_resource_completion_behavior_redirect =
  typeof Stripepayment_links_resource_completion_behavior_redirect.Type;
export const Stripepayment_links_resource_payment_method_reuse_agreement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        position: Schema.Union([
          Schema.Literal("auto"),
          Schema.Literal("hidden"),
        ]).annotate({
          description:
            "Determines the position and visibility of the payment method reuse agreement in the UI. When set to `auto`, Stripe's defaults will be used.\n\nWhen set to `hidden`, the payment method reuse agreement text will always be hidden in the UI.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_payment_method_reuse_agreement",
      title: "PaymentLinksResourcePaymentMethodReuseAgreement",
      description: "",
    }),
  );
export type Stripepayment_links_resource_payment_method_reuse_agreement =
  typeof Stripepayment_links_resource_payment_method_reuse_agreement.Type;
export const Stripepayment_links_resource_custom_fields_label =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        custom: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Custom text for the label, displayed to the customer. Up to 100 characters.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        type: Schema.Literal("custom").annotate({
          description: "The type of the label.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_custom_fields_label",
      title: "PaymentLinksResourceCustomFieldsLabel",
      description: "",
    }),
  );
export type Stripepayment_links_resource_custom_fields_label =
  typeof Stripepayment_links_resource_custom_fields_label.Type;
export const Stripepayment_links_resource_custom_fields_numeric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        default_value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The value that pre-fills the field on the payment page.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        maximum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum character length constraint for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum character length requirement for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier: "Stripepayment_links_resource_custom_fields_numeric",
      title: "PaymentLinksResourceCustomFieldsNumeric",
      description: "",
    }),
  );
export type Stripepayment_links_resource_custom_fields_numeric =
  typeof Stripepayment_links_resource_custom_fields_numeric.Type;
export const Stripepayment_links_resource_custom_fields_text =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        default_value: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The value that pre-fills the field on the payment page.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        maximum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum character length constraint for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum_length: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum character length requirement for the customer's input.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier: "Stripepayment_links_resource_custom_fields_text",
      title: "PaymentLinksResourceCustomFieldsText",
      description: "",
    }),
  );
export type Stripepayment_links_resource_custom_fields_text =
  typeof Stripepayment_links_resource_custom_fields_text.Type;
export const Stripepayment_links_resource_custom_text_position =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.String.annotate({
          description: "Text can be up to 1200 characters in length.",
        }).check(Schema.isMaxCodePoints(1200)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_custom_text_position",
      title: "PaymentLinksResourceCustomTextPosition",
      description: "",
    }),
  );
export type Stripepayment_links_resource_custom_text_position =
  typeof Stripepayment_links_resource_custom_text_position.Type;
export const Stripepayment_links_resource_business_name =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether business name collection is enabled for the payment link.",
        }),
        optional: Schema.Boolean.annotate({
          description:
            "Whether the customer is required to complete the field before checking out. Defaults to `false`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_business_name",
      title: "PaymentLinksResourceBusinessName",
      description: "",
    }),
  );
export type Stripepayment_links_resource_business_name =
  typeof Stripepayment_links_resource_business_name.Type;
export const Stripepayment_links_resource_individual_name =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Indicates whether individual name collection is enabled for the payment link.",
        }),
        optional: Schema.Boolean.annotate({
          description:
            "Whether the customer is required to complete the field before checking out. Defaults to `false`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_individual_name",
      title: "PaymentLinksResourceIndividualName",
      description: "",
    }),
  );
export type Stripepayment_links_resource_individual_name =
  typeof Stripepayment_links_resource_individual_name.Type;
export const Stripepayment_links_resource_optional_item_adjustable_quantity =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.Boolean.annotate({
          description:
            "Set to true if the quantity can be adjusted to any non-negative integer.",
        }),
        maximum: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum quantity of this item the customer can purchase. By default this value is 99.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        minimum: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The minimum quantity of this item the customer must purchase, if they choose to purchase it. Because this item is optional, the customer will always be able to remove it from their order, even if the `minimum` configured here is greater than 0. By default this value is 0.",
            }).check(Schema.isInt()),
            Schema.Null,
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
      identifier:
        "Stripepayment_links_resource_optional_item_adjustable_quantity",
      title: "PaymentLinksResourceOptionalItemAdjustableQuantity",
      description: "",
    }),
  );
export type Stripepayment_links_resource_optional_item_adjustable_quantity =
  typeof Stripepayment_links_resource_optional_item_adjustable_quantity.Type;
export const Stripepayment_links_resource_completed_sessions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        count: Schema.Number.annotate({
          description:
            "The current number of checkout sessions that have been completed on the payment link which count towards the `completed_sessions` restriction to be met.",
        }).check(Schema.isInt()),
        limit: Schema.Number.annotate({
          description:
            "The maximum number of checkout sessions that can be completed for the `completed_sessions` restriction to be met.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_completed_sessions",
      title: "PaymentLinksResourceCompletedSessions",
      description: "",
    }),
  );
export type Stripepayment_links_resource_completed_sessions =
  typeof Stripepayment_links_resource_completed_sessions.Type;
export const Stripepayment_flows_private_payment_methods_alma_details_resource_installments =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        count: Schema.Number.annotate({
          description: "The number of installments.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_alma_details_resource_installments",
      title: "PaymentFlowsPrivatePaymentMethodsAlmaDetailsResourceInstallments",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_alma_details_resource_installments =
  typeof Stripepayment_flows_private_payment_methods_alma_details_resource_installments.Type;
export const Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Union([
          Schema.Literal("disabled"),
          Schema.Literal("enabled"),
        ]).annotate({
          description:
            "Indicates whether or not the capture window is extended beyond the standard authorization.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardDetailsAPIResourceEnterpriseFeaturesExtendedAuthorizationExtendedAuthorization",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization =
  typeof Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization.Type;
export const Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Union([
          Schema.Literal("available"),
          Schema.Literal("unavailable"),
        ]).annotate({
          description:
            "Indicates whether or not the incremental authorization feature is supported.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardDetailsAPIResourceEnterpriseFeaturesIncrementalAuthorizationIncrementalAuthorization",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization =
  typeof Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization.Type;
export const Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Union([
          Schema.Literal("available"),
          Schema.Literal("unavailable"),
        ]).annotate({
          description:
            "Indicates whether or not multiple captures are supported.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardDetailsAPIResourceMulticapture",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture =
  typeof Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture.Type;
export const Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        maximum_amount_capturable: Schema.Number.annotate({
          description: "The maximum amount that can be captured.",
        }).check(Schema.isInt()),
        status: Schema.Union([
          Schema.Literal("available"),
          Schema.Literal("unavailable"),
        ]).annotate({
          description:
            "Indicates whether or not the authorized amount can be over-captured.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture",
      title:
        "PaymentFlowsPrivatePaymentMethodsCardDetailsAPIResourceEnterpriseFeaturesOvercaptureOvercapture",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture =
  typeof Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture.Type;
export const Stripepayment_flows_private_payment_methods_konbini_details_resource_store =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        chain: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("familymart"),
              Schema.Literal("lawson"),
              Schema.Literal("ministop"),
              Schema.Literal("seicomart"),
            ]).annotate({
              description:
                "The name of the convenience store chain where the payment was completed.",
            }),
            Schema.Null,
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
      identifier:
        "Stripepayment_flows_private_payment_methods_konbini_details_resource_store",
      title: "PaymentFlowsPrivatePaymentMethodsKonbiniDetailsResourceStore",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_konbini_details_resource_store =
  typeof Stripepayment_flows_private_payment_methods_konbini_details_resource_store.Type;
export const Stripepayment_pages_checkout_session_custom_fields_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        label: Schema.String.annotate({
          description:
            "The label for the option, displayed to the customer. Up to 100 characters.",
        }).check(Schema.isMaxCodePoints(5000)),
        value: Schema.String.annotate({
          description:
            "The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_pages_checkout_session_custom_fields_option",
      title: "PaymentPagesCheckoutSessionCustomFieldsOption",
      description: "",
    }),
  );
export type Stripepayment_pages_checkout_session_custom_fields_option =
  typeof Stripepayment_pages_checkout_session_custom_fields_option.Type;
export const Stripepayment_pages_private_card_payment_method_options_resource_restrictions =
  /* @__PURE__ */ initializeSchema(() =>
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
          ).annotate({
            description:
              "The card brands to block. If a customer enters or selects a card belonging to a blocked brand, they can't complete the payment.",
          }),
        ),
        funding_types_blocked: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("credit"),
              Schema.Literal("debit"),
              Schema.Literal("prepaid"),
            ]),
          ).annotate({
            description:
              "Card funding types to block for this Checkout Session. Supported values are `credit`, `debit`, and `prepaid`.",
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
      identifier:
        "Stripepayment_pages_private_card_payment_method_options_resource_restrictions",
      title: "PaymentPagesPrivateCardPaymentMethodOptionsResourceRestrictions",
      description: "",
    }),
  );
export type Stripepayment_pages_private_card_payment_method_options_resource_restrictions =
  typeof Stripepayment_pages_private_card_payment_method_options_resource_restrictions.Type;
export const Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        calculation: Schema.String.annotate({
          description:
            "The [TaxCalculation](https://docs.stripe.com/api/tax/calculations) id",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax",
      title: "PaymentFlowsPaymentIntentAsyncWorkflowsResourceInputsResourceTax",
      description: "",
    }),
  );
export type Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax =
  typeof Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.annotate({ description: "Affiliate code." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: "Affiliate name." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryAffiliate",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({ description: "Distance amount." }).check(
            Schema.isInt(),
          ),
        ),
        unit: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("kilometers"),
            Schema.Literal("miles"),
          ]).annotate({ description: "Unit for the distance." }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryDistance",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Amount of the insurance.",
          }).check(Schema.isInt()),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description: "Currency for the insurance price.",
            format: "currency",
          }),
        ),
        insurance_company_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Name of the insurance company.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        insurance_type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("liability_supplement"),
            Schema.Literal("loss_damage_waiver"),
            Schema.Literal("other"),
            Schema.Literal("partial_damage_waiver"),
            Schema.Literal("personal_accident"),
            Schema.Literal("personal_effects"),
          ]).annotate({ description: "Type of insurance." }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryInsurance",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        make: Schema.optionalKey(
          Schema.String.annotate({ description: "Make of the vehicle." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        model: Schema.optionalKey(
          Schema.String.annotate({
            description: "Model of the vehicle.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        odometer: Schema.optionalKey(
          Schema.Number.annotate({ description: "Odometer reading." }).check(
            Schema.isInt(),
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
          ]).annotate({ description: "Type of the vehicle." }),
        ),
        vehicle_class: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("business"),
            Schema.Literal("economy"),
            Schema.Literal("first_class"),
            Schema.Literal("premium_economy"),
          ]).annotate({ description: "Class of the vehicle." }),
        ),
        vehicle_identification_number: Schema.optionalKey(
          Schema.String.annotate({
            description: "Vehicle identification number.",
          }).check(Schema.isMaxCodePoints(20)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryVehicle",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        accommodation_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("apartment"),
              Schema.Literal("cabana"),
              Schema.Literal("house"),
              Schema.Literal("penthouse"),
              Schema.Literal("room"),
              Schema.Literal("standard"),
              Schema.Literal("suite"),
              Schema.Literal("villa"),
            ]).annotate({ description: "Type of accommodation." }),
            Schema.Null,
          ]),
        ),
        bed_type: Schema.optionalKey(
          Schema.String.annotate({ description: "Bed type." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        daily_rate_amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Daily accommodation rate in cents.",
          }).check(Schema.isInt()),
        ),
        nights: Schema.optionalKey(
          Schema.Number.annotate({ description: "Number of nights." }).check(
            Schema.isInt(),
          ),
        ),
        number_of_rooms: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Number of rooms, cabanas, apartments, and so on.",
          }).check(Schema.isInt()),
        ),
        rate_type: Schema.optionalKey(
          Schema.String.annotate({ description: "Rate type." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        smoking_indicator: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Whether smoking is allowed.",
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
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryAccommodation",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.annotate({
            description: "Affiliate partner code.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Affiliate partner name.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryAffiliate",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: "Guest's full name." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryGuest",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Price of the insurance coverage in cents.",
          }).check(Schema.isInt()),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description: "Currency of the insurance amount.",
            format: "currency",
          }),
        ),
        insurance_company_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Name of the insurance company.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        insurance_type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("bankruptcy"),
            Schema.Literal("cancelation"),
            Schema.Literal("emergency"),
            Schema.Literal("medical"),
          ]).annotate({ description: "Type of insurance coverage." }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryInsurance",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_custom_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        display_name: Schema.String.annotate({
          description:
            "Display name for the custom (user-defined) payment method type used to make this payment.",
        }).check(Schema.isMaxCodePoints(5000)),
        type: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The custom payment method type associated with this payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_custom_details",
      title: "Custom payment method detail",
      description:
        "Custom Payment Methods represent Payment Method types not modeled directly in\nthe Stripe API. This resource consists of details about the custom payment method\nused for this payment attempt.",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_custom_details =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_custom_details.Type;
export const Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payment_reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details",
      title: "Custom processor detail",
      description:
        "Custom processors represent payment processors not modeled directly in\nthe Stripe API. This resource consists of details about the custom processor\nused for this payment attempt.",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details =
  typeof Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details.Type;
export const Stripepayments_primitives_payment_records_resource_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "City, district, suburb, town, or village.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line1: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 1, such as the street, PO Box, or company name.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 2, such as the apartment, suite, unit, or building.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ZIP or postal code.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier: "Stripepayments_primitives_payment_records_resource_address",
      title: "Address",
      description: "A representation of a physical address.",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_address =
  typeof Stripepayments_primitives_payment_records_resource_address.Type;
export const Stripepayment_links_resource_custom_fields_dropdown_option =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        label: Schema.String.annotate({
          description:
            "The label for the option, displayed to the customer. Up to 100 characters.",
        }).check(Schema.isMaxCodePoints(5000)),
        value: Schema.String.annotate({
          description:
            "The value for this option, not displayed to the customer, used by your integration to reconcile the option selected by the customer. Must be unique to this option, alphanumeric, and up to 100 characters.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_custom_fields_dropdown_option",
      title: "PaymentLinksResourceCustomFieldsDropdownOption",
      description: "",
    }),
  );
export type Stripepayment_links_resource_custom_fields_dropdown_option =
  typeof Stripepayment_links_resource_custom_fields_dropdown_option.Type;
export const Stripepayment_links_resource_card_restrictions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        brands_blocked: Schema.Array(
          Schema.Union([
            Schema.Literal("american_express"),
            Schema.Literal("discover_global_network"),
            Schema.Literal("mastercard"),
            Schema.Literal("visa"),
          ]),
        ).annotate({
          description:
            "The card brands to block. If a customer enters or selects a card belonging to a blocked brand, they can't complete the payment.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_links_resource_card_restrictions",
      title: "PaymentLinksResourceCardRestrictions",
      description: "",
    }),
  );
export type Stripepayment_links_resource_card_restrictions =
  typeof Stripepayment_links_resource_card_restrictions.Type;
export const Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier:
        "Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details",
      title: "PaymentFlowsPrivatePaymentMethodsSatispaySetupAttemptDetails",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details =
  typeof Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        day: Schema.optionalKey(
          Schema.Number.annotate({ description: "Day of birth." }).check(
            Schema.isInt(),
          ),
        ),
        month: Schema.optionalKey(
          Schema.Number.annotate({ description: "Month of birth." }).check(
            Schema.isInt(),
          ),
        ),
        year: Schema.optionalKey(
          Schema.Number.annotate({ description: "Year of birth." }).check(
            Schema.isInt(),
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
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryDateOfBirth",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        corporate_client_code: Schema.optionalKey(
          Schema.String.annotate({
            description: "Corporate client discount code.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        coupon: Schema.optionalKey(
          Schema.String.annotate({ description: "Coupon code applied." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        maximum_free_miles_or_kilometers: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Maximum free miles or kilometers included.",
          }).check(Schema.isInt()),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryDiscounts",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Amount of the extra charge.",
          }).check(Schema.isInt()),
        ),
        type: Schema.optionalKey(
          Schema.Union([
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
          ]).annotate({ description: "Type of extra charge." }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryExtraCharge",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        corporate_client_code: Schema.optionalKey(
          Schema.String.annotate({
            description: "Corporate client discount code.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        coupon: Schema.optionalKey(
          Schema.String.annotate({ description: "Coupon code." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryDiscount",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Amount of the extra charge in cents.",
          }).check(Schema.isInt()),
        ),
        type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("gift_shop"),
            Schema.Literal("laundry"),
            Schema.Literal("mini_bar"),
            Schema.Literal("other"),
            Schema.Literal("phone"),
            Schema.Literal("restaurant"),
          ]).annotate({ description: "Type of extra charge." }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryExtraCharge",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge.Type;
export const Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "City, district, suburb, town, or village.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Two-letter country code.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line1: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 1 (e.g., street, PO Box, or company name).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 2 (e.g., apartment, suite, unit, or building).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ZIP or postal code.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "State, county, province, or region.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address",
      title:
        "PaymentFlowsPrivatePaymentMethodsBilliePaymentMethodOptionsResourceCompanyDetailsResourceCompanyDetailsRegisteredAddress",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address =
  typeof Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address.Type;
export const Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_subcategories: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("checking"),
              Schema.Literal("savings"),
            ]),
          ).annotate({
            description:
              "The account subcategories to use to filter for possible accounts to link. Valid subcategories are `checking` and `savings`.",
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
      identifier:
        "Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters",
      title:
        "PaymentFlowsPrivatePaymentMethodsFinancialConnectionsCommonLinkedAccountOptionsFilters",
      description: "",
    }),
  );
export type Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters =
  typeof Stripepayment_flows_private_payment_methods_financial_connections_common_linked_account_options_filters.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        count: Schema.Number.annotate({
          description: "The number of installments.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodAlmaDetailsResourceInstallments",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        address_line1_check: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fail"),
              Schema.Literal("pass"),
              Schema.Literal("unavailable"),
              Schema.Literal("unchecked"),
            ]).annotate({
              description:
                "If you provide a value for `address.line1`, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.",
            }),
            Schema.Null,
          ]),
        ),
        address_postal_code_check: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fail"),
              Schema.Literal("pass"),
              Schema.Literal("unavailable"),
              Schema.Literal("unchecked"),
            ]).annotate({
              description:
                "If you provide an address postal code, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.",
            }),
            Schema.Null,
          ]),
        ),
        cvc_check: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fail"),
              Schema.Literal("pass"),
              Schema.Literal("unavailable"),
              Schema.Literal("unchecked"),
            ]).annotate({
              description:
                "If you provide a CVC, the check results is one of `pass`, `fail`, `unavailable`, or `unchecked`.",
            }),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceChecks",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        used: Schema.Boolean.annotate({
          description:
            "Indicates if Stripe used a network token, either user provided or Stripe managed when processing the transaction.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceNetworkToken",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        authentication_flow: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("challenge"),
              Schema.Literal("frictionless"),
            ]).annotate({
              description:
                "For authenticated transactions: Indicates how the issuing bank authenticated the customer.",
            }),
            Schema.Null,
          ]),
        ),
        electronic_commerce_indicator: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("01"),
              Schema.Literal("02"),
              Schema.Literal("03"),
              Schema.Literal("04"),
              Schema.Literal("05"),
              Schema.Literal("06"),
              Schema.Literal("07"),
            ]).annotate({
              description:
                "The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.",
            }),
            Schema.Null,
          ]),
        ),
        exemption_indicator: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("low_risk"),
              Schema.Literal("none"),
            ]).annotate({
              description:
                "The exemption requested via 3DS and accepted by the issuer at authentication time.",
            }),
            Schema.Null,
          ]),
        ),
        exemption_indicator_applied: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description:
                "Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on the outcome of Stripe's internal risk assessment.",
            }),
            Schema.Null,
          ]),
        ),
        result: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("attempt_acknowledged"),
              Schema.Literal("authenticated"),
              Schema.Literal("data_share_only"),
              Schema.Literal("exempted"),
              Schema.Literal("failed"),
              Schema.Literal("not_supported"),
              Schema.Literal("processing_error"),
            ]).annotate({
              description: "Indicates the outcome of 3D Secure authentication.",
            }),
            Schema.Null,
          ]),
        ),
        result_reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("abandoned"),
              Schema.Literal("bypassed"),
              Schema.Literal("canceled"),
              Schema.Literal("card_not_enrolled"),
              Schema.Literal("network_not_supported"),
              Schema.Literal("protocol_error"),
              Schema.Literal("rejected"),
            ]).annotate({
              description:
                "Additional information about why 3D Secure succeeded or failed, based on the `result`.",
            }),
            Schema.Null,
          ]),
        ),
        version: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("1.0.2"),
              Schema.Literal("2.1.0"),
              Schema.Literal("2.2.0"),
              Schema.Literal("2.3.0"),
              Schema.Literal("2.3.1"),
            ]).annotate({
              description: "The version of 3D Secure that was used.",
            }),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceThreeDSecure",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        chain: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("familymart"),
              Schema.Literal("lawson"),
              Schema.Literal("ministop"),
              Schema.Literal("seicomart"),
            ]).annotate({
              description:
                "The name of the convenience store chain where the payment was completed.",
            }),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodKonbiniDetailsResourceStore",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        brand: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Brand of the card used in the transaction",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the country of the card",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        exp_month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Two digit number representing the card's expiration month",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        exp_year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Two digit number representing the card's expiration year",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The last 4 digits of the card",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodMobilepayDetailsResourceCard",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card.Type;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({ description: "Tax amount." }).check(
            Schema.isInt(),
          ),
        ),
        rate: Schema.optionalKey(
          Schema.Number.annotate({ description: "Tax rate." }).check(
            Schema.isInt(),
          ),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: "Type of tax." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier:
        "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item",
      title:
        "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryTaxItem",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item =
  typeof Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item.Type;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({ description: "Tax amount in cents." }).check(
            Schema.isInt(),
          ),
        ),
        rate: Schema.optionalKey(
          Schema.Number.annotate({ description: "Tax rate." }).check(
            Schema.isInt(),
          ),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: "Type of tax applied." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier:
        "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item",
      title:
        "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryTaxItem",
      description: "",
    }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item =
  typeof Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        brand: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Card brand. Can be `American Express`, `Cartes Bancaires`, `Diners Club`, `Discover`, `Eftpos Australia`, `Girocard`, `JCB`, `MasterCard`, `UnionPay`, `Visa`, or `Unknown`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        exp_month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Two-digit number representing the card's expiration month.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        exp_year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Four-digit number representing the card's expiration year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        funding: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The last four digits of the card.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodAmazonPayDetailsResourceFundingResourceFundingCard",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "For `fixed_count` installment plans, this is the number of installment payments your customer will make to their credit card.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        interval: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("month").annotate({
              description:
                "For `fixed_count` installment plans, this is the interval between installment payments your customer will make to their credit card. One of `month`.",
            }),
            Schema.Null,
          ]),
        ),
        type: Schema.Union([
          Schema.Literal("bonus"),
          Schema.Literal("fixed_count"),
          Schema.Literal("revolving"),
        ]).annotate({
          description:
            "Type of installment plan, one of `fixed_count`, `revolving`, or `bonus`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceInstallmentPlan",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.String.annotate({
          description:
            "Type of the apple_pay transaction, one of `apple_pay` or `apple_pay_later`.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceWalletResourceApplePay",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceWalletResourceGooglePay",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        funding_source_group: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The [funding source group code](https://docs.stripe.com/payments/link/link-payment-methods) applied to this Link payment at confirmation time.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceWalletResourceLink",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The payer address country",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodKlarnaDetailsResourcePayerDetailsResourcePayerDetailsAddress",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address.Type;
export const Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        brand: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        exp_month: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Two-digit number representing the card's expiration month.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        exp_year: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Four-digit number representing the card's expiration year.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        funding: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The last four digits of the card.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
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
      identifier:
        "Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card",
      title:
        "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodRevolutPayDetailsResourceFundingResourceFundingCard",
      description: "",
    }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card =
  typeof Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card.Type;
export const Stripepayment_pages_checkout_session_checkout_address_details: Schema.Codec<Stripepayment_pages_checkout_session_checkout_address_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_checkout_address_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Stripeaddress,
          name: Schema.String.annotate({ description: "Customer name." }).check(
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
        identifier:
          "Stripepayment_pages_checkout_session_checkout_address_details",
        title: "PaymentPagesCheckoutSessionCheckoutAddressDetails",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_checkout_address_details = {
  readonly address: Stripeaddress;
  readonly name: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location: Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(Stripeaddress),
          location_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Name of the location.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          time: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Time associated with the location.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location",
        title:
          "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryLocation",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location =
  {
    readonly address?: Stripeaddress;
    readonly location_name?: typeof Schema.String.Type;
    readonly time?: typeof Schema.Number.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host: Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(Stripeaddress),
          country_of_domicile: Schema.optionalKey(
            Schema.String.annotate({
              description: "Host's country of domicile.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          host_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: "Reference number for the host.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          host_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("hostel"),
              Schema.Literal("hotel"),
              Schema.Literal("owner"),
              Schema.Literal("rental_agency"),
            ]).annotate({ description: "Type of host." }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Name of the lodging property or host.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          number_of_reservations: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Total number of reservations for the host.",
            }).check(Schema.isInt()),
          ),
          property_phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "Property phone number.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          registered_at: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Host's registration date.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host",
        title:
          "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryHost",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host =
  {
    readonly address?: Stripeaddress;
    readonly country_of_domicile?: typeof Schema.String.Type;
    readonly host_reference?: typeof Schema.String.Type;
    readonly host_type?: "hostel" | "hotel" | "owner" | "rental_agency";
    readonly name?: typeof Schema.String.Type;
    readonly number_of_reservations?: typeof Schema.Number.Type;
    readonly property_phone_number?: typeof Schema.String.Type;
    readonly registered_at?: typeof Schema.Number.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_automatic_tax: Schema.Codec<Stripepayment_pages_checkout_session_automatic_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_automatic_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          address_collection_precision: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("full"),
                Schema.Literal("minimal"),
              ]).annotate({
                description:
                  "Controls how much address information Checkout collects when automatic tax is enabled.",
              }),
              Schema.Null,
            ]),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Indicates whether automatic tax is enabled for the session",
          }),
          liability: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
              }),
              Schema.Null,
            ]),
          ),
          provider: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The tax provider powering automatic tax.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("complete"),
                Schema.Literal("failed"),
                Schema.Literal("requires_location_inputs"),
              ]).annotate({
                description:
                  "The status of the most recent automated tax calculation for this session.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_automatic_tax",
        title: "PaymentPagesCheckoutSessionAutomaticTax",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_automatic_tax = {
  readonly address_collection_precision?:
    | ("full" | "minimal")
    | typeof Schema.Null.Type;
  readonly enabled: typeof Schema.Boolean.Type;
  readonly liability?:
    | Stripeconnect_account_reference
    | typeof Schema.Null.Type;
  readonly provider?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status?:
    | ("complete" | "failed" | "requires_location_inputs")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_automatic_tax: Schema.Codec<Stripepayment_links_resource_automatic_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_automatic_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description:
              "If `true`, tax will be calculated automatically using the customer's location.",
          }),
          liability: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_automatic_tax",
        title: "PaymentLinksResourceAutomaticTax",
        description: "",
      }),
  );
export type Stripepayment_links_resource_automatic_tax = {
  readonly enabled: typeof Schema.Boolean.Type;
  readonly liability?:
    | Stripeconnect_account_reference
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_after_expiration: Schema.Codec<Stripepayment_pages_checkout_session_after_expiration> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_after_expiration> =>
      Schema.StructWithRest(
        Schema.Struct({
          recovery: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_after_expiration_recovery,
              ]).annotate({
                description:
                  "When set, configuration used to recover the Checkout Session on expiry.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_after_expiration",
        title: "PaymentPagesCheckoutSessionAfterExpiration",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_after_expiration = {
  readonly recovery?:
    | Stripepayment_pages_checkout_session_after_expiration_recovery
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_branding_settings: Schema.Codec<Stripepayment_pages_checkout_session_branding_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_branding_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          background_color: Schema.String.annotate({
            description:
              "A hex color value starting with `#` representing the background color for the Checkout Session.",
          }).check(Schema.isMaxCodePoints(5000)),
          border_style: Schema.Union([
            Schema.Literal("pill"),
            Schema.Literal("rectangular"),
            Schema.Literal("rounded"),
          ]).annotate({
            description:
              "The border style for the Checkout Session. Must be one of `rounded`, `rectangular`, or `pill`.",
          }),
          button_color: Schema.String.annotate({
            description:
              "A hex color value starting with `#` representing the button color for the Checkout Session.",
          }).check(Schema.isMaxCodePoints(5000)),
          display_name: Schema.String.annotate({
            description: "The display name shown on the Checkout Session.",
          }).check(Schema.isMaxCodePoints(5000)),
          font_family: Schema.String.annotate({
            description:
              "The font family for the Checkout Session. Must be one of the [supported font families](https://docs.stripe.com/payments/checkout/customization/appearance?payment-ui=stripe-hosted#font-compatibility).",
          }).check(Schema.isMaxCodePoints(5000)),
          icon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_branding_settings_icon,
              ]).annotate({
                description:
                  "The icon for the Checkout Session. You cannot set both `logo` and `icon`.",
              }),
              Schema.Null,
            ]),
          ),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_branding_settings_logo,
              ]).annotate({
                description:
                  "The logo for the Checkout Session. You cannot set both `logo` and `icon`.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_branding_settings",
        title: "PaymentPagesCheckoutSessionBrandingSettings",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_branding_settings = {
  readonly background_color: typeof Schema.String.Type;
  readonly border_style: "pill" | "rectangular" | "rounded";
  readonly button_color: typeof Schema.String.Type;
  readonly display_name: typeof Schema.String.Type;
  readonly font_family: typeof Schema.String.Type;
  readonly icon?:
    | Stripepayment_pages_checkout_session_branding_settings_icon
    | typeof Schema.Null.Type;
  readonly logo?:
    | Stripepayment_pages_checkout_session_branding_settings_logo
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_consent_collection: Schema.Codec<Stripepayment_pages_checkout_session_consent_collection> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_consent_collection> =>
      Schema.StructWithRest(
        Schema.Struct({
          payment_method_reuse_agreement: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_payment_method_reuse_agreement,
              ]).annotate({
                description:
                  "If set to `hidden`, it will hide legal text related to the reuse of a payment method.",
              }),
              Schema.Null,
            ]),
          ),
          promotions: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("auto"),
                Schema.Literal("none"),
              ]).annotate({
                description:
                  "If set to `auto`, enables the collection of customer consent for promotional communications. The Checkout\nSession will determine whether to display an option to opt into promotional communication\nfrom the merchant depending on the customer's locale. Only available to US merchants and US customers.",
              }),
              Schema.Null,
            ]),
          ),
          terms_of_service: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("none"),
                Schema.Literal("required"),
              ]).annotate({
                description:
                  "If set to `required`, it requires customers to accept the terms of service before being able to pay.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_consent_collection",
        title: "PaymentPagesCheckoutSessionConsentCollection",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_consent_collection = {
  readonly payment_method_reuse_agreement?:
    | Stripepayment_pages_checkout_session_payment_method_reuse_agreement
    | typeof Schema.Null.Type;
  readonly promotions?: ("auto" | "none") | typeof Schema.Null.Type;
  readonly terms_of_service?: ("none" | "required") | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_custom_text: Schema.Codec<Stripepayment_pages_checkout_session_custom_text> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_custom_text> =>
      Schema.StructWithRest(
        Schema.Struct({
          after_submit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed after the payment confirmation button.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed alongside shipping address collection.",
              }),
              Schema.Null,
            ]),
          ),
          submit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed alongside the payment confirmation button.",
              }),
              Schema.Null,
            ]),
          ),
          terms_of_service_acceptance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed in place of the default terms of service agreement text.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_custom_text",
        title: "PaymentPagesCheckoutSessionCustomText",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_custom_text = {
  readonly after_submit?:
    | Stripepayment_pages_checkout_session_custom_text_position
    | typeof Schema.Null.Type;
  readonly shipping_address?:
    | Stripepayment_pages_checkout_session_custom_text_position
    | typeof Schema.Null.Type;
  readonly submit?:
    | Stripepayment_pages_checkout_session_custom_text_position
    | typeof Schema.Null.Type;
  readonly terms_of_service_acceptance?:
    | Stripepayment_pages_checkout_session_custom_text_position
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_customer_details: Schema.Codec<Stripepayment_pages_checkout_session_customer_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_customer_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "The customer's address after a completed Checkout Session. Note: This property is populated only for sessions on or after March 30, 2022.",
              }),
              Schema.Null,
            ]),
          ),
          business_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's business name after a completed Checkout Session.",
              }).check(Schema.isMaxCodePoints(150)),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The email associated with the Customer, if one exists, on the Checkout Session after a completed Checkout Session or at time of session expiry.\nOtherwise, if the customer has consented to promotional content, this value is the most recent valid email provided by the customer on the Checkout form.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          individual_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's individual name after a completed Checkout Session.",
              }).check(Schema.isMaxCodePoints(150)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's name after a completed Checkout Session. Note: This property is populated only for sessions on or after March 30, 2022.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's phone number after a completed Checkout Session.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          tax_exempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("exempt"),
                Schema.Literal("none"),
                Schema.Literal("reverse"),
              ]).annotate({
                description:
                  "The customer\u2019s tax exempt status after a completed Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
          tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripepayment_pages_checkout_session_tax_id,
              ).annotate({
                description:
                  "The customer\u2019s tax IDs after a completed Checkout Session.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_customer_details",
        title: "PaymentPagesCheckoutSessionCustomerDetails",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_customer_details = {
  readonly address?: Stripeaddress | typeof Schema.Null.Type;
  readonly business_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly individual_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly tax_exempt?:
    | ("exempt" | "none" | "reverse")
    | typeof Schema.Null.Type;
  readonly tax_ids?:
    | ReadonlyArray<Stripepayment_pages_checkout_session_tax_id>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_name_collection: Schema.Codec<Stripepayment_pages_checkout_session_name_collection> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_name_collection> =>
      Schema.StructWithRest(
        Schema.Struct({
          business: Schema.optionalKey(
            Stripepayment_pages_checkout_session_business_name,
          ),
          individual: Schema.optionalKey(
            Stripepayment_pages_checkout_session_individual_name,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_name_collection",
        title: "PaymentPagesCheckoutSessionNameCollection",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_name_collection = {
  readonly business?: Stripepayment_pages_checkout_session_business_name;
  readonly individual?: Stripepayment_pages_checkout_session_individual_name;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_optional_item: Schema.Codec<Stripepayment_pages_checkout_session_optional_item> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_optional_item> =>
      Schema.StructWithRest(
        Schema.Struct({
          adjustable_quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_optional_item_adjustable_quantity,
              ]),
              Schema.Null,
            ]),
          ),
          price: Schema.String.check(Schema.isMaxCodePoints(5000)),
          quantity: Schema.Number.check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_optional_item",
        title: "PaymentPagesCheckoutSessionOptionalItem",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_optional_item = {
  readonly adjustable_quantity?:
    | Stripepayment_pages_checkout_session_optional_item_adjustable_quantity
    | typeof Schema.Null.Type;
  readonly price: typeof Schema.String.Type;
  readonly quantity: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options: Schema.Codec<Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options,
          ),
          card_present: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options,
          ),
          klarna: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options,
          ),
          paypal: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options",
        title:
          "PaymentFlowsAmountDetailsResourceLineItemsListResourceLineItemResourcePaymentMethodOptions",
        description: "",
      }),
  );
export type Stripepayment_flows_amount_details_resource_line_items_list_resource_line_item_resource_payment_method_options =
  {
    readonly card?: Stripepayment_flows_private_payment_methods_card_payment_intent_amount_details_line_item_payment_method_options;
    readonly card_present?: Stripepayment_flows_private_payment_methods_card_present_amount_details_line_item_payment_method_options;
    readonly klarna?: Stripepayment_flows_private_payment_methods_klarna_payment_intent_amount_details_line_item_payment_method_options;
    readonly paypal?: Stripepayment_flows_private_payment_methods_paypal_amount_details_line_item_payment_method_options;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_after_completion: Schema.Codec<Stripepayment_links_resource_after_completion> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_after_completion> =>
      Schema.StructWithRest(
        Schema.Struct({
          hosted_confirmation: Schema.optionalKey(
            Stripepayment_links_resource_completion_behavior_confirmation_page,
          ),
          redirect: Schema.optionalKey(
            Stripepayment_links_resource_completion_behavior_redirect,
          ),
          type: Schema.Union([
            Schema.Literal("hosted_confirmation"),
            Schema.Literal("redirect"),
          ]).annotate({
            description:
              "The specified behavior after the purchase is complete.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_after_completion",
        title: "PaymentLinksResourceAfterCompletion",
        description: "",
      }),
  );
export type Stripepayment_links_resource_after_completion = {
  readonly hosted_confirmation?: Stripepayment_links_resource_completion_behavior_confirmation_page;
  readonly redirect?: Stripepayment_links_resource_completion_behavior_redirect;
  readonly type: "hosted_confirmation" | "redirect";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_consent_collection: Schema.Codec<Stripepayment_links_resource_consent_collection> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_consent_collection> =>
      Schema.StructWithRest(
        Schema.Struct({
          payment_method_reuse_agreement: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_payment_method_reuse_agreement,
              ]).annotate({
                description:
                  "Settings related to the payment method reuse text shown in the Checkout UI.",
              }),
              Schema.Null,
            ]),
          ),
          promotions: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("auto"),
                Schema.Literal("none"),
              ]).annotate({
                description:
                  "If set to `auto`, enables the collection of customer consent for promotional communications.",
              }),
              Schema.Null,
            ]),
          ),
          terms_of_service: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("none"),
                Schema.Literal("required"),
              ]).annotate({
                description:
                  "If set to `required`, it requires cutomers to accept the terms of service before being able to pay. If set to `none`, customers won't be shown a checkbox to accept the terms of service.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_consent_collection",
        title: "PaymentLinksResourceConsentCollection",
        description: "",
      }),
  );
export type Stripepayment_links_resource_consent_collection = {
  readonly payment_method_reuse_agreement?:
    | Stripepayment_links_resource_payment_method_reuse_agreement
    | typeof Schema.Null.Type;
  readonly promotions?: ("auto" | "none") | typeof Schema.Null.Type;
  readonly terms_of_service?: ("none" | "required") | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_custom_text: Schema.Codec<Stripepayment_links_resource_custom_text> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_custom_text> =>
      Schema.StructWithRest(
        Schema.Struct({
          after_submit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed after the payment confirmation button.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed alongside shipping address collection.",
              }),
              Schema.Null,
            ]),
          ),
          submit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed alongside the payment confirmation button.",
              }),
              Schema.Null,
            ]),
          ),
          terms_of_service_acceptance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_custom_text_position,
              ]).annotate({
                description:
                  "Custom text that should be displayed in place of the default terms of service agreement text.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_custom_text",
        title: "PaymentLinksResourceCustomText",
        description: "",
      }),
  );
export type Stripepayment_links_resource_custom_text = {
  readonly after_submit?:
    | Stripepayment_links_resource_custom_text_position
    | typeof Schema.Null.Type;
  readonly shipping_address?:
    | Stripepayment_links_resource_custom_text_position
    | typeof Schema.Null.Type;
  readonly submit?:
    | Stripepayment_links_resource_custom_text_position
    | typeof Schema.Null.Type;
  readonly terms_of_service_acceptance?:
    | Stripepayment_links_resource_custom_text_position
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_name_collection: Schema.Codec<Stripepayment_links_resource_name_collection> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_name_collection> =>
      Schema.StructWithRest(
        Schema.Struct({
          business: Schema.optionalKey(
            Stripepayment_links_resource_business_name,
          ),
          individual: Schema.optionalKey(
            Stripepayment_links_resource_individual_name,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_name_collection",
        title: "PaymentLinksResourceNameCollection",
        description: "",
      }),
  );
export type Stripepayment_links_resource_name_collection = {
  readonly business?: Stripepayment_links_resource_business_name;
  readonly individual?: Stripepayment_links_resource_individual_name;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_optional_item: Schema.Codec<Stripepayment_links_resource_optional_item> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_optional_item> =>
      Schema.StructWithRest(
        Schema.Struct({
          adjustable_quantity: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_optional_item_adjustable_quantity,
              ]),
              Schema.Null,
            ]),
          ),
          price: Schema.String.check(Schema.isMaxCodePoints(5000)),
          quantity: Schema.Number.check(Schema.isInt()),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_optional_item",
        title: "PaymentLinksResourceOptionalItem",
        description: "",
      }),
  );
export type Stripepayment_links_resource_optional_item = {
  readonly adjustable_quantity?:
    | Stripepayment_links_resource_optional_item_adjustable_quantity
    | typeof Schema.Null.Type;
  readonly price: typeof Schema.String.Type;
  readonly quantity: typeof Schema.Number.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_restrictions: Schema.Codec<Stripepayment_links_resource_restrictions> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_restrictions> =>
      Schema.StructWithRest(
        Schema.Struct({
          completed_sessions: Stripepayment_links_resource_completed_sessions,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_restrictions",
        title: "PaymentLinksResourceRestrictions",
        description: "",
      }),
  );
export type Stripepayment_links_resource_restrictions = {
  readonly completed_sessions: Stripepayment_links_resource_completed_sessions;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_custom_fields_dropdown: Schema.Codec<Stripepayment_pages_checkout_session_custom_fields_dropdown> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_custom_fields_dropdown> =>
      Schema.StructWithRest(
        Schema.Struct({
          default_value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The value that pre-fills on the payment page.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          options: Schema.Array(
            Stripepayment_pages_checkout_session_custom_fields_option,
          ).annotate({
            description:
              "The options available for the customer to select. Up to 200 options allowed.",
          }),
          value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The option selected by the customer. This will be the `value` for the option.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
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
        identifier:
          "Stripepayment_pages_checkout_session_custom_fields_dropdown",
        title: "PaymentPagesCheckoutSessionCustomFieldsDropdown",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_custom_fields_dropdown = {
  readonly default_value?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly options: ReadonlyArray<Stripepayment_pages_checkout_session_custom_fields_option>;
  readonly value?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_payment_intent_async_workflows_resource_inputs: Schema.Codec<Stripepayment_flows_payment_intent_async_workflows_resource_inputs> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_payment_intent_async_workflows_resource_inputs> =>
      Schema.StructWithRest(
        Schema.Struct({
          tax: Schema.optionalKey(
            Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_payment_intent_async_workflows_resource_inputs",
        title: "PaymentFlowsPaymentIntentAsyncWorkflowsResourceInputs",
        description: "",
      }),
  );
export type Stripepayment_flows_payment_intent_async_workflows_resource_inputs =
  {
    readonly tax?: Stripepayment_flows_payment_intent_async_workflows_resource_inputs_resource_tax;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_processor_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_processor_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_processor_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          custom: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details,
          ),
          type: Schema.Literal("custom").annotate({
            description: "The processor used for this payment attempt.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayments_primitives_payment_records_resource_processor_details",
        title: "Processor Detail",
        description: "Processor information associated with this payment.",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_processor_details =
  {
    readonly custom?: Stripepayments_primitives_payment_records_resource_processor_details_resource_custom_details;
    readonly type: "custom";
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_shipping_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_shipping_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_shipping_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Stripepayments_primitives_payment_records_resource_address,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The shipping recipient's name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The shipping recipient's phone number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_shipping_details",
        title: "Shipping Detail",
        description:
          "The customer's shipping information associated with this payment.",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_shipping_details =
  {
    readonly address: Stripepayments_primitives_payment_records_resource_address;
    readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_billing_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_billing_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_billing_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Stripepayments_primitives_payment_records_resource_address,
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The billing email associated with the method of payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The billing name associated with the method of payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The billing phone number associated with the method of payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_billing_details",
        title: "Billing Detail",
        description: "Billing details used by the customer for this payment.",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_billing_details =
  {
    readonly address: Stripepayments_primitives_payment_records_resource_address;
    readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_custom_fields_dropdown: Schema.Codec<Stripepayment_links_resource_custom_fields_dropdown> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_custom_fields_dropdown> =>
      Schema.StructWithRest(
        Schema.Struct({
          default_value: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The value that pre-fills on the payment page.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          options: Schema.Array(
            Stripepayment_links_resource_custom_fields_dropdown_option,
          ).annotate({
            description:
              "The options available for the customer to select. Up to 200 options allowed.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_custom_fields_dropdown",
        title: "PaymentLinksResourceCustomFieldsDropdown",
        description: "",
      }),
  );
export type Stripepayment_links_resource_custom_fields_dropdown = {
  readonly default_value?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly options: ReadonlyArray<Stripepayment_links_resource_custom_fields_dropdown_option>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_card_payment_method_options: Schema.Codec<Stripepayment_links_resource_card_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_card_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          restrictions: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_card_restrictions,
              ]).annotate({
                description:
                  "Restrictions to apply to the card payment method. For example, you can block specific card brands.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_card_payment_method_options",
        title: "PaymentLinksResourceCardPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripepayment_links_resource_card_payment_method_options = {
  readonly restrictions?:
    | Stripepayment_links_resource_card_restrictions
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_installment_options: Schema.Codec<Stripepayment_flows_installment_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_installment_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean,
          plan: Schema.optionalKey(
            Stripepayment_method_details_card_installments_plan,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_flows_installment_options",
        title: "PaymentFlowsInstallmentOptions",
        description: "",
      }),
  );
export type Stripepayment_flows_installment_options = {
  readonly enabled: typeof Schema.Boolean.Type;
  readonly plan?: Stripepayment_method_details_card_installments_plan;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver: Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver> =>
      Schema.StructWithRest(
        Schema.Struct({
          date_of_birth: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth,
          ),
          driver_identification_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "Driver's identification number.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          driver_tax_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "Driver's tax number.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Full name of the driver.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver",
        title:
          "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryDriver",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver =
  {
    readonly date_of_birth?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_date_of_birth;
    readonly driver_identification_number?: typeof Schema.String.Type;
    readonly driver_tax_number?: typeof Schema.String.Type;
    readonly name?: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details: Schema.Codec<Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          registered_address: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address,
          ),
          registered_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Company or entity name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          registration_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The official registration number for the given registration type.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          registration_type: Schema.optionalKey(
            Schema.Union([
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
            ]).annotate({
              description:
                "Type of registration the company or entity holds in their registered country.",
            }),
          ),
          vat: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({ description: "VAT id number" }).check(
                Schema.isMaxCodePoints(5000),
              ),
              Schema.Null,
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
        identifier:
          "Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details",
        title:
          "PaymentFlowsPrivatePaymentMethodsBilliePaymentMethodOptionsResourceCompanyDetails",
        description: "",
      }),
  );
export type Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details =
  {
    readonly registered_address?: Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details_resource_company_details_registered_address;
    readonly registered_name?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly registration_number?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly registration_type?:
      | "ch_ein"
      | "de_hrb"
      | "dk_cvr"
      | "es_cif"
      | "fi_tunnus"
      | "fr_siren"
      | "fr_siret"
      | "it_rea"
      | "nl_kvk"
      | "no_org_number"
      | "no_pno"
      | "se_org_number"
      | "se_pno"
      | "uk_crn";
    readonly vat?: typeof Schema.String.Type | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card: Schema.Codec<Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          authorization_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The authorization code of the payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          brand: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("amex"),
                Schema.Literal("cartes_bancaires"),
                Schema.Literal("diners"),
                Schema.Literal("discover"),
                Schema.Literal("eftpos_au"),
                Schema.Literal("interac"),
                Schema.Literal("jcb"),
                Schema.Literal("link"),
                Schema.Literal("mastercard"),
                Schema.Literal("unionpay"),
                Schema.Literal("unknown"),
                Schema.Literal("visa"),
              ]).annotate({
                description:
                  "Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          checks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks,
              ]).annotate({
                description:
                  "Check results by Card networks on Card address and CVC at time of payment.",
              }),
              Schema.Null,
            ]),
          ),
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exp_month: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Two-digit number representing the card's expiration month.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          exp_year: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Four-digit number representing the card's expiration year.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular card number. You can use this attribute to check whether two customers who\u2019ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.\n\n*As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          funding: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("credit"),
                Schema.Literal("debit"),
                Schema.Literal("prepaid"),
                Schema.Literal("unknown"),
              ]).annotate({
                description:
                  "Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The last four digits of the card.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("amex"),
                Schema.Literal("cartes_bancaires"),
                Schema.Literal("diners"),
                Schema.Literal("discover"),
                Schema.Literal("eftpos_au"),
                Schema.Literal("interac"),
                Schema.Literal("jcb"),
                Schema.Literal("link"),
                Schema.Literal("mastercard"),
                Schema.Literal("unionpay"),
                Schema.Literal("unknown"),
                Schema.Literal("visa"),
              ]).annotate({
                description:
                  "Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          network_advice_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Advice code from the card network for the failed payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network_decline_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Decline code from the card network for the failed payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network_token: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token,
              ]).annotate({
                description:
                  "If this card has network token credentials, this contains the details of the network token credentials.",
              }),
              Schema.Null,
            ]),
          ),
          network_transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure,
              ]).annotate({
                description:
                  "Populated if this transaction used 3D Secure authentication.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card",
        title:
          "PaymentsPrimitivesPaymentRecordsAPIResourcePaymentMethodLinkDetailsResourceFundingSourcesCard",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card =
  {
    readonly authorization_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly brand?:
      | (
          | "amex"
          | "cartes_bancaires"
          | "diners"
          | "discover"
          | "eftpos_au"
          | "interac"
          | "jcb"
          | "link"
          | "mastercard"
          | "unionpay"
          | "unknown"
          | "visa"
        )
      | typeof Schema.Null.Type;
    readonly checks?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks
      | typeof Schema.Null.Type;
    readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly exp_month?: typeof Schema.Number.Type | typeof Schema.Null.Type;
    readonly exp_year?: typeof Schema.Number.Type | typeof Schema.Null.Type;
    readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly funding?:
      | ("credit" | "debit" | "prepaid" | "unknown")
      | typeof Schema.Null.Type;
    readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly network?:
      | (
          | "amex"
          | "cartes_bancaires"
          | "diners"
          | "discover"
          | "eftpos_au"
          | "interac"
          | "jcb"
          | "link"
          | "mastercard"
          | "unionpay"
          | "unknown"
          | "visa"
        )
      | typeof Schema.Null.Type;
    readonly network_advice_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly network_decline_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly network_token?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token
      | typeof Schema.Null.Type;
    readonly network_transaction_id?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly three_d_secure?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax: Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          tax_exempt_indicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Indicates whether the rental is tax-exempt.",
            }),
          ),
          tax_items: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item,
            ).annotate({ description: "Tax details." }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax",
        title:
          "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryTax",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax =
  {
    readonly tax_exempt_indicator?: typeof Schema.Boolean.Type;
    readonly tax_items?: ReadonlyArray<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax_item>;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax: Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          tax_exempt_indicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Indicates whether the transaction is tax exempt.",
            }),
          ),
          tax_items: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item,
            ).annotate({ description: "Tax details." }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax",
        title:
          "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryTax",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax =
  {
    readonly tax_exempt_indicator?: typeof Schema.Boolean.Type;
    readonly tax_items?: ReadonlyArray<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax_item>;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("card").annotate({
                description: "funding type of the underlying payment method.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding",
        title:
          "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodAmazonPayDetailsResourceFunding",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding =
  {
    readonly card?: Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding_resource_funding_card;
    readonly type?: "card" | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments> =>
      Schema.StructWithRest(
        Schema.Struct({
          plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan,
              ]).annotate({
                description: "Installment plan selected for the payment.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments",
        title:
          "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceInstallments",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments =
  {
    readonly plan?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installment_plan
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet> =>
      Schema.StructWithRest(
        Schema.Struct({
          apple_pay: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay,
          ),
          dynamic_last4: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "(For tokenized numbers only.) The last four digits of the device account number.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          google_pay: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay,
          ),
          link: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link,
          ),
          type: Schema.String.annotate({
            description:
              "The type of the card wallet, one of `apple_pay`, `google_pay`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet",
        title:
          "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodCardDetailsResourceWallet",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet =
  {
    readonly apple_pay?: Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_apple_pay;
    readonly dynamic_last4?: typeof Schema.String.Type;
    readonly google_pay?: Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_google_pay;
    readonly link?: Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet_resource_link;
    readonly type: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address,
              ]).annotate({ description: "The payer's address" }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details",
        title:
          "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodKlarnaDetailsResourcePayerDetails",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details =
  {
    readonly address?:
      | Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details_resource_payer_details_address
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("card").annotate({
                description: "Funding type of the underlying payment method.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding",
        title:
          "PaymentsPrimitivesPaymentRecordsResourcePaymentMethodRevolutPayDetailsResourceFunding",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding =
  {
    readonly card?: Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding_resource_funding_card;
    readonly type?: "card" | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_collected_information: Schema.Codec<Stripepayment_pages_checkout_session_collected_information> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_collected_information> =>
      Schema.StructWithRest(
        Schema.Struct({
          business_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Customer\u2019s business name for this Checkout Session",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          individual_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Customer\u2019s individual name for this Checkout Session",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          shipping_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_pages_checkout_session_checkout_address_details,
              ]).annotate({
                description: "Shipping information for this Checkout Session.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayment_pages_checkout_session_collected_information",
        title: "PaymentPagesCheckoutSessionCollectedInformation",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_collected_information = {
  readonly business_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly individual_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly shipping_details?:
    | Stripepayment_pages_checkout_session_checkout_address_details
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_custom_fields: Schema.Codec<Stripepayment_pages_checkout_session_custom_fields> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_custom_fields> =>
      Schema.StructWithRest(
        Schema.Struct({
          dropdown: Schema.optionalKey(
            Stripepayment_pages_checkout_session_custom_fields_dropdown,
          ),
          key: Schema.String.annotate({
            description:
              "String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.",
          }).check(Schema.isMaxCodePoints(5000)),
          label: Stripepayment_pages_checkout_session_custom_fields_label,
          numeric: Schema.optionalKey(
            Stripepayment_pages_checkout_session_custom_fields_numeric,
          ),
          optional: Schema.Boolean.annotate({
            description:
              "Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.",
          }),
          text: Schema.optionalKey(
            Stripepayment_pages_checkout_session_custom_fields_text,
          ),
          type: Schema.Union([
            Schema.Literal("dropdown"),
            Schema.Literal("numeric"),
            Schema.Literal("text"),
          ]).annotate({ description: "The type of the field." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_custom_fields",
        title: "PaymentPagesCheckoutSessionCustomFields",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_custom_fields = {
  readonly dropdown?: Stripepayment_pages_checkout_session_custom_fields_dropdown;
  readonly key: typeof Schema.String.Type;
  readonly label: Stripepayment_pages_checkout_session_custom_fields_label;
  readonly numeric?: Stripepayment_pages_checkout_session_custom_fields_numeric;
  readonly optional: typeof Schema.Boolean.Type;
  readonly text?: Stripepayment_pages_checkout_session_custom_fields_text;
  readonly type: "dropdown" | "numeric" | "text";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_payment_intent_async_workflows: Schema.Codec<Stripepayment_flows_payment_intent_async_workflows> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_payment_intent_async_workflows> =>
      Schema.StructWithRest(
        Schema.Struct({
          inputs: Schema.optionalKey(
            Stripepayment_flows_payment_intent_async_workflows_resource_inputs,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_flows_payment_intent_async_workflows",
        title: "PaymentFlowsPaymentIntentAsyncWorkflows",
        description: "",
      }),
  );
export type Stripepayment_flows_payment_intent_async_workflows = {
  readonly inputs?: Stripepayment_flows_payment_intent_async_workflows_resource_inputs;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_custom_fields: Schema.Codec<Stripepayment_links_resource_custom_fields> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_custom_fields> =>
      Schema.StructWithRest(
        Schema.Struct({
          dropdown: Schema.optionalKey(
            Stripepayment_links_resource_custom_fields_dropdown,
          ),
          key: Schema.String.annotate({
            description:
              "String of your choice that your integration can use to reconcile this field. Must be unique to this field, alphanumeric, and up to 200 characters.",
          }).check(Schema.isMaxCodePoints(5000)),
          label: Stripepayment_links_resource_custom_fields_label,
          numeric: Schema.optionalKey(
            Stripepayment_links_resource_custom_fields_numeric,
          ),
          optional: Schema.Boolean.annotate({
            description:
              "Whether the customer is required to complete the field before completing the Checkout Session. Defaults to `false`.",
          }),
          text: Schema.optionalKey(
            Stripepayment_links_resource_custom_fields_text,
          ),
          type: Schema.Union([
            Schema.Literal("dropdown"),
            Schema.Literal("numeric"),
            Schema.Literal("text"),
          ]).annotate({ description: "The type of the field." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_custom_fields",
        title: "PaymentLinksResourceCustomFields",
        description: "",
      }),
  );
export type Stripepayment_links_resource_custom_fields = {
  readonly dropdown?: Stripepayment_links_resource_custom_fields_dropdown;
  readonly key: typeof Schema.String.Type;
  readonly label: Stripepayment_links_resource_custom_fields_label;
  readonly numeric?: Stripepayment_links_resource_custom_fields_numeric;
  readonly optional: typeof Schema.Boolean.Type;
  readonly text?: Stripepayment_links_resource_custom_fields_text;
  readonly type: "dropdown" | "numeric" | "text";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_payment_method_options: Schema.Codec<Stripepayment_links_resource_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_card_payment_method_options,
              ]).annotate({
                description: "Configuration for `card` payment methods.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_payment_method_options",
        title: "PaymentLinksResourcePaymentMethodOptions",
        description: "",
      }),
  );
export type Stripepayment_links_resource_payment_method_options = {
  readonly card?:
    | Stripepayment_links_resource_card_payment_method_options
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources: Schema.Codec<Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("card").annotate({
                description: "The type of the underlying funding source.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources",
        title:
          "PaymentsPrimitivesPaymentRecordsAPIResourcePaymentMethodLinkDetailsResourceFundingSources",
        description: "",
      }),
  );
export type Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources =
  {
    readonly card?: Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources_card;
    readonly type?: "card" | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total: Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({ description: "Total amount." }).check(
              Schema.isInt(),
            ),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description: "Currency for the total amount.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          discounts: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts,
          ),
          extra_charges: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge,
            ).annotate({ description: "Additional charges for the rental." }),
          ),
          rate_per_unit: Schema.optionalKey(
            Schema.Number.annotate({ description: "Rate per unit." }).check(
              Schema.isInt(),
            ),
          ),
          rate_unit: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("kilometers"),
              Schema.Literal("miles"),
            ]).annotate({ description: "Unit for the rate." }),
          ),
          tax: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total",
        title:
          "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRentalSupplementaryTotal",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total =
  {
    readonly amount?: typeof Schema.Number.Type;
    readonly currency?: typeof Schema.String.Type;
    readonly discounts?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_discounts;
    readonly extra_charges?: ReadonlyArray<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_extra_charge>;
    readonly rate_per_unit?: typeof Schema.Number.Type;
    readonly rate_unit?: "kilometers" | "miles";
    readonly tax?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_tax;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total: Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Total price of the lodging reservation in cents.",
            }).check(Schema.isInt()),
          ),
          cash_advances: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Cash advances in cents.",
            }).check(Schema.isInt()),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description: "Currency of the total amount.",
              format: "currency",
            }),
          ),
          discounts: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount,
          ),
          extra_charges: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge,
            ).annotate({ description: "Additional charges for the lodging." }),
          ),
          prepaid_amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Prepaid amount in cents.",
            }).check(Schema.isInt()),
          ),
          tax: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total",
        title:
          "PaymentFlowsIndustryMetadataLodgingDataResourceLodgingSupplementaryTotal",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total =
  {
    readonly amount?: typeof Schema.Number.Type;
    readonly cash_advances?: typeof Schema.Number.Type;
    readonly currency?: typeof Schema.String.Type;
    readonly discounts?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_discount;
    readonly extra_charges?: ReadonlyArray<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_extra_charge>;
    readonly prepaid_amount?: typeof Schema.Number.Type;
    readonly tax?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_tax;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_card_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_card_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          authorization_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The authorization code of the payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          brand: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("amex"),
                Schema.Literal("cartes_bancaires"),
                Schema.Literal("diners"),
                Schema.Literal("discover"),
                Schema.Literal("eftpos_au"),
                Schema.Literal("interac"),
                Schema.Literal("jcb"),
                Schema.Literal("link"),
                Schema.Literal("mastercard"),
                Schema.Literal("unionpay"),
                Schema.Literal("unknown"),
                Schema.Literal("visa"),
              ]).annotate({
                description:
                  "Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          capture_before: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "When using manual capture, a future timestamp at which the charge will be automatically refunded if uncaptured.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
          checks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks,
              ]).annotate({
                description:
                  "Check results by Card networks on Card address and CVC at time of payment.",
              }),
              Schema.Null,
            ]),
          ),
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exp_month: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Two-digit number representing the card's expiration month.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          exp_year: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Four-digit number representing the card's expiration year.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular card number. You can use this attribute to check whether two customers who\u2019ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.\n\n*As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          funding: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("credit"),
                Schema.Literal("debit"),
                Schema.Literal("prepaid"),
                Schema.Literal("unknown"),
              ]).annotate({
                description:
                  "Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          installments: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments,
              ]).annotate({
                description: "Installment details for this payment.",
              }),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The last four digits of the card.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("amex"),
                Schema.Literal("cartes_bancaires"),
                Schema.Literal("diners"),
                Schema.Literal("discover"),
                Schema.Literal("eftpos_au"),
                Schema.Literal("interac"),
                Schema.Literal("jcb"),
                Schema.Literal("link"),
                Schema.Literal("mastercard"),
                Schema.Literal("unionpay"),
                Schema.Literal("unknown"),
                Schema.Literal("visa"),
              ]).annotate({
                description:
                  "Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.",
              }),
              Schema.Null,
            ]),
          ),
          network_advice_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Advice code from the card network for the failed payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network_decline_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Decline code from the card network for the failed payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          network_token: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token,
              ]).annotate({
                description:
                  "If this card has network token credentials, this contains the details of the network token credentials.",
              }),
              Schema.Null,
            ]),
          ),
          network_transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          stored_credential_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("installment"),
                Schema.Literal("recurring"),
                Schema.Literal("unscheduled"),
              ]).annotate({
                description:
                  "The transaction type that was passed for an off-session, Merchant-Initiated transaction, one of `recurring`, `unscheduled`, or `installment`.",
              }),
              Schema.Null,
            ]),
          ),
          three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure,
              ]).annotate({
                description:
                  "Populated if this transaction used 3D Secure authentication.",
              }),
              Schema.Null,
            ]),
          ),
          wallet: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet,
              ]).annotate({
                description:
                  "If this Card is part of a card wallet, this contains the details of the card wallet.",
              }),
              Schema.Null,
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
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_card_details",
        title: "Card payment method detail",
        description: "Details of the card used for this payment attempt.",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_card_details =
  {
    readonly authorization_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly brand?:
      | (
          | "amex"
          | "cartes_bancaires"
          | "diners"
          | "discover"
          | "eftpos_au"
          | "interac"
          | "jcb"
          | "link"
          | "mastercard"
          | "unionpay"
          | "unknown"
          | "visa"
        )
      | typeof Schema.Null.Type;
    readonly capture_before?: typeof Schema.Number.Type;
    readonly checks?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_checks
      | typeof Schema.Null.Type;
    readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly exp_month?: typeof Schema.Number.Type | typeof Schema.Null.Type;
    readonly exp_year?: typeof Schema.Number.Type | typeof Schema.Null.Type;
    readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly funding?:
      | ("credit" | "debit" | "prepaid" | "unknown")
      | typeof Schema.Null.Type;
    readonly installments?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_installments
      | typeof Schema.Null.Type;
    readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly network?:
      | (
          | "amex"
          | "cartes_bancaires"
          | "diners"
          | "discover"
          | "eftpos_au"
          | "interac"
          | "jcb"
          | "link"
          | "mastercard"
          | "unionpay"
          | "unknown"
          | "visa"
        )
      | typeof Schema.Null.Type;
    readonly network_advice_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly network_decline_code?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly network_token?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_network_token
      | typeof Schema.Null.Type;
    readonly network_transaction_id?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly stored_credential_usage?:
      | ("installment" | "recurring" | "unscheduled")
      | typeof Schema.Null.Type;
    readonly three_d_secure?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_three_d_secure
      | typeof Schema.Null.Type;
    readonly wallet?:
      | Stripepayments_primitives_payment_records_resource_payment_method_card_details_resource_wallet
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_invoice_settings: Schema.Codec<Stripepayment_pages_checkout_session_invoice_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_invoice_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Stripetax_id,
                  Stripedeleted_tax_id,
                ]),
              ).annotate({
                description: "The account tax IDs associated with the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description: "Custom fields displayed on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Footer displayed on the invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          issuer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
              }),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          rendering_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_setting_checkout_rendering_options,
              ]).annotate({
                description: "Options for invoice PDF rendering.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_invoice_settings",
        title: "PaymentPagesCheckoutSessionInvoiceSettings",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_invoice_settings = {
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: Stripeconnect_account_reference | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly rendering_options?:
    | Stripeinvoice_setting_checkout_rendering_options
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_invoice_settings: Schema.Codec<Stripepayment_links_resource_invoice_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_invoice_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Stripetax_id,
                  Stripedeleted_tax_id,
                ]),
              ).annotate({
                description: "The account tax IDs associated with the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description:
                  "A list of up to 4 custom fields to be displayed on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Footer to be displayed on the invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          issuer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeconnect_account_reference]).annotate({
                description:
                  "The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.",
              }),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ).annotate({
                description:
                  "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
              }),
              Schema.Null,
            ]),
          ),
          rendering_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_setting_checkout_rendering_options,
              ]).annotate({
                description: "Options for invoice PDF rendering.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_invoice_settings",
        title: "PaymentLinksResourceInvoiceSettings",
        description: "",
      }),
  );
export type Stripepayment_links_resource_invoice_settings = {
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: Stripeconnect_account_reference | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly rendering_options?:
    | Stripeinvoice_setting_checkout_rendering_options
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_subscription_data_invoice_settings: Schema.Codec<Stripepayment_links_resource_subscription_data_invoice_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_subscription_data_invoice_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Stripetax_id,
                  Stripedeleted_tax_id,
                ]),
              ).annotate({
                description:
                  "The account tax IDs associated with the subscription. Will be set on invoices generated by the subscription.",
              }),
              Schema.Null,
            ]),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description:
                  "A list of up to 4 custom fields to be displayed on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Footer to be displayed on the invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          issuer: Stripeconnect_account_reference,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_links_resource_subscription_data_invoice_settings",
        title: "PaymentLinksResourceSubscriptionDataInvoiceSettings",
        description: "",
      }),
  );
export type Stripepayment_links_resource_subscription_data_invoice_settings = {
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer: Stripeconnect_account_reference;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_amount_details: Schema.Codec<Stripepayment_flows_amount_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_amount_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          discount_amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The total discount applied on the transaction represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). An integer greater than 0.\n\nThis field is mutually exclusive with the `amount_details[line_items][#][discount_amount]` field.",
            }).check(Schema.isInt()),
          ),
          error: Schema.optionalKey(
            Stripepayment_flows_amount_details_resource_error,
          ),
          line_items: Schema.optionalKey(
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
              description:
                "A list of line items, each containing information about a product in the PaymentIntent. There is a maximum of 200 line items.",
            }),
          ),
          shipping: Schema.optionalKey(
            Stripepayment_flows_amount_details_resource_shipping,
          ),
          tax: Schema.optionalKey(
            Stripepayment_flows_amount_details_resource_tax,
          ),
          tip: Schema.optionalKey(
            Stripepayment_flows_amount_details_client_resource_tip,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_flows_amount_details",
        title: "PaymentFlowsAmountDetails",
        description: "",
      }),
  );
export type Stripepayment_flows_amount_details = {
  readonly discount_amount?: typeof Schema.Number.Type;
  readonly error?: Stripepayment_flows_amount_details_resource_error;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripepayment_intent_amount_details_line_item>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly shipping?: Stripepayment_flows_amount_details_resource_shipping;
  readonly tax?: Stripepayment_flows_amount_details_resource_tax;
  readonly tip?: Stripepayment_flows_amount_details_client_resource_tip;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_amount_details_client: Schema.Codec<Stripepayment_flows_amount_details_client> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_amount_details_client> =>
      Schema.StructWithRest(
        Schema.Struct({
          error: Schema.optionalKey(
            Stripepayment_flows_amount_details_resource_error,
          ),
          line_items: Schema.optionalKey(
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
              description:
                "A list of line items, each containing information about a product in the PaymentIntent. There is a maximum of 200 line items.",
            }),
          ),
          tip: Schema.optionalKey(
            Stripepayment_flows_amount_details_client_resource_tip,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_flows_amount_details_client",
        title: "PaymentFlowsAmountDetailsClient",
        description: "",
      }),
  );
export type Stripepayment_flows_amount_details_client = {
  readonly error?: Stripepayment_flows_amount_details_resource_error;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripepayment_intent_amount_details_line_item>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly tip?: Stripepayment_flows_amount_details_client_resource_tip;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_shipping_cost: Schema.Codec<Stripepayment_pages_checkout_session_shipping_cost> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_shipping_cost> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_subtotal: Schema.Number.annotate({
            description:
              "Total shipping cost before any discounts or taxes are applied.",
          }).check(Schema.isInt()),
          amount_tax: Schema.Number.annotate({
            description:
              "Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description:
              "Total shipping cost after discounts and taxes are applied.",
          }).check(Schema.isInt()),
          shipping_rate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeshipping_rate,
              ]).annotate({
                description: "The ID of the ShippingRate for this order.",
              }),
              Schema.Null,
            ]),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(Stripeline_items_tax_amount).annotate({
              description: "The taxes applied to the shipping rate.",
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
        identifier: "Stripepayment_pages_checkout_session_shipping_cost",
        title: "PaymentPagesCheckoutSessionShippingCost",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_shipping_cost = {
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_tax: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly shipping_rate?:
    | (typeof Schema.String.Type | Stripeshipping_rate)
    | typeof Schema.Null.Type;
  readonly taxes?: ReadonlyArray<Stripeline_items_tax_amount>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_shipping_option: Schema.Codec<Stripepayment_pages_checkout_session_shipping_option> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_shipping_option> =>
      Schema.StructWithRest(
        Schema.Struct({
          shipping_amount: Schema.Number.annotate({
            description:
              "A non-negative integer in cents representing how much to charge.",
          }).check(Schema.isInt()),
          shipping_rate: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeshipping_rate,
          ]).annotate({ description: "The shipping rate." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_shipping_option",
        title: "PaymentPagesCheckoutSessionShippingOption",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_shipping_option = {
  readonly shipping_amount: typeof Schema.Number.Type;
  readonly shipping_rate: typeof Schema.String.Type | Stripeshipping_rate;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_shipping_option: Schema.Codec<Stripepayment_links_resource_shipping_option> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_shipping_option> =>
      Schema.StructWithRest(
        Schema.Struct({
          shipping_amount: Schema.Number.annotate({
            description:
              "A non-negative integer in cents representing how much to charge.",
          }).check(Schema.isInt()),
          shipping_rate: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeshipping_rate,
          ]).annotate({
            description:
              "The ID of the Shipping Rate to use for this shipping option.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_shipping_option",
        title: "PaymentLinksResourceShippingOption",
        description: "",
      }),
  );
export type Stripepayment_links_resource_shipping_option = {
  readonly shipping_amount: typeof Schema.Number.Type;
  readonly shipping_rate: typeof Schema.String.Type | Stripeshipping_rate;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental: Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental> =>
      Schema.StructWithRest(
        Schema.Struct({
          affiliate: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate,
          ),
          booking_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "The booking number associated with the car rental.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          carrier_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The name of the car rental company.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          customer_service_phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer service phone number of the car rental company.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          days_rented: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Number of days the car is being rented.",
            }).check(Schema.isInt()),
          ),
          distance: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance,
          ),
          drivers: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver,
            ).annotate({
              description:
                "The details of the drivers associated with the rental.",
            }),
          ),
          drop_off: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location,
          ),
          insurances: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance,
            ).annotate({
              description: "Insurance details for the car rental.",
            }),
          ),
          no_show_indicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates if the customer did not keep nor cancel their booking.",
            }),
          ),
          pickup: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location,
          ),
          renter_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Name of the person renting the vehicle.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          total: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total,
          ),
          vehicle: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental",
        title: "PaymentFlowsIndustryMetadataCarRentalDataResourceCarRental",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental =
  {
    readonly affiliate?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_affiliate;
    readonly booking_number?: typeof Schema.String.Type;
    readonly carrier_name?: typeof Schema.String.Type;
    readonly customer_service_phone_number?: typeof Schema.String.Type;
    readonly days_rented?: typeof Schema.Number.Type;
    readonly distance?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_distance;
    readonly drivers?: ReadonlyArray<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_driver>;
    readonly drop_off?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location;
    readonly insurances?: ReadonlyArray<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_insurance>;
    readonly no_show_indicator?: typeof Schema.Boolean.Type;
    readonly pickup?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_location;
    readonly renter_name?: typeof Schema.String.Type;
    readonly total?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_total;
    readonly vehicle?: Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental_supplementary_vehicle;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_industry_metadata_lodging_data_resource_lodging: Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging> =>
      Schema.StructWithRest(
        Schema.Struct({
          accommodation: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation,
          ),
          affiliate: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate,
          ),
          booking_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "Booking confirmation number for the lodging.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          checkin_at: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Check-in date.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
          checkout_at: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Check-out date.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
          customer_service_phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customer service phone number for the lodging company.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          fire_safety_act_compliance_indicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the lodging is compliant with any hotel fire safety regulations.",
            }),
          ),
          guests: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest,
            ).annotate({ description: "List of guests for the lodging." }),
          ),
          host: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host,
          ),
          insurances: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance,
            ).annotate({ description: "List of insurances for the lodging." }),
          ),
          no_show_indicator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the renter is a no-show.",
            }),
          ),
          renter_id_number: Schema.optionalKey(
            Schema.String.annotate({
              description: "Renter ID number for the lodging.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          renter_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "Renter name for the lodging.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          total: Schema.optionalKey(
            Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_flows_industry_metadata_lodging_data_resource_lodging",
        title: "PaymentFlowsIndustryMetadataLodgingDataResourceLodging",
        description: "",
      }),
  );
export type Stripepayment_flows_industry_metadata_lodging_data_resource_lodging =
  {
    readonly accommodation?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_accommodation;
    readonly affiliate?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_affiliate;
    readonly booking_number?: typeof Schema.String.Type;
    readonly checkin_at?: typeof Schema.Number.Type;
    readonly checkout_at?: typeof Schema.Number.Type;
    readonly customer_service_phone_number?: typeof Schema.String.Type;
    readonly fire_safety_act_compliance_indicator?: typeof Schema.Boolean.Type;
    readonly guests?: ReadonlyArray<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_guest>;
    readonly host?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_host;
    readonly insurances?: ReadonlyArray<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_insurance>;
    readonly no_show_indicator?: typeof Schema.Boolean.Type;
    readonly renter_id_number?: typeof Schema.String.Type;
    readonly renter_name?: typeof Schema.String.Type;
    readonly total?: Stripepayment_flows_industry_metadata_lodging_data_resource_lodging_supplementary_total;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_invoice_creation: Schema.Codec<Stripepayment_pages_checkout_session_invoice_creation> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_invoice_creation> =>
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description:
              "Indicates whether invoice creation is enabled for the Checkout Session.",
          }),
          invoice_data: Stripepayment_pages_checkout_session_invoice_settings,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_invoice_creation",
        title: "PaymentPagesCheckoutSessionInvoiceCreation",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_invoice_creation = {
  readonly enabled: typeof Schema.Boolean.Type;
  readonly invoice_data: Stripepayment_pages_checkout_session_invoice_settings;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_invoice_creation: Schema.Codec<Stripepayment_links_resource_invoice_creation> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_invoice_creation> =>
      Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: "Enable creating an invoice on successful payment.",
          }),
          invoice_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_invoice_settings,
              ]).annotate({
                description:
                  "Configuration for the invoice. Default invoice values will be used if unspecified.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_invoice_creation",
        title: "PaymentLinksResourceInvoiceCreation",
        description: "",
      }),
  );
export type Stripepayment_links_resource_invoice_creation = {
  readonly enabled: typeof Schema.Boolean.Type;
  readonly invoice_data?:
    | Stripepayment_links_resource_invoice_settings
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_links_resource_subscription_data: Schema.Codec<Stripepayment_links_resource_subscription_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_subscription_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The subscription's description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice_settings:
            Stripepayment_links_resource_subscription_data_invoice_settings,
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that will set metadata on [Subscriptions](https://docs.stripe.com/api/subscriptions) generated from this payment link.",
          }),
          trial_period_days: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Integer representing the number of trial period days before the customer is charged for the first time.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          trial_settings: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripesubscriptions_trials_resource_trial_settings,
              ]).annotate({
                description: "Settings related to subscription trials.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_links_resource_subscription_data",
        title: "PaymentLinksResourceSubscriptionData",
        description: "",
      }),
  );
export type Stripepayment_links_resource_subscription_data = {
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly invoice_settings: Stripepayment_links_resource_subscription_data_invoice_settings;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly trial_period_days?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly trial_settings?:
    | Stripesubscriptions_trials_resource_trial_settings
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_discount: Schema.Codec<Stripepayment_pages_checkout_session_discount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_discount> =>
      Schema.StructWithRest(
        Schema.Struct({
          coupon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecoupon,
              ]).annotate({
                description: "Coupon attached to the Checkout Session.",
              }),
              Schema.Null,
            ]),
          ),
          promotion_code: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepromotion_code,
              ]).annotate({
                description: "Promotion code attached to the Checkout Session.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_pages_checkout_session_discount",
        title: "PaymentPagesCheckoutSessionDiscount",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_discount = {
  readonly coupon?:
    | (typeof Schema.String.Type | Stripecoupon)
    | typeof Schema.Null.Type;
  readonly promotion_code?:
    | (typeof Schema.String.Type | Stripepromotion_code)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_flows_payment_details: Schema.Codec<Stripepayment_flows_payment_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_flows_payment_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          car_rental_data: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental,
            ),
          ),
          customer_reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique value to identify the customer. This field is available only for card payments.\n\nThis field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          lodging_data: Schema.optionalKey(
            Schema.Array(
              Stripepayment_flows_industry_metadata_lodging_data_resource_lodging,
            ),
          ),
          order_reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique value assigned by the business to identify the transaction. Required for L2 and L3 rates.\n\nFor Cards, this field is truncated to 25 alphanumeric characters, excluding spaces, before being sent to card networks. For Klarna, this field is truncated to 255 characters and is visible to customers when they view the order in the Klarna app.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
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
        identifier: "Stripepayment_flows_payment_details",
        title: "PaymentFlowsPaymentDetails",
        description: "",
      }),
  );
export type Stripepayment_flows_payment_details = {
  readonly car_rental_data?: ReadonlyArray<Stripepayment_flows_industry_metadata_car_rental_data_resource_car_rental>;
  readonly customer_reference?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly lodging_data?: ReadonlyArray<Stripepayment_flows_industry_metadata_lodging_data_resource_lodging>;
  readonly order_reference?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayments_primitives_payment_records_resource_payment_method_details: Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayments_primitives_payment_records_resource_payment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          ach_credit_transfer: Schema.optionalKey(
            Stripepayment_method_details_ach_credit_transfer,
          ),
          ach_debit: Schema.optionalKey(Stripepayment_method_details_ach_debit),
          acss_debit: Schema.optionalKey(
            Stripepayment_method_details_payment_record_acss_debit,
          ),
          affirm: Schema.optionalKey(
            Stripepayment_method_details_payment_record_affirm,
          ),
          afterpay_clearpay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_afterpay_clearpay,
          ),
          alipay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_alipay,
          ),
          alma: Schema.optionalKey(
            Stripepayment_method_details_payment_record_alma,
          ),
          amazon_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_amazon_pay,
          ),
          au_becs_debit: Schema.optionalKey(
            Stripepayment_method_details_payment_record_au_becs_debit,
          ),
          bacs_debit: Schema.optionalKey(
            Stripepayment_method_details_payment_record_bacs_debit,
          ),
          bancontact: Schema.optionalKey(
            Stripepayment_method_details_payment_record_bancontact,
          ),
          billie: Schema.optionalKey(
            Stripepayment_method_details_payment_record_billie,
          ),
          billing_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_billing_details,
              ]).annotate({
                description:
                  "The billing details associated with the method of payment.",
              }),
              Schema.Null,
            ]),
          ),
          bizum: Schema.optionalKey(
            Stripepayment_method_details_payment_record_bizum,
          ),
          blik: Schema.optionalKey(
            Stripepayment_method_details_payment_record_blik,
          ),
          boleto: Schema.optionalKey(
            Stripepayment_method_details_payment_record_boleto,
          ),
          card: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_card_details,
          ),
          card_present: Schema.optionalKey(
            Stripepayment_method_details_card_present,
          ),
          cashapp: Schema.optionalKey(
            Stripepayment_method_details_payment_record_cashapp,
          ),
          crypto: Schema.optionalKey(Stripepayment_method_details_crypto),
          custom: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_custom_details,
          ),
          customer_balance: Schema.optionalKey(
            Stripepayment_method_details_customer_balance,
          ),
          eps: Schema.optionalKey(
            Stripepayment_method_details_payment_record_eps,
          ),
          fpx: Schema.optionalKey(Stripepayment_method_details_fpx),
          giropay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_giropay,
          ),
          grabpay: Schema.optionalKey(Stripepayment_method_details_grabpay),
          ideal: Schema.optionalKey(
            Stripepayment_method_details_payment_record_ideal,
          ),
          interac_present: Schema.optionalKey(
            Stripepayment_method_details_interac_present,
          ),
          kakao_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_kakao_pay,
          ),
          klarna: Schema.optionalKey(
            Stripepayment_method_details_payment_record_klarna,
          ),
          konbini: Schema.optionalKey(
            Stripepayment_method_details_payment_record_konbini,
          ),
          kr_card: Schema.optionalKey(Stripepayment_method_details_kr_card),
          link: Schema.optionalKey(
            Stripepayment_method_details_payment_record_link,
          ),
          mb_way: Schema.optionalKey(
            Stripepayment_method_details_payment_record_mb_way,
          ),
          mobilepay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_mobilepay,
          ),
          momo: Schema.optionalKey(
            Stripepayment_method_details_payment_record_momo,
          ),
          multibanco: Schema.optionalKey(
            Stripepayment_method_details_payment_record_multibanco,
          ),
          naver_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_naver_pay,
          ),
          nz_bank_account: Schema.optionalKey(
            Stripepayment_method_details_payment_record_nz_bank_account,
          ),
          oxxo: Schema.optionalKey(
            Stripepayment_method_details_payment_record_oxxo,
          ),
          p24: Schema.optionalKey(
            Stripepayment_method_details_payment_record_p24,
          ),
          pay_by_bank: Schema.optionalKey(
            Stripepayment_method_details_payment_record_pay_by_bank,
          ),
          payco: Schema.optionalKey(
            Stripepayment_method_details_payment_record_payco,
          ),
          payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the Stripe PaymentMethod used to make this payment.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          paynow: Schema.optionalKey(
            Stripepayment_method_details_payment_record_paynow,
          ),
          paypal: Schema.optionalKey(Stripepayment_method_details_paypal),
          paypay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_paypay,
          ),
          payto: Schema.optionalKey(
            Stripepayment_method_details_payment_record_payto,
          ),
          pix: Schema.optionalKey(
            Stripepayment_method_details_payment_record_pix,
          ),
          promptpay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_promptpay,
          ),
          revolut_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_revolut_pay,
          ),
          samsung_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_samsung_pay,
          ),
          satispay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_satispay,
          ),
          scalapay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_scalapay,
          ),
          sepa_debit: Schema.optionalKey(
            Stripepayment_method_details_payment_record_sepa_debit,
          ),
          sequra: Schema.optionalKey(
            Stripepayment_method_details_payment_record_sequra,
          ),
          sofort: Schema.optionalKey(
            Stripepayment_method_details_payment_record_sofort,
          ),
          stripe_account: Schema.optionalKey(
            Stripepayment_method_details_stripe_account,
          ),
          sunbit: Schema.optionalKey(
            Stripepayment_method_details_payment_record_sunbit,
          ),
          swish: Schema.optionalKey(
            Stripepayment_method_details_payment_record_swish,
          ),
          twint: Schema.optionalKey(
            Stripepayment_method_details_payment_record_twint,
          ),
          type: Schema.String.annotate({
            description:
              "The type of transaction-specific details of the payment method used in the payment. See [PaymentMethod.type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type) for the full list of possible types.\nAn additional hash is included on `payment_method_details` with a name matching this value.\nIt contains information specific to the payment method.",
          }).check(Schema.isMaxCodePoints(5000)),
          upi: Schema.optionalKey(
            Stripepayment_method_details_payment_record_upi,
          ),
          us_bank_account: Schema.optionalKey(
            Stripepayment_method_details_payment_record_us_bank_account,
          ),
          wechat: Schema.optionalKey(Stripepayment_method_details_wechat),
          wechat_pay: Schema.optionalKey(
            Stripepayment_method_details_payment_record_wechat_pay,
          ),
          wero: Schema.optionalKey(
            Stripepayment_method_details_payment_record_wero,
          ),
          zip: Schema.optionalKey(
            Stripepayment_method_details_payment_record_zip,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayments_primitives_payment_records_resource_payment_method_details",
        title: "Payment method detail",
        description:
          "Details about the Payment Method used in this payment attempt.",
      }),
  );
export type Stripepayments_primitives_payment_records_resource_payment_method_details =
  {
    readonly ach_credit_transfer?: Stripepayment_method_details_ach_credit_transfer;
    readonly ach_debit?: Stripepayment_method_details_ach_debit;
    readonly acss_debit?: Stripepayment_method_details_payment_record_acss_debit;
    readonly affirm?: Stripepayment_method_details_payment_record_affirm;
    readonly afterpay_clearpay?: Stripepayment_method_details_payment_record_afterpay_clearpay;
    readonly alipay?: Stripepayment_method_details_payment_record_alipay;
    readonly alma?: Stripepayment_method_details_payment_record_alma;
    readonly amazon_pay?: Stripepayment_method_details_payment_record_amazon_pay;
    readonly au_becs_debit?: Stripepayment_method_details_payment_record_au_becs_debit;
    readonly bacs_debit?: Stripepayment_method_details_payment_record_bacs_debit;
    readonly bancontact?: Stripepayment_method_details_payment_record_bancontact;
    readonly billie?: Stripepayment_method_details_payment_record_billie;
    readonly billing_details?:
      | Stripepayments_primitives_payment_records_resource_billing_details
      | typeof Schema.Null.Type;
    readonly bizum?: Stripepayment_method_details_payment_record_bizum;
    readonly blik?: Stripepayment_method_details_payment_record_blik;
    readonly boleto?: Stripepayment_method_details_payment_record_boleto;
    readonly card?: Stripepayments_primitives_payment_records_resource_payment_method_card_details;
    readonly card_present?: Stripepayment_method_details_card_present;
    readonly cashapp?: Stripepayment_method_details_payment_record_cashapp;
    readonly crypto?: Stripepayment_method_details_crypto;
    readonly custom?: Stripepayments_primitives_payment_records_resource_payment_method_custom_details;
    readonly customer_balance?: Stripepayment_method_details_customer_balance;
    readonly eps?: Stripepayment_method_details_payment_record_eps;
    readonly fpx?: Stripepayment_method_details_fpx;
    readonly giropay?: Stripepayment_method_details_payment_record_giropay;
    readonly grabpay?: Stripepayment_method_details_grabpay;
    readonly ideal?: Stripepayment_method_details_payment_record_ideal;
    readonly interac_present?: Stripepayment_method_details_interac_present;
    readonly kakao_pay?: Stripepayment_method_details_payment_record_kakao_pay;
    readonly klarna?: Stripepayment_method_details_payment_record_klarna;
    readonly konbini?: Stripepayment_method_details_payment_record_konbini;
    readonly kr_card?: Stripepayment_method_details_kr_card;
    readonly link?: Stripepayment_method_details_payment_record_link;
    readonly mb_way?: Stripepayment_method_details_payment_record_mb_way;
    readonly mobilepay?: Stripepayment_method_details_payment_record_mobilepay;
    readonly momo?: Stripepayment_method_details_payment_record_momo;
    readonly multibanco?: Stripepayment_method_details_payment_record_multibanco;
    readonly naver_pay?: Stripepayment_method_details_payment_record_naver_pay;
    readonly nz_bank_account?: Stripepayment_method_details_payment_record_nz_bank_account;
    readonly oxxo?: Stripepayment_method_details_payment_record_oxxo;
    readonly p24?: Stripepayment_method_details_payment_record_p24;
    readonly pay_by_bank?: Stripepayment_method_details_payment_record_pay_by_bank;
    readonly payco?: Stripepayment_method_details_payment_record_payco;
    readonly payment_method?:
      | typeof Schema.String.Type
      | typeof Schema.Null.Type;
    readonly paynow?: Stripepayment_method_details_payment_record_paynow;
    readonly paypal?: Stripepayment_method_details_paypal;
    readonly paypay?: Stripepayment_method_details_payment_record_paypay;
    readonly payto?: Stripepayment_method_details_payment_record_payto;
    readonly pix?: Stripepayment_method_details_payment_record_pix;
    readonly promptpay?: Stripepayment_method_details_payment_record_promptpay;
    readonly revolut_pay?: Stripepayment_method_details_payment_record_revolut_pay;
    readonly samsung_pay?: Stripepayment_method_details_payment_record_samsung_pay;
    readonly satispay?: Stripepayment_method_details_payment_record_satispay;
    readonly scalapay?: Stripepayment_method_details_payment_record_scalapay;
    readonly sepa_debit?: Stripepayment_method_details_payment_record_sepa_debit;
    readonly sequra?: Stripepayment_method_details_payment_record_sequra;
    readonly sofort?: Stripepayment_method_details_payment_record_sofort;
    readonly stripe_account?: Stripepayment_method_details_stripe_account;
    readonly sunbit?: Stripepayment_method_details_payment_record_sunbit;
    readonly swish?: Stripepayment_method_details_payment_record_swish;
    readonly twint?: Stripepayment_method_details_payment_record_twint;
    readonly type: typeof Schema.String.Type;
    readonly upi?: Stripepayment_method_details_payment_record_upi;
    readonly us_bank_account?: Stripepayment_method_details_payment_record_us_bank_account;
    readonly wechat?: Stripepayment_method_details_wechat;
    readonly wechat_pay?: Stripepayment_method_details_payment_record_wechat_pay;
    readonly wero?: Stripepayment_method_details_payment_record_wero;
    readonly zip?: Stripepayment_method_details_payment_record_zip;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_total_details_resource_breakdown: Schema.Codec<Stripepayment_pages_checkout_session_total_details_resource_breakdown> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_total_details_resource_breakdown> =>
      Schema.StructWithRest(
        Schema.Struct({
          discounts: Schema.Array(Stripeline_items_discount_amount).annotate({
            description: "The aggregated discounts.",
          }),
          taxes: Schema.Array(Stripeline_items_tax_amount).annotate({
            description: "The aggregated tax amounts by rate.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_pages_checkout_session_total_details_resource_breakdown",
        title: "PaymentPagesCheckoutSessionTotalDetailsResourceBreakdown",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_total_details_resource_breakdown =
  {
    readonly discounts: ReadonlyArray<Stripeline_items_discount_amount>;
    readonly taxes: ReadonlyArray<Stripeline_items_tax_amount>;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_record: Schema.Codec<Stripepayment_record> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_record> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Stripepayments_primitives_payment_records_resource_amount,
          amount_authorized:
            Stripepayments_primitives_payment_records_resource_amount,
          amount_canceled:
            Stripepayments_primitives_payment_records_resource_amount,
          amount_failed:
            Stripepayments_primitives_payment_records_resource_amount,
          amount_guaranteed:
            Stripepayments_primitives_payment_records_resource_amount,
          amount_refunded:
            Stripepayments_primitives_payment_records_resource_amount,
          amount_requested:
            Stripepayments_primitives_payment_records_resource_amount,
          application: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the Connect application that created the PaymentRecord.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          customer_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_customer_details,
              ]).annotate({
                description: "Customer information for this payment.",
              }),
              Schema.Null,
            ]),
          ),
          customer_presence: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("off_session"),
                Schema.Literal("on_session"),
              ]).annotate({
                description:
                  "Indicates whether the customer was present in your checkout flow during this payment.",
              }),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          latest_payment_attempt_record: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the latest Payment Attempt Record attached to this Payment Record.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          object: Schema.Literal("payment_record").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          payment_method_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_details,
              ]).annotate({
                description:
                  "Information about the Payment Method debited for this payment.",
              }),
              Schema.Null,
            ]),
          ),
          processor_details:
            Stripepayments_primitives_payment_records_resource_processor_details,
          reported_by: Schema.Union([
            Schema.Literal("self"),
            Schema.Literal("stripe"),
          ]).annotate({ description: "Indicates who reported the payment." }),
          shipping_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_shipping_details,
              ]).annotate({
                description: "Shipping information for this payment.",
              }),
              Schema.Null,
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
        identifier: "Stripepayment_record",
        title: "Payment Record",
        description:
          "A Payment Record is a resource that allows you to represent payments that occur on- or off-Stripe.\nFor example, you can create a Payment Record to model a payment made on a different payment processor,\nin order to mark an Invoice as paid and a Subscription as active. Payment Records consist of one or\nmore Payment Attempt Records, which represent individual attempts made on a payment network.",
      }),
  );
export type Stripepayment_record = {
  readonly amount: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_authorized: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_canceled: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_failed: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_guaranteed: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_refunded: Stripepayments_primitives_payment_records_resource_amount;
  readonly amount_requested: Stripepayments_primitives_payment_records_resource_amount;
  readonly application?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly customer_details?:
    | Stripepayments_primitives_payment_records_resource_customer_details
    | typeof Schema.Null.Type;
  readonly customer_presence?:
    | ("off_session" | "on_session")
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly latest_payment_attempt_record?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "payment_record";
  readonly payment_method_details?:
    | Stripepayments_primitives_payment_records_resource_payment_method_details
    | typeof Schema.Null.Type;
  readonly processor_details: Stripepayments_primitives_payment_records_resource_processor_details;
  readonly reported_by: "self" | "stripe";
  readonly shipping_details?:
    | Stripepayments_primitives_payment_records_resource_shipping_details
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_pages_checkout_session_total_details: Schema.Codec<Stripepayment_pages_checkout_session_total_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_pages_checkout_session_total_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_discount: Schema.Number.annotate({
            description: "This is the sum of all the discounts.",
          }).check(Schema.isInt()),
          amount_shipping: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "This is the sum of all the shipping amounts.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          amount_tax: Schema.Number.annotate({
            description: "This is the sum of all the tax amounts.",
          }).check(Schema.isInt()),
          breakdown: Schema.optionalKey(
            Stripepayment_pages_checkout_session_total_details_resource_breakdown,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_pages_checkout_session_total_details",
        title: "PaymentPagesCheckoutSessionTotalDetails",
        description: "",
      }),
  );
export type Stripepayment_pages_checkout_session_total_details = {
  readonly amount_discount: typeof Schema.Number.Type;
  readonly amount_shipping?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly amount_tax: typeof Schema.Number.Type;
  readonly breakdown?: Stripepayment_pages_checkout_session_total_details_resource_breakdown;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_source: Schema.Codec<Stripepayment_source> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_source> =>
      Schema.Union([
        Stripeaccount,
        Stripebank_account,
        Stripecard,
        Stripesource,
      ]).annotate({ identifier: "Stripepayment_source", title: "Polymorphic" }),
  );
export type Stripepayment_source =
  | Stripeaccount
  | Stripebank_account
  | Stripecard
  | Stripesource;
export const Stripepayment_links_resource_transfer_data: Schema.Codec<Stripepayment_links_resource_transfer_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_links_resource_transfer_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount in cents (or local equivalent) that will be transferred to the destination account. By default, the entire amount is transferred to the destination.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          destination: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripeaccount,
          ]).annotate({
            description: "The connected account receiving the transfer.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_links_resource_transfer_data",
        title: "PaymentLinksResourceTransferData",
        description: "",
      }),
  );
export type Stripepayment_links_resource_transfer_data = {
  readonly amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly destination: typeof Schema.String.Type | Stripeaccount;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_link: Schema.Codec<Stripepayment_link> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_link> =>
      Schema.StructWithRest(
        Schema.Struct({
          active: Schema.Boolean.annotate({
            description:
              "Whether the payment link's `url` is active. If `false`, customers visiting the URL will be shown a page saying that the link has been deactivated.",
          }),
          after_completion: Stripepayment_links_resource_after_completion,
          allow_promotion_codes: Schema.Boolean.annotate({
            description: "Whether user redeemable promotion codes are enabled.",
          }),
          application: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeapplication,
                Stripedeleted_application,
              ]).annotate({
                description:
                  "The ID of the Connect application that created the Payment Link.",
              }),
              Schema.Null,
            ]),
          ),
          application_fee_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount of the application fee (if any) that will be requested to be applied to the payment and transferred to the application owner's Stripe account.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          application_fee_percent: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account.",
              }).check(Schema.isFinite()),
              Schema.Null,
            ]),
          ),
          automatic_tax: Stripepayment_links_resource_automatic_tax,
          billing_address_collection: Schema.Union([
            Schema.Literal("auto"),
            Schema.Literal("required"),
          ]).annotate({
            description:
              "Configuration for collecting the customer's billing address. Defaults to `auto`.",
          }),
          consent_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_consent_collection,
              ]).annotate({
                description:
                  "When set, provides configuration to gather active consent from customers.",
              }),
              Schema.Null,
            ]),
          ),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          custom_fields: Schema.Array(
            Stripepayment_links_resource_custom_fields,
          ).annotate({
            description:
              "Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
          }),
          custom_text: Stripepayment_links_resource_custom_text,
          customer_creation: Schema.Union([
            Schema.Literal("always"),
            Schema.Literal("if_required"),
          ]).annotate({
            description: "Configuration for Customer creation during checkout.",
          }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          inactive_message: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The custom message to be displayed to a customer when a payment link is no longer active.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice_creation: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_invoice_creation,
              ]).annotate({
                description:
                  "Configuration for creating invoice for payment mode payment links.",
              }),
              Schema.Null,
            ]),
          ),
          line_items: Schema.optionalKey(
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
              title: "PaymentLinksResourceListLineItems",
              description: "The line items representing what is being sold.",
            }),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          managed_payments: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesmor_resource_managed_payments]).annotate({
                description:
                  "Settings for Managed Payments for this Payment Link and resulting [CheckoutSessions](/api/checkout/sessions/object), [PaymentIntents](/api/payment_intents/object), [Invoices](/api/invoices/object), and [Subscriptions](/api/subscriptions/object).",
              }),
              Schema.Null,
            ]),
          ),
          metadata: Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ).annotate({
            description:
              "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
          }),
          name_collection: Schema.optionalKey(
            Stripepayment_links_resource_name_collection,
          ),
          object: Schema.Literal("payment_link").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          on_behalf_of: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeaccount,
              ]).annotate({
                description:
                  "The account on behalf of which to charge. See the [Connect documentation](https://support.stripe.com/questions/sending-invoices-on-behalf-of-connected-accounts) for details.",
              }),
              Schema.Null,
            ]),
          ),
          optional_items: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripepayment_links_resource_optional_item).annotate(
                {
                  description:
                    "The optional items presented to the customer at checkout.",
                },
              ),
              Schema.Null,
            ]),
          ),
          payment_intent_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_payment_intent_data,
              ]).annotate({
                description:
                  "Indicates the parameters to be passed to PaymentIntent creation during checkout.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_collection: Schema.Union([
            Schema.Literal("always"),
            Schema.Literal("if_required"),
          ]).annotate({
            description:
              "Configuration for collecting a payment method during checkout. Defaults to `always`.",
          }),
          payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_payment_method_options,
              ]).annotate({
                description: "Payment-method-specific configuration.",
              }),
              Schema.Null,
            ]),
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
              ).annotate({
                description:
                  "The list of payment method types that customers can use. When `null`, Stripe will dynamically show relevant payment methods you've enabled in your [payment method settings](https://dashboard.stripe.com/settings/payment_methods).",
              }),
              Schema.Null,
            ]),
          ),
          phone_number_collection:
            Stripepayment_links_resource_phone_number_collection,
          restrictions: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_restrictions,
              ]).annotate({
                description:
                  "Settings that restrict the usage of a payment link.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_address_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_shipping_address_collection,
              ]).annotate({
                description:
                  "Configuration for collecting the customer's shipping address.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_options: Schema.Array(
            Stripepayment_links_resource_shipping_option,
          ).annotate({
            description: "The shipping rate options applied to the session.",
          }),
          submit_type: Schema.Union([
            Schema.Literal("auto"),
            Schema.Literal("book"),
            Schema.Literal("donate"),
            Schema.Literal("pay"),
            Schema.Literal("subscribe"),
          ]).annotate({
            description:
              "Indicates the type of transaction being performed which customizes relevant text on the page, such as the submit button.",
          }),
          subscription_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_subscription_data,
              ]).annotate({
                description:
                  "When creating a subscription, the specified configuration data will be used. There must be at least one line item with a recurring price to use `subscription_data`.",
              }),
              Schema.Null,
            ]),
          ),
          tax_id_collection: Stripepayment_links_resource_tax_id_collection,
          transfer_data: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_links_resource_transfer_data,
              ]).annotate({
                description:
                  "The account (if any) the payments will be attributed to for tax reporting, and where funds from each payment will be transferred to.",
              }),
              Schema.Null,
            ]),
          ),
          url: Schema.String.annotate({
            description: "The public URL that can be shared with customers.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_link",
        title: "Payment Link",
        description:
          "A payment link is a shareable URL that will take your customers to a hosted payment page. A payment link can be shared and used multiple times.\n\nWhen a customer opens a payment link it will open a new [checkout session](https://docs.stripe.com/api/checkout/sessions) to render the payment page. You can use [checkout session events](https://docs.stripe.com/api/events/types#event_types-checkout.session.completed) to track payments through payment links.\n\nRelated guide: [Payment Links API](https://docs.stripe.com/payment-links)",
      }),
  );
export type Stripepayment_link = {
  readonly active: typeof Schema.Boolean.Type;
  readonly after_completion: Stripepayment_links_resource_after_completion;
  readonly allow_promotion_codes: typeof Schema.Boolean.Type;
  readonly application?:
    | (
        | typeof Schema.String.Type
        | Stripeapplication
        | Stripedeleted_application
      )
    | typeof Schema.Null.Type;
  readonly application_fee_amount?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly application_fee_percent?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly automatic_tax: Stripepayment_links_resource_automatic_tax;
  readonly billing_address_collection: "auto" | "required";
  readonly consent_collection?:
    | Stripepayment_links_resource_consent_collection
    | typeof Schema.Null.Type;
  readonly currency: typeof Schema.String.Type;
  readonly custom_fields: ReadonlyArray<Stripepayment_links_resource_custom_fields>;
  readonly custom_text: Stripepayment_links_resource_custom_text;
  readonly customer_creation: "always" | "if_required";
  readonly id: typeof Schema.String.Type;
  readonly inactive_message?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly invoice_creation?:
    | Stripepayment_links_resource_invoice_creation
    | typeof Schema.Null.Type;
  readonly line_items?: {
    readonly data: ReadonlyArray<Stripeitem>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly managed_payments?:
    | Stripesmor_resource_managed_payments
    | typeof Schema.Null.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly name_collection?: Stripepayment_links_resource_name_collection;
  readonly object: "payment_link";
  readonly on_behalf_of?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly optional_items?:
    | ReadonlyArray<Stripepayment_links_resource_optional_item>
    | typeof Schema.Null.Type;
  readonly payment_intent_data?:
    | Stripepayment_links_resource_payment_intent_data
    | typeof Schema.Null.Type;
  readonly payment_method_collection: "always" | "if_required";
  readonly payment_method_options?:
    | Stripepayment_links_resource_payment_method_options
    | typeof Schema.Null.Type;
  readonly payment_method_types?:
    | ReadonlyArray<
        | "affirm"
        | "afterpay_clearpay"
        | "alipay"
        | "alma"
        | "au_becs_debit"
        | "bacs_debit"
        | "bancontact"
        | "billie"
        | "bizum"
        | "blik"
        | "boleto"
        | "card"
        | "cashapp"
        | "eps"
        | "fpx"
        | "giropay"
        | "grabpay"
        | "ideal"
        | "klarna"
        | "konbini"
        | "link"
        | "mb_way"
        | "mobilepay"
        | "multibanco"
        | "oxxo"
        | "p24"
        | "pay_by_bank"
        | "paynow"
        | "paypal"
        | "paypay"
        | "payto"
        | "pix"
        | "promptpay"
        | "satispay"
        | "scalapay"
        | "sepa_debit"
        | "sequra"
        | "sofort"
        | "sunbit"
        | "swish"
        | "twint"
        | "upi"
        | "us_bank_account"
        | "wechat_pay"
        | "wero"
        | "zip"
      >
    | typeof Schema.Null.Type;
  readonly phone_number_collection: Stripepayment_links_resource_phone_number_collection;
  readonly restrictions?:
    | Stripepayment_links_resource_restrictions
    | typeof Schema.Null.Type;
  readonly shipping_address_collection?:
    | Stripepayment_links_resource_shipping_address_collection
    | typeof Schema.Null.Type;
  readonly shipping_options: ReadonlyArray<Stripepayment_links_resource_shipping_option>;
  readonly submit_type: "auto" | "book" | "donate" | "pay" | "subscribe";
  readonly subscription_data?:
    | Stripepayment_links_resource_subscription_data
    | typeof Schema.Null.Type;
  readonly tax_id_collection: Stripepayment_links_resource_tax_id_collection;
  readonly transfer_data?:
    | Stripepayment_links_resource_transfer_data
    | typeof Schema.Null.Type;
  readonly url: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
