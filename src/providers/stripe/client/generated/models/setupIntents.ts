// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaccount } from "./accounts.js";
import {
  Stripeapi_errors,
  Stripeapplication,
  Stripelinked_account_options_common,
  Stripemandate,
  Stripesmor_resource_managed_payments,
  Stripethree_d_secure_details,
} from "./common.js";
import { Stripecustomer, Stripedeleted_customer } from "./customers.js";
import {
  Stripepayment_intent_next_action_blik_authorize,
  Stripepayment_intent_next_action_cashapp_handle_redirect_or_display_qr_code,
  Stripepayment_intent_next_action_upi_handle_redirect_or_display_qr_code,
} from "./paymentIntents.js";
import {
  Stripepayment_method_details_card_present_offline,
  Stripepayment_method_details_card_wallet_apple_pay,
  Stripepayment_method_details_card_wallet_google_pay,
} from "./paymentMethodDetails.js";
import {
  Stripepayment_method_options_mandate_options_pix,
  Stripepayment_method_options_mandate_options_upi,
  Stripepayment_method_options_us_bank_account_mandate_options,
} from "./paymentMethodOptions.js";
import {
  Stripepayment_method,
  Stripepayment_method_config_biz_payment_method_configuration_details,
} from "./paymentMethods.js";
import {
  Stripepayment_flows_automatic_payment_methods_setup_intent,
  Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details,
} from "./payments.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripesetup_intent_next_action_pix_display_qr_code =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.String.annotate({
          description:
            "The raw data string used to generate QR code, it should be used together with QR code library.",
        }).check(Schema.isMaxCodePoints(5000)),
        expires_at: Schema.Number.annotate({
          description: "The date (unix timestamp) when the PIX expires.",
          format: "unix-time",
        }).check(Schema.isInt()),
        hosted_instructions_url: Schema.String.annotate({
          description:
            "The URL to the hosted pix instructions page, which allows customers to view the pix QR code.",
        }).check(Schema.isMaxCodePoints(5000)),
        image_url_png: Schema.String.annotate({
          description: "The image_url_png string used to render png QR code",
        }).check(Schema.isMaxCodePoints(5000)),
        image_url_svg: Schema.String.annotate({
          description: "The image_url_svg string used to render svg QR code",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripesetup_intent_next_action_pix_display_qr_code",
      title: "SetupIntentNextActionPixDisplayQrCode",
      description: "",
    }),
  );
export type Stripesetup_intent_next_action_pix_display_qr_code =
  typeof Stripesetup_intent_next_action_pix_display_qr_code.Type;
export const Stripesetup_intent_next_action_redirect_to_url =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        return_url: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        url: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The URL you must redirect your customer to in order to authenticate.",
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
      identifier: "Stripesetup_intent_next_action_redirect_to_url",
      title: "SetupIntentNextActionRedirectToUrl",
      description: "",
    }),
  );
export type Stripesetup_intent_next_action_redirect_to_url =
  typeof Stripesetup_intent_next_action_redirect_to_url.Type;
export const Stripesetup_intent_next_action_verify_with_microdeposits =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        arrival_date: Schema.Number.annotate({
          description:
            "The timestamp when the microdeposits are expected to land. Null for instant microdeposits.",
          format: "unix-time",
        }).check(Schema.isInt()),
        hosted_verification_url: Schema.String.annotate({
          description:
            "The URL for the hosted verification page, which allows customers to verify their bank account.",
        }).check(Schema.isMaxCodePoints(5000)),
        microdeposit_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("amounts"),
              Schema.Literal("descriptor_code"),
            ]).annotate({
              description:
                "The type of the microdeposit sent to the customer. Used to distinguish between different verification methods.",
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
      identifier: "Stripesetup_intent_next_action_verify_with_microdeposits",
      title: "SetupIntentNextActionVerifyWithMicrodeposits",
      description: "",
    }),
  );
export type Stripesetup_intent_next_action_verify_with_microdeposits =
  typeof Stripesetup_intent_next_action_verify_with_microdeposits.Type;
export const Stripesetup_intent_payment_method_options_amazon_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_intent_payment_method_options_amazon_pay",
      title: "setup_intent_payment_method_options_amazon_pay",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_amazon_pay =
  typeof Stripesetup_intent_payment_method_options_amazon_pay.Type;
export const Stripesetup_intent_payment_method_options_bizum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_intent_payment_method_options_bizum",
      title: "setup_intent_payment_method_options_bizum",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_bizum =
  typeof Stripesetup_intent_payment_method_options_bizum.Type;
export const Stripesetup_intent_payment_method_options_card_present =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_intent_payment_method_options_card_present",
      title: "setup_intent_payment_method_options_card_present",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_card_present =
  typeof Stripesetup_intent_payment_method_options_card_present.Type;
export const Stripesetup_intent_payment_method_options_klarna =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The currency of the setup intent. Three letter ISO currency code.",
              format: "currency",
            }),
            Schema.Null,
          ]),
        ),
        preferred_locale: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Preferred locale of the Klarna checkout page that the customer is redirected to.",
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
      identifier: "Stripesetup_intent_payment_method_options_klarna",
      title: "setup_intent_payment_method_options_klarna",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_klarna =
  typeof Stripesetup_intent_payment_method_options_klarna.Type;
export const Stripesetup_intent_payment_method_options_link =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_intent_payment_method_options_link",
      title: "setup_intent_payment_method_options_link",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_link =
  typeof Stripesetup_intent_payment_method_options_link.Type;
export const Stripesetup_intent_payment_method_options_paypal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        billing_agreement_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The PayPal Billing Agreement ID (BAID). This is an ID generated by PayPal which represents the mandate between the merchant and the customer.",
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
      identifier: "Stripesetup_intent_payment_method_options_paypal",
      title: "setup_intent_payment_method_options_paypal",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_paypal =
  typeof Stripesetup_intent_payment_method_options_paypal.Type;
export const Stripesetup_attempt_payment_method_details_acss_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_acss_debit",
      title: "setup_attempt_payment_method_details_acss_debit",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_acss_debit =
  typeof Stripesetup_attempt_payment_method_details_acss_debit.Type;
export const Stripesetup_attempt_payment_method_details_amazon_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_amazon_pay",
      title: "setup_attempt_payment_method_details_amazon_pay",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_amazon_pay =
  typeof Stripesetup_attempt_payment_method_details_amazon_pay.Type;
export const Stripesetup_attempt_payment_method_details_au_becs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_au_becs_debit",
      title: "setup_attempt_payment_method_details_au_becs_debit",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_au_becs_debit =
  typeof Stripesetup_attempt_payment_method_details_au_becs_debit.Type;
export const Stripesetup_attempt_payment_method_details_bacs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_bacs_debit",
      title: "setup_attempt_payment_method_details_bacs_debit",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_bacs_debit =
  typeof Stripesetup_attempt_payment_method_details_bacs_debit.Type;
export const Stripesetup_attempt_payment_method_details_blik =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A unique and immutable identifier assigned by BLIK to every buyer.",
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
      identifier: "Stripesetup_attempt_payment_method_details_blik",
      title: "setup_attempt_payment_method_details_blik",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_blik =
  typeof Stripesetup_attempt_payment_method_details_blik.Type;
export const Stripesetup_attempt_payment_method_details_boleto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_boleto",
      title: "setup_attempt_payment_method_details_boleto",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_boleto =
  typeof Stripesetup_attempt_payment_method_details_boleto.Type;
export const Stripesetup_attempt_payment_method_details_cashapp =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_cashapp",
      title: "setup_attempt_payment_method_details_cashapp",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_cashapp =
  typeof Stripesetup_attempt_payment_method_details_cashapp.Type;
export const Stripesetup_attempt_payment_method_details_kakao_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_kakao_pay",
      title: "setup_attempt_payment_method_details_kakao_pay",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_kakao_pay =
  typeof Stripesetup_attempt_payment_method_details_kakao_pay.Type;
export const Stripesetup_attempt_payment_method_details_klarna =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_klarna",
      title: "setup_attempt_payment_method_details_klarna",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_klarna =
  typeof Stripesetup_attempt_payment_method_details_klarna.Type;
export const Stripesetup_attempt_payment_method_details_kr_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_kr_card",
      title: "setup_attempt_payment_method_details_kr_card",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_kr_card =
  typeof Stripesetup_attempt_payment_method_details_kr_card.Type;
export const Stripesetup_attempt_payment_method_details_link =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_link",
      title: "setup_attempt_payment_method_details_link",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_link =
  typeof Stripesetup_attempt_payment_method_details_link.Type;
export const Stripesetup_attempt_payment_method_details_naver_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Uniquely identifies this particular Naver Pay account. You can use this attribute to check whether two Naver Pay accounts are the same.",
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
      identifier: "Stripesetup_attempt_payment_method_details_naver_pay",
      title: "setup_attempt_payment_method_details_naver_pay",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_naver_pay =
  typeof Stripesetup_attempt_payment_method_details_naver_pay.Type;
export const Stripesetup_attempt_payment_method_details_nz_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_nz_bank_account",
      title: "setup_attempt_payment_method_details_nz_bank_account",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_nz_bank_account =
  typeof Stripesetup_attempt_payment_method_details_nz_bank_account.Type;
export const Stripesetup_attempt_payment_method_details_paypal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_paypal",
      title: "setup_attempt_payment_method_details_paypal",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_paypal =
  typeof Stripesetup_attempt_payment_method_details_paypal.Type;
export const Stripesetup_attempt_payment_method_details_payto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_payto",
      title: "setup_attempt_payment_method_details_payto",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_payto =
  typeof Stripesetup_attempt_payment_method_details_payto.Type;
export const Stripesetup_attempt_payment_method_details_pix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular Pix account. You can use this attribute to check whether two Pix accounts are the same.",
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
      identifier: "Stripesetup_attempt_payment_method_details_pix",
      title: "setup_attempt_payment_method_details_pix",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_pix =
  typeof Stripesetup_attempt_payment_method_details_pix.Type;
export const Stripesetup_attempt_payment_method_details_revolut_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_revolut_pay",
      title: "setup_attempt_payment_method_details_revolut_pay",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_revolut_pay =
  typeof Stripesetup_attempt_payment_method_details_revolut_pay.Type;
export const Stripesetup_attempt_payment_method_details_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_sepa_debit",
      title: "setup_attempt_payment_method_details_sepa_debit",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_sepa_debit =
  typeof Stripesetup_attempt_payment_method_details_sepa_debit.Type;
export const Stripesetup_attempt_payment_method_details_twint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_twint",
      title: "setup_attempt_payment_method_details_twint",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_twint =
  typeof Stripesetup_attempt_payment_method_details_twint.Type;
export const Stripesetup_attempt_payment_method_details_upi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_upi",
      title: "setup_attempt_payment_method_details_upi",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_upi =
  typeof Stripesetup_attempt_payment_method_details_upi.Type;
export const Stripesetup_attempt_payment_method_details_us_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripesetup_attempt_payment_method_details_us_bank_account",
      title: "setup_attempt_payment_method_details_us_bank_account",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_us_bank_account =
  typeof Stripesetup_attempt_payment_method_details_us_bank_account.Type;
export const Stripesetup_intent_payment_method_options_mandate_options_acss_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        custom_mandate_url: Schema.optionalKey(
          Schema.String.annotate({
            description: "A URL for custom mandate text",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        default_for: Schema.optionalKey(
          Schema.Array(
            Schema.Union([
              Schema.Literal("invoice"),
              Schema.Literal("subscription"),
            ]),
          ).annotate({
            description:
              "List of Stripe products where this mandate can be selected automatically.",
          }),
        ),
        interval_description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Description of the interval. Only required if the 'payment_schedule' parameter is 'interval' or 'combined'.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_schedule: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("combined"),
              Schema.Literal("interval"),
              Schema.Literal("sporadic"),
            ]).annotate({ description: "Payment schedule for the mandate." }),
            Schema.Null,
          ]),
        ),
        transaction_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("business"),
              Schema.Literal("personal"),
            ]).annotate({ description: "Transaction type of the mandate." }),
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
        "Stripesetup_intent_payment_method_options_mandate_options_acss_debit",
      title: "setup_intent_payment_method_options_mandate_options_acss_debit",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_mandate_options_acss_debit =
  typeof Stripesetup_intent_payment_method_options_mandate_options_acss_debit.Type;
export const Stripesetup_intent_payment_method_options_mandate_options_payto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Amount that will be collected. It is required when `amount_type` is `fixed`.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        amount_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fixed"),
              Schema.Literal("maximum"),
            ]).annotate({
              description:
                "The type of amount that will be collected. The amount charged must be exact or up to the value of `amount` param for `fixed` or `maximum` type respectively. Defaults to `maximum`.",
            }),
            Schema.Null,
          ]),
        ),
        end_date: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Date, in YYYY-MM-DD format, after which payments will not be collected. Defaults to no end date.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_schedule: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("adhoc"),
              Schema.Literal("annual"),
              Schema.Literal("daily"),
              Schema.Literal("fortnightly"),
              Schema.Literal("monthly"),
              Schema.Literal("quarterly"),
              Schema.Literal("semi_annual"),
              Schema.Literal("weekly"),
            ]).annotate({
              description:
                "The periodicity at which payments will be collected. Defaults to `adhoc`.",
            }),
            Schema.Null,
          ]),
        ),
        payments_per_period: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of payments that will be made during a payment period. Defaults to 1 except for when `payment_schedule` is `adhoc`. In that case, it defaults to no limit.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        purpose: Schema.optionalKey(
          Schema.Union([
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
            ]).annotate({
              description:
                "The purpose for which payments are made. Has a default value based on your merchant category code.",
            }),
            Schema.Null,
          ]),
        ),
        start_date: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Date, in YYYY-MM-DD format, from which payments will be collected. Defaults to confirmation time.",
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
        "Stripesetup_intent_payment_method_options_mandate_options_payto",
      title: "setup_intent_payment_method_options_mandate_options_payto",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_mandate_options_payto =
  typeof Stripesetup_intent_payment_method_options_mandate_options_payto.Type;
export const Stripesetup_intent_payment_method_options_mandate_options_bacs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference_prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'DDIC' or 'STRIPE'.",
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
        "Stripesetup_intent_payment_method_options_mandate_options_bacs_debit",
      title: "setup_intent_payment_method_options_mandate_options_bacs_debit",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_mandate_options_bacs_debit =
  typeof Stripesetup_intent_payment_method_options_mandate_options_bacs_debit.Type;
export const Stripesetup_intent_payment_method_options_mandate_options_blik =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Date at which the mandate expires.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("off_session").annotate({
              description: "Type of the mandate.",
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
        "Stripesetup_intent_payment_method_options_mandate_options_blik",
      title: "setup_intent_payment_method_options_mandate_options_blik",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_mandate_options_blik =
  typeof Stripesetup_intent_payment_method_options_mandate_options_blik.Type;
export const Stripesetup_intent_payment_method_options_card_mandate_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "Amount to be charged for future payments, specified in the presentment currency.",
        }).check(Schema.isInt()),
        amount_type: Schema.Union([
          Schema.Literal("fixed"),
          Schema.Literal("maximum"),
        ]).annotate({
          description:
            "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
        }),
        currency: Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A description of the mandate or subscription that is meant to be displayed to the customer.",
            }).check(Schema.isMaxCodePoints(200)),
            Schema.Null,
          ]),
        ),
        end_date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "End date of the mandate or subscription. If not provided, the mandate will be active until canceled. If provided, end date should be after start date.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        interval: Schema.Union([
          Schema.Literal("day"),
          Schema.Literal("month"),
          Schema.Literal("sporadic"),
          Schema.Literal("week"),
          Schema.Literal("year"),
        ]).annotate({
          description:
            "Specifies payment frequency. One of `day`, `week`, `month`, `year`, or `sporadic`.",
        }),
        interval_count: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of intervals between payments. For example, `interval=month` and `interval_count=3` indicates one payment every three months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks). This parameter is optional when `interval=sporadic`.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        reference: Schema.String.annotate({
          description: "Unique identifier for the mandate or subscription.",
        }).check(Schema.isMaxCodePoints(80)),
        start_date: Schema.Number.annotate({
          description:
            "Start date of the mandate or subscription. Start date should not be lesser than yesterday.",
          format: "unix-time",
        }).check(Schema.isInt()),
        supported_types: Schema.optionalKey(
          Schema.Union([
            Schema.Array(Schema.Literal("india")).annotate({
              description:
                "Specifies the type of mandates supported. Possible values are `india`.",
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
        "Stripesetup_intent_payment_method_options_card_mandate_options",
      title: "setup_intent_payment_method_options_card_mandate_options",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_card_mandate_options =
  typeof Stripesetup_intent_payment_method_options_card_mandate_options.Type;
export const Stripesetup_intent_payment_method_options_mandate_options_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference_prefix: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Prefix used to generate the Mandate reference. Must be at most 12 characters long. Must consist of only uppercase letters, numbers, spaces, or the following special characters: '/', '_', '-', '&', '.'. Cannot begin with 'STRIPE'.",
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
        "Stripesetup_intent_payment_method_options_mandate_options_sepa_debit",
      title: "setup_intent_payment_method_options_mandate_options_sepa_debit",
      description: "",
    }),
  );
export type Stripesetup_intent_payment_method_options_mandate_options_sepa_debit =
  typeof Stripesetup_intent_payment_method_options_mandate_options_sepa_debit.Type;
export const Stripesetup_attempt_payment_method_details_card_checks =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        address_line1_check: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If an address line1 was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        address_postal_code_check: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If an address postal code was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        cvc_check: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "If a CVC was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.",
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
      identifier: "Stripesetup_attempt_payment_method_details_card_checks",
      title: "setup_attempt_payment_method_details_card_checks",
      description: "",
    }),
  );
export type Stripesetup_attempt_payment_method_details_card_checks =
  typeof Stripesetup_attempt_payment_method_details_card_checks.Type;
export const Stripesetup_attempt_payment_method_details_card_present: Schema.Codec<Stripesetup_attempt_payment_method_details_card_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_card_present> =>
      Schema.StructWithRest(
        Schema.Struct({
          generated_card: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "The ID of the Card PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          offline: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_present_offline,
              ]).annotate({
                description: "Details about payments collected offline.",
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
        identifier: "Stripesetup_attempt_payment_method_details_card_present",
        title: "setup_attempt_payment_method_details_card_present",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_card_present = {
  readonly generated_card?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly offline?:
    | Stripepayment_method_details_card_present_offline
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_pix: Schema.Codec<Stripesetup_intent_payment_method_options_pix> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_pix> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripepayment_method_options_mandate_options_pix,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_pix",
        title: "setup_intent_payment_method_options_pix",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_pix = {
  readonly mandate_options?: Stripepayment_method_options_mandate_options_pix;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_acss_debit: Schema.Codec<Stripesetup_intent_payment_method_options_acss_debit> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_acss_debit> =>
      Schema.StructWithRest(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("cad"),
                Schema.Literal("usd"),
              ]).annotate({
                description: "Currency supported by the bank account",
              }),
              Schema.Null,
            ]),
          ),
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_acss_debit,
          ),
          verification_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("instant"),
              Schema.Literal("microdeposits"),
            ]).annotate({
              description:
                "Bank account verification method. The default value is `automatic`.",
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
        identifier: "Stripesetup_intent_payment_method_options_acss_debit",
        title: "setup_intent_payment_method_options_acss_debit",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_acss_debit = {
  readonly currency?: ("cad" | "usd") | typeof Schema.Null.Type;
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_acss_debit;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_type_specific_payment_method_options_client: Schema.Codec<Stripesetup_intent_type_specific_payment_method_options_client> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_type_specific_payment_method_options_client> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_payto,
          ),
          verification_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("instant"),
              Schema.Literal("microdeposits"),
            ]).annotate({
              description:
                "Bank account verification method. The default value is `automatic`.",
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
          "Stripesetup_intent_type_specific_payment_method_options_client",
        title: "SetupIntentTypeSpecificPaymentMethodOptionsClient",
        description: "",
      }),
  );
export type Stripesetup_intent_type_specific_payment_method_options_client = {
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_payto;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_payto: Schema.Codec<Stripesetup_intent_payment_method_options_payto> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_payto> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_payto,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_payto",
        title: "setup_intent_payment_method_options_payto",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_payto = {
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_payto;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_bacs_debit: Schema.Codec<Stripesetup_intent_payment_method_options_bacs_debit> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_bacs_debit> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_bacs_debit,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_bacs_debit",
        title: "setup_intent_payment_method_options_bacs_debit",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_bacs_debit = {
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_bacs_debit;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_blik: Schema.Codec<Stripesetup_intent_payment_method_options_blik> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_blik> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_blik,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_blik",
        title: "setup_intent_payment_method_options_blik",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_blik = {
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_blik;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_card: Schema.Codec<Stripesetup_intent_payment_method_options_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripesetup_intent_payment_method_options_card_mandate_options,
              ]).annotate({
                description:
                  "Configuration options for setting up an eMandate for cards issued in India.",
              }),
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
                Schema.Literal("girocard"),
                Schema.Literal("interac"),
                Schema.Literal("jcb"),
                Schema.Literal("link"),
                Schema.Literal("mastercard"),
                Schema.Literal("unionpay"),
                Schema.Literal("unknown"),
                Schema.Literal("visa"),
              ]).annotate({
                description:
                  "Selected network to process this SetupIntent on. Depends on the available networks of the card attached to the setup intent. Can be only set confirm-time.",
              }),
              Schema.Null,
            ]),
          ),
          request_three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("any"),
                Schema.Literal("automatic"),
                Schema.Literal("challenge"),
              ]).annotate({
                description:
                  "We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. If not provided, this value defaults to `automatic`. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.",
              }),
              Schema.Null,
            ]),
          ),
          setup_credential_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("installment"),
              Schema.Literal("recurring"),
              Schema.Literal("unscheduled"),
            ]).annotate({
              description:
                "Set to indicate the future transaction type usage for the card being set up.",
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
        identifier: "Stripesetup_intent_payment_method_options_card",
        title: "setup_intent_payment_method_options_card",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_card = {
  readonly mandate_options?:
    | Stripesetup_intent_payment_method_options_card_mandate_options
    | typeof Schema.Null.Type;
  readonly network?:
    | (
        | "amex"
        | "cartes_bancaires"
        | "diners"
        | "discover"
        | "eftpos_au"
        | "girocard"
        | "interac"
        | "jcb"
        | "link"
        | "mastercard"
        | "unionpay"
        | "unknown"
        | "visa"
      )
    | typeof Schema.Null.Type;
  readonly request_three_d_secure?:
    | ("any" | "automatic" | "challenge")
    | typeof Schema.Null.Type;
  readonly setup_credential_usage?: "installment" | "recurring" | "unscheduled";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_sepa_debit: Schema.Codec<Stripesetup_intent_payment_method_options_sepa_debit> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_sepa_debit> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripesetup_intent_payment_method_options_mandate_options_sepa_debit,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_sepa_debit",
        title: "setup_intent_payment_method_options_sepa_debit",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_sepa_debit = {
  readonly mandate_options?: Stripesetup_intent_payment_method_options_mandate_options_sepa_debit;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_upi: Schema.Codec<Stripesetup_intent_payment_method_options_upi> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_upi> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripepayment_method_options_mandate_options_upi,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_payment_method_options_upi",
        title: "setup_intent_payment_method_options_upi",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_upi = {
  readonly mandate_options?: Stripepayment_method_options_mandate_options_upi;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details_card_wallet: Schema.Codec<Stripesetup_attempt_payment_method_details_card_wallet> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_card_wallet> =>
      Schema.StructWithRest(
        Schema.Struct({
          apple_pay: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_apple_pay,
          ),
          google_pay: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_google_pay,
          ),
          type: Schema.Union([
            Schema.Literal("apple_pay"),
            Schema.Literal("google_pay"),
            Schema.Literal("link"),
          ]).annotate({
            description:
              "The type of the card wallet, one of `apple_pay`, `google_pay`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_attempt_payment_method_details_card_wallet",
        title: "setup_attempt_payment_method_details_card_wallet",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_card_wallet = {
  readonly apple_pay?: Stripepayment_method_details_card_wallet_apple_pay;
  readonly google_pay?: Stripepayment_method_details_card_wallet_google_pay;
  readonly type: "apple_pay" | "google_pay" | "link";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_next_action: Schema.Codec<Stripesetup_intent_next_action> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_next_action> =>
      Schema.StructWithRest(
        Schema.Struct({
          blik_authorize: Schema.optionalKey(
            Stripepayment_intent_next_action_blik_authorize,
          ),
          cashapp_handle_redirect_or_display_qr_code: Schema.optionalKey(
            Stripepayment_intent_next_action_cashapp_handle_redirect_or_display_qr_code,
          ),
          pix_display_qr_code: Schema.optionalKey(
            Stripesetup_intent_next_action_pix_display_qr_code,
          ),
          redirect_to_url: Schema.optionalKey(
            Stripesetup_intent_next_action_redirect_to_url,
          ),
          type: Schema.String.annotate({
            description:
              "Type of the next action to perform. Refer to the other child attributes under `next_action` for available values. Examples include: `redirect_to_url`, `use_stripe_sdk`, `alipay_handle_redirect`, `oxxo_display_details`, or `verify_with_microdeposits`.",
          }).check(Schema.isMaxCodePoints(5000)),
          upi_handle_redirect_or_display_qr_code: Schema.optionalKey(
            Stripepayment_intent_next_action_upi_handle_redirect_or_display_qr_code,
          ),
          use_stripe_sdk: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({
              description:
                "When confirming a SetupIntent with Stripe.js, Stripe.js depends on the contents of this dictionary to invoke authentication flows. The shape of the contents is subject to change and is only intended to be used by Stripe.js.",
            }),
          ),
          verify_with_microdeposits: Schema.optionalKey(
            Stripesetup_intent_next_action_verify_with_microdeposits,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent_next_action",
        title: "SetupIntentNextAction",
        description: "",
      }),
  );
export type Stripesetup_intent_next_action = {
  readonly blik_authorize?: Stripepayment_intent_next_action_blik_authorize;
  readonly cashapp_handle_redirect_or_display_qr_code?: Stripepayment_intent_next_action_cashapp_handle_redirect_or_display_qr_code;
  readonly pix_display_qr_code?: Stripesetup_intent_next_action_pix_display_qr_code;
  readonly redirect_to_url?: Stripesetup_intent_next_action_redirect_to_url;
  readonly type: typeof Schema.String.Type;
  readonly upi_handle_redirect_or_display_qr_code?: Stripepayment_intent_next_action_upi_handle_redirect_or_display_qr_code;
  readonly use_stripe_sdk?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.Json.Type>
  >;
  readonly verify_with_microdeposits?: Stripesetup_intent_next_action_verify_with_microdeposits;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details_card: Schema.Codec<Stripesetup_attempt_payment_method_details_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_card> =>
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
          checks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripesetup_attempt_payment_method_details_card_checks,
              ]).annotate({
                description:
                  "Check results by Card networks on Card address and CVC at the time of authorization",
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
          network: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripethree_d_secure_details]).annotate({
                description:
                  "Populated if this authorization used 3D Secure authentication.",
              }),
              Schema.Null,
            ]),
          ),
          wallet: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripesetup_attempt_payment_method_details_card_wallet,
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
        identifier: "Stripesetup_attempt_payment_method_details_card",
        title: "setup_attempt_payment_method_details_card",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_card = {
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly checks?:
    | Stripesetup_attempt_payment_method_details_card_checks
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly exp_year?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly three_d_secure?:
    | Stripethree_d_secure_details
    | typeof Schema.Null.Type;
  readonly wallet?:
    | Stripesetup_attempt_payment_method_details_card_wallet
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options_us_bank_account: Schema.Codec<Stripesetup_intent_payment_method_options_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          financial_connections: Schema.optionalKey(
            Stripelinked_account_options_common,
          ),
          mandate_options: Schema.optionalKey(
            Stripepayment_method_options_us_bank_account_mandate_options,
          ),
          verification_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("automatic"),
              Schema.Literal("instant"),
              Schema.Literal("microdeposits"),
            ]).annotate({
              description:
                "Bank account verification method. The default value is `automatic`.",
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
        identifier: "Stripesetup_intent_payment_method_options_us_bank_account",
        title: "setup_intent_payment_method_options_us_bank_account",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options_us_bank_account = {
  readonly financial_connections?: Stripelinked_account_options_common;
  readonly mandate_options?: Stripepayment_method_options_us_bank_account_mandate_options;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent_payment_method_options: Schema.Codec<Stripesetup_intent_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_acss_debit,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_amazon_pay,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          bacs_debit: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_bacs_debit,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          bizum: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_bizum,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          blik: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_blik,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          card: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_card,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          card_present: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_card_present,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          klarna: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_klarna,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          link: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_link,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          paypal: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_paypal,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          payto: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_payto,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          pix: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_pix,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_sepa_debit,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          upi: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_upi,
              Stripesetup_intent_type_specific_payment_method_options_client,
            ]),
          ),
          us_bank_account: Schema.optionalKey(
            Schema.Union([
              Stripesetup_intent_payment_method_options_us_bank_account,
              Stripesetup_intent_type_specific_payment_method_options_client,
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
        identifier: "Stripesetup_intent_payment_method_options",
        title: "SetupIntentPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripesetup_intent_payment_method_options = {
  readonly acss_debit?:
    | Stripesetup_intent_payment_method_options_acss_debit
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly amazon_pay?:
    | Stripesetup_intent_payment_method_options_amazon_pay
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly bacs_debit?:
    | Stripesetup_intent_payment_method_options_bacs_debit
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly bizum?:
    | Stripesetup_intent_payment_method_options_bizum
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly blik?:
    | Stripesetup_intent_payment_method_options_blik
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly card?:
    | Stripesetup_intent_payment_method_options_card
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly card_present?:
    | Stripesetup_intent_payment_method_options_card_present
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly klarna?:
    | Stripesetup_intent_payment_method_options_klarna
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly link?:
    | Stripesetup_intent_payment_method_options_link
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly paypal?:
    | Stripesetup_intent_payment_method_options_paypal
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly payto?:
    | Stripesetup_intent_payment_method_options_payto
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly pix?:
    | Stripesetup_intent_payment_method_options_pix
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly sepa_debit?:
    | Stripesetup_intent_payment_method_options_sepa_debit
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly upi?:
    | Stripesetup_intent_payment_method_options_upi
    | Stripesetup_intent_type_specific_payment_method_options_client;
  readonly us_bank_account?:
    | Stripesetup_intent_payment_method_options_us_bank_account
    | Stripesetup_intent_type_specific_payment_method_options_client;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_intent: Schema.Codec<Stripesetup_intent> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_intent> =>
      Schema.StructWithRest(
        Schema.Struct({
          allowed_payment_method_types: Schema.optionalKey(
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
                  "The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer.",
              }),
              Schema.Null,
            ]),
          ),
          application: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeapplication,
              ]).annotate({
                description:
                  "ID of the Connect application that created the SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          attach_to_self: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If present, the SetupIntent's payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account\u2019s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
            }),
          ),
          automatic_payment_methods: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_flows_automatic_payment_methods_setup_intent,
              ]).annotate({
                description:
                  "Settings for dynamic payment methods compatible with this Setup Intent",
              }),
              Schema.Null,
            ]),
          ),
          cancellation_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("abandoned"),
                Schema.Literal("duplicate"),
                Schema.Literal("requested_by_customer"),
              ]).annotate({
                description:
                  "Reason for cancellation of this SetupIntent, one of `abandoned`, `requested_by_customer`, or `duplicate`.",
              }),
              Schema.Null,
            ]),
          ),
          client_secret: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The client secret of this SetupIntent. Used for client-side retrieval using a publishable key.\n\nThe client secret can be used to complete payment setup from your frontend. It should not be stored, logged, or exposed to anyone other than the customer. Make sure that you have TLS enabled on any page that includes the client secret.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "ID of the Customer this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Customer on successful setup. Payment methods attached to other Customers cannot be used with this SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the Account this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
              }).check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({
                description:
                  "Payment method types that are excluded from this SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          flow_directions: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("inbound"),
                  Schema.Literal("outbound"),
                ]),
              ).annotate({
                description:
                  "Indicates the directions of money movement for which this payment method is intended to be used.\n\nInclude `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.",
              }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          last_setup_error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.suspend(
                  (): Schema.Codec<Stripeapi_errors> => Stripeapi_errors,
                ),
              ]).annotate({
                description:
                  "The error encountered in the previous SetupIntent confirmation.",
              }),
              Schema.Null,
            ]),
          ),
          latest_attempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripesetup_attempt> => Stripesetup_attempt,
                ),
              ]).annotate({
                description:
                  "The most recent SetupAttempt for this SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          managed_payments: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesmor_resource_managed_payments]),
              Schema.Null,
            ]),
          ),
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "ID of the multi use Mandate generated by the SetupIntent.",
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
          next_action: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesetup_intent_next_action]).annotate({
                description:
                  "If present, this property tells you what actions you need to take in order for your customer to continue payment setup.",
              }),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("setup_intent").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          on_behalf_of: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripeaccount> => Stripeaccount,
                ),
              ]).annotate({
                description:
                  "The account (if any) for which the setup is intended.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "ID of the payment method used with this SetupIntent. If the payment method is `card_present` and isn't a digital wallet, then the [generated_card](https://docs.stripe.com/api/setup_attempts/object#setup_attempt_object-payment_method_details-card_present-generated_card) associated with the `latest_attempt` is attached to the Customer instead.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_configuration_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_config_biz_payment_method_configuration_details,
              ]).annotate({
                description:
                  "Information about the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) used for this Setup Intent.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripesetup_intent_payment_method_options,
              ]).annotate({
                description:
                  "Payment method-specific configuration for this SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_types: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "The list of payment method types (e.g. card) that this SetupIntent is allowed to set up. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).",
          }),
          single_use_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "ID of the single_use Mandate generated by the SetupIntent.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.Union([
            Schema.Literal("canceled"),
            Schema.Literal("processing"),
            Schema.Literal("requires_action"),
            Schema.Literal("requires_confirmation"),
            Schema.Literal("requires_payment_method"),
            Schema.Literal("succeeded"),
          ]).annotate({
            description:
              "[Status](https://docs.stripe.com/payments/paymentintents/lifecycle#lifecycle) of this SetupIntent, one of `requires_payment_method`, `requires_confirmation`, `requires_action`, `processing`, `canceled`, or `succeeded`.",
          }),
          usage: Schema.String.annotate({
            description:
              "Indicates how the payment method is intended to be used in the future.\n\nUse `on_session` if you intend to only reuse the payment method when the customer is in your checkout flow. Use `off_session` if your customer may or may not be in your checkout flow. If not provided, this value defaults to `off_session`.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_intent",
        title: "SetupIntent",
        description:
          "A SetupIntent guides you through the process of setting up and saving a customer's payment credentials for future payments.\nFor example, you can use a SetupIntent to set up and save your customer's card without immediately collecting a payment.\nLater, you can use [PaymentIntents](https://docs.stripe.com/api#payment_intents) to drive the payment flow.\n\nCreate a SetupIntent when you're ready to collect your customer's payment credentials.\nDon't maintain long-lived, unconfirmed SetupIntents because they might not be valid.\nThe SetupIntent transitions through multiple [statuses](https://docs.stripe.com/payments/paymentintents/lifecycle#lifecycle) as it guides\nyou through the setup process.\n\nSuccessful SetupIntents result in payment credentials that are optimized for future payments.\nFor example, cardholders in [certain regions](https://stripe.com/guides/strong-customer-authentication) might need to be run through\n[Strong Customer Authentication](https://docs.stripe.com/strong-customer-authentication) during payment method collection\nto streamline later [off-session payments](https://docs.stripe.com/payments/setup-intents).\nIf you use the SetupIntent with a [Customer](https://docs.stripe.com/api#setup_intent_object-customer),\nit automatically attaches the resulting payment method to that Customer after successful setup.\nWe recommend using SetupIntents or [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) on\nPaymentIntents to save payment methods to prevent saving invalid or unoptimized payment methods.\n\nBy using SetupIntents, you can reduce friction for your customers, even as regulations change over time.\n\nRelated guide: [Setup Intents API](https://docs.stripe.com/payments/setup-intents)",
      }),
  );
export type Stripesetup_intent = {
  readonly allowed_payment_method_types?:
    | ReadonlyArray<
        | "acss_debit"
        | "affirm"
        | "afterpay_clearpay"
        | "alipay"
        | "alma"
        | "amazon_pay"
        | "au_becs_debit"
        | "bacs_debit"
        | "bancontact"
        | "billie"
        | "bizum"
        | "blik"
        | "boku_promptpay"
        | "boleto"
        | "capchase_pay"
        | "card"
        | "card_present"
        | "cashapp"
        | "check_scan"
        | "click_to_pay"
        | "crypto"
        | "customer_balance"
        | "demo_pay"
        | "duitnow"
        | "dummy_auth_push"
        | "dummy_passthrough_card"
        | "edenred"
        | "eps"
        | "fpx"
        | "gcash"
        | "getbalance"
        | "gift_card"
        | "giropay"
        | "gopay"
        | "grabpay"
        | "id_bank_transfer"
        | "ideal"
        | "interac_present"
        | "kakao_pay"
        | "klarna"
        | "knet"
        | "konbini"
        | "kr_card"
        | "kr_market"
        | "kriya"
        | "link"
        | "mb_way"
        | "mobilepay"
        | "momo"
        | "mondu"
        | "multibanco"
        | "naver_pay"
        | "netbanking"
        | "ng_bank"
        | "ng_bank_transfer"
        | "ng_card"
        | "ng_market"
        | "ng_ussd"
        | "ng_wallet"
        | "nz_bank_account"
        | "octopus"
        | "oxxo"
        | "p24"
        | "paper_check"
        | "pay_by_bank"
        | "payco"
        | "paynow"
        | "paypal"
        | "paypay"
        | "payto"
        | "pix"
        | "promptpay"
        | "qris"
        | "rechnung"
        | "revolut_pay"
        | "samsung_pay"
        | "satispay"
        | "scalapay"
        | "sepa_debit"
        | "sequra"
        | "shop_pay"
        | "shopeepay"
        | "sofort"
        | "south_korea_market"
        | "stripe_balance"
        | "sunbit"
        | "swish"
        | "tamara"
        | "test_pay"
        | "touch_n_go"
        | "truemoney"
        | "twint"
        | "upi"
        | "us_bank_account"
        | "us_cash_voucher"
        | "vipps"
        | "wechat_pay"
        | "wero"
        | "zip"
      >
    | typeof Schema.Null.Type;
  readonly application?:
    | (typeof Schema.String.Type | Stripeapplication)
    | typeof Schema.Null.Type;
  readonly attach_to_self?: typeof Schema.Boolean.Type;
  readonly automatic_payment_methods?:
    | Stripepayment_flows_automatic_payment_methods_setup_intent
    | typeof Schema.Null.Type;
  readonly cancellation_reason?:
    | ("abandoned" | "duplicate" | "requested_by_customer")
    | typeof Schema.Null.Type;
  readonly client_secret?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly excluded_payment_method_types?:
    | ReadonlyArray<
        | "acss_debit"
        | "affirm"
        | "afterpay_clearpay"
        | "alipay"
        | "alma"
        | "amazon_pay"
        | "au_becs_debit"
        | "bacs_debit"
        | "bancontact"
        | "billie"
        | "bizum"
        | "blik"
        | "boleto"
        | "card"
        | "cashapp"
        | "crypto"
        | "customer_balance"
        | "eps"
        | "fpx"
        | "giropay"
        | "grabpay"
        | "ideal"
        | "kakao_pay"
        | "klarna"
        | "konbini"
        | "kr_card"
        | "mb_way"
        | "mobilepay"
        | "multibanco"
        | "naver_pay"
        | "nz_bank_account"
        | "oxxo"
        | "p24"
        | "pay_by_bank"
        | "payco"
        | "paynow"
        | "paypal"
        | "paypay"
        | "payto"
        | "pix"
        | "promptpay"
        | "revolut_pay"
        | "samsung_pay"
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
  readonly flow_directions?:
    | ReadonlyArray<"inbound" | "outbound">
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly last_setup_error?: Stripeapi_errors | typeof Schema.Null.Type;
  readonly latest_attempt?:
    | (typeof Schema.String.Type | Stripesetup_attempt)
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly managed_payments?:
    | Stripesmor_resource_managed_payments
    | typeof Schema.Null.Type;
  readonly mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly next_action?:
    | Stripesetup_intent_next_action
    | typeof Schema.Null.Type;
  readonly object: "setup_intent";
  readonly on_behalf_of?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly payment_method?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly payment_method_configuration_details?:
    | Stripepayment_method_config_biz_payment_method_configuration_details
    | typeof Schema.Null.Type;
  readonly payment_method_options?:
    | Stripesetup_intent_payment_method_options
    | typeof Schema.Null.Type;
  readonly payment_method_types: ReadonlyArray<typeof Schema.String.Type>;
  readonly single_use_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly status:
    | "canceled"
    | "processing"
    | "requires_action"
    | "requires_confirmation"
    | "requires_payment_method"
    | "succeeded";
  readonly usage: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details_bancontact: Schema.Codec<Stripesetup_attempt_payment_method_details_bancontact> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_bancontact> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Bank code of bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bic: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Bank Identifier Code of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          iban_last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four characters of the IBAN.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_language: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("de"),
                Schema.Literal("en"),
                Schema.Literal("fr"),
                Schema.Literal("nl"),
              ]).annotate({
                description:
                  "Preferred language of the Bancontact authorization page that the customer is redirected to.\nCan be one of `en`, `de`, `fr`, or `nl`",
              }),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by Bancontact directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripesetup_attempt_payment_method_details_bancontact",
        title: "setup_attempt_payment_method_details_bancontact",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_bancontact = {
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bic?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_sepa_debit?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly iban_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_language?:
    | ("de" | "en" | "fr" | "nl")
    | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details_ideal: Schema.Codec<Stripesetup_attempt_payment_method_details_ideal> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_ideal> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank: Schema.optionalKey(
            Schema.Union([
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
              ]).annotate({
                description:
                  "The customer's bank. Can be one of `abn_amro`, `adyen`, `asn_bank`, `bunq`, `buut`, `finom`, `handelsbanken`, `ing`, `knab`, `mollie`, `moneyou`, `n26`, `nn`, `rabobank`, `regiobank`, `revolut`, `sns_bank`, `triodos_bank`, `van_lanschot`, or `yoursafe`.",
              }),
              Schema.Null,
            ]),
          ),
          bic: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("ABNANL2A"),
                Schema.Literal("ADYBNL2A"),
                Schema.Literal("ASNBNL21"),
                Schema.Literal("BITSNL2A"),
                Schema.Literal("BUNQNL2A"),
                Schema.Literal("BUUTNL2A"),
                Schema.Literal("FNOMNL22"),
                Schema.Literal("FVLBNL22"),
                Schema.Literal("HANDNL2A"),
                Schema.Literal("INGBNL2A"),
                Schema.Literal("KNABNL2H"),
                Schema.Literal("MLLENL2A"),
                Schema.Literal("MOYONL21"),
                Schema.Literal("NNBANL2G"),
                Schema.Literal("NTSBDEB1"),
                Schema.Literal("RABONL2U"),
                Schema.Literal("RBRBNL21"),
                Schema.Literal("REVOIE23"),
                Schema.Literal("REVOLT21"),
                Schema.Literal("SNSBNL2A"),
                Schema.Literal("TRIONL2U"),
              ]).annotate({
                description: "The Bank Identifier Code of the customer's bank.",
              }),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          iban_last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four characters of the IBAN.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by iDEAL directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripesetup_attempt_payment_method_details_ideal",
        title: "setup_attempt_payment_method_details_ideal",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_ideal = {
  readonly bank?:
    | (
        | "abn_amro"
        | "adyen"
        | "asn_bank"
        | "bunq"
        | "buut"
        | "finom"
        | "handelsbanken"
        | "ing"
        | "knab"
        | "mollie"
        | "moneyou"
        | "n26"
        | "nn"
        | "rabobank"
        | "regiobank"
        | "revolut"
        | "sns_bank"
        | "triodos_bank"
        | "van_lanschot"
        | "yoursafe"
      )
    | typeof Schema.Null.Type;
  readonly bic?:
    | (
        | "ABNANL2A"
        | "ADYBNL2A"
        | "ASNBNL21"
        | "BITSNL2A"
        | "BUNQNL2A"
        | "BUUTNL2A"
        | "FNOMNL22"
        | "FVLBNL22"
        | "HANDNL2A"
        | "INGBNL2A"
        | "KNABNL2H"
        | "MLLENL2A"
        | "MOYONL21"
        | "NNBANL2G"
        | "NTSBDEB1"
        | "RABONL2U"
        | "RBRBNL21"
        | "REVOIE23"
        | "REVOLT21"
        | "SNSBNL2A"
        | "TRIONL2U"
      )
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly iban_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details_sofort: Schema.Codec<Stripesetup_attempt_payment_method_details_sofort> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details_sofort> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Bank code of bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          bic: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Bank Identifier Code of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripepayment_method> =>
                    Stripepayment_method,
                ),
              ]).annotate({
                description:
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          generated_sepa_debit_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this SetupAttempt.",
              }),
              Schema.Null,
            ]),
          ),
          iban_last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four characters of the IBAN.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_language: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("de"),
                Schema.Literal("en"),
                Schema.Literal("fr"),
                Schema.Literal("nl"),
              ]).annotate({
                description:
                  "Preferred language of the Sofort authorization page that the customer is redirected to.\nCan be one of `en`, `de`, `fr`, or `nl`",
              }),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by Sofort directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripesetup_attempt_payment_method_details_sofort",
        title: "setup_attempt_payment_method_details_sofort",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details_sofort = {
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bic?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_sepa_debit?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly iban_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_language?:
    | ("de" | "en" | "fr" | "nl")
    | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt_payment_method_details: Schema.Codec<Stripesetup_attempt_payment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt_payment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_acss_debit,
          ),
          amazon_pay: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_amazon_pay,
          ),
          au_becs_debit: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_au_becs_debit,
          ),
          bacs_debit: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_bacs_debit,
          ),
          bancontact: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_bancontact,
          ),
          blik: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_blik,
          ),
          boleto: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_boleto,
          ),
          card: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_card,
          ),
          card_present: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_card_present,
          ),
          cashapp: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_cashapp,
          ),
          ideal: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_ideal,
          ),
          kakao_pay: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_kakao_pay,
          ),
          klarna: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_klarna,
          ),
          kr_card: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_kr_card,
          ),
          link: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_link,
          ),
          naver_pay: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_naver_pay,
          ),
          nz_bank_account: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_nz_bank_account,
          ),
          paypal: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_paypal,
          ),
          payto: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_payto,
          ),
          pix: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_pix,
          ),
          revolut_pay: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_revolut_pay,
          ),
          satispay: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details,
          ),
          sepa_debit: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_sepa_debit,
          ),
          sofort: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_sofort,
          ),
          twint: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_twint,
          ),
          type: Schema.String.annotate({
            description:
              "The type of the payment method used in the SetupIntent (e.g., `card`). An additional hash is included on `payment_method_details` with a name matching this value. It contains confirmation-specific information for the payment method.",
          }).check(Schema.isMaxCodePoints(5000)),
          upi: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_upi,
          ),
          us_bank_account: Schema.optionalKey(
            Stripesetup_attempt_payment_method_details_us_bank_account,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_attempt_payment_method_details",
        title: "SetupAttemptPaymentMethodDetails",
        description: "",
      }),
  );
export type Stripesetup_attempt_payment_method_details = {
  readonly acss_debit?: Stripesetup_attempt_payment_method_details_acss_debit;
  readonly amazon_pay?: Stripesetup_attempt_payment_method_details_amazon_pay;
  readonly au_becs_debit?: Stripesetup_attempt_payment_method_details_au_becs_debit;
  readonly bacs_debit?: Stripesetup_attempt_payment_method_details_bacs_debit;
  readonly bancontact?: Stripesetup_attempt_payment_method_details_bancontact;
  readonly blik?: Stripesetup_attempt_payment_method_details_blik;
  readonly boleto?: Stripesetup_attempt_payment_method_details_boleto;
  readonly card?: Stripesetup_attempt_payment_method_details_card;
  readonly card_present?: Stripesetup_attempt_payment_method_details_card_present;
  readonly cashapp?: Stripesetup_attempt_payment_method_details_cashapp;
  readonly ideal?: Stripesetup_attempt_payment_method_details_ideal;
  readonly kakao_pay?: Stripesetup_attempt_payment_method_details_kakao_pay;
  readonly klarna?: Stripesetup_attempt_payment_method_details_klarna;
  readonly kr_card?: Stripesetup_attempt_payment_method_details_kr_card;
  readonly link?: Stripesetup_attempt_payment_method_details_link;
  readonly naver_pay?: Stripesetup_attempt_payment_method_details_naver_pay;
  readonly nz_bank_account?: Stripesetup_attempt_payment_method_details_nz_bank_account;
  readonly paypal?: Stripesetup_attempt_payment_method_details_paypal;
  readonly payto?: Stripesetup_attempt_payment_method_details_payto;
  readonly pix?: Stripesetup_attempt_payment_method_details_pix;
  readonly revolut_pay?: Stripesetup_attempt_payment_method_details_revolut_pay;
  readonly satispay?: Stripepayment_flows_private_payment_methods_satispay_setup_attempt_details;
  readonly sepa_debit?: Stripesetup_attempt_payment_method_details_sepa_debit;
  readonly sofort?: Stripesetup_attempt_payment_method_details_sofort;
  readonly twint?: Stripesetup_attempt_payment_method_details_twint;
  readonly type: typeof Schema.String.Type;
  readonly upi?: Stripesetup_attempt_payment_method_details_upi;
  readonly us_bank_account?: Stripesetup_attempt_payment_method_details_us_bank_account;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesetup_attempt: Schema.Codec<Stripesetup_attempt> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesetup_attempt> =>
      Schema.StructWithRest(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeapplication,
              ]).annotate({
                description:
                  "The value of [application](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-application) on the SetupIntent at the time of this confirmation.",
              }),
              Schema.Null,
            ]),
          ),
          attach_to_self: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If present, the SetupIntent's payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account\u2019s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
            }),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
                Stripedeleted_customer,
              ]).annotate({
                description:
                  "The value of [customer](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-customer) on the SetupIntent at the time of this confirmation.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The value of [customer_account](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-customer_account) on the SetupIntent at the time of this confirmation.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          flow_directions: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("inbound"),
                  Schema.Literal("outbound"),
                ]),
              ).annotate({
                description:
                  "Indicates the directions of money movement for which this payment method is intended to be used.\n\nInclude `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.",
              }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          object: Schema.Literal("setup_attempt").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          on_behalf_of: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripeaccount> => Stripeaccount,
                ),
              ]).annotate({
                description:
                  "The value of [on_behalf_of](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-on_behalf_of) on the SetupIntent at the time of this confirmation.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend(
              (): Schema.Codec<Stripepayment_method> => Stripepayment_method,
            ),
          ]).annotate({
            description:
              "ID of the payment method used with this SetupAttempt.",
          }),
          payment_method_details: Stripesetup_attempt_payment_method_details,
          setup_error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeapi_errors]).annotate({
                description:
                  "The error encountered during this attempt to confirm the SetupIntent, if any.",
              }),
              Schema.Null,
            ]),
          ),
          setup_intent: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripesetup_intent,
          ]).annotate({
            description: "ID of the SetupIntent that this attempt belongs to.",
          }),
          status: Schema.String.annotate({
            description:
              "Status of this SetupAttempt, one of `requires_confirmation`, `requires_action`, `processing`, `succeeded`, `failed`, or `abandoned`.",
          }).check(Schema.isMaxCodePoints(5000)),
          usage: Schema.String.annotate({
            description:
              "The value of [usage](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-usage) on the SetupIntent at the time of this confirmation, one of `off_session` or `on_session`.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesetup_attempt",
        title: "SetupAttempt",
        description:
          "A SetupAttempt describes one attempted confirmation of a SetupIntent,\nwhether that confirmation is successful or unsuccessful. You can use\nSetupAttempts to inspect details of a specific attempt at setting up a\npayment method using a SetupIntent.",
      }),
  );
export type Stripesetup_attempt = {
  readonly application?:
    | (typeof Schema.String.Type | Stripeapplication)
    | typeof Schema.Null.Type;
  readonly attach_to_self?: typeof Schema.Boolean.Type;
  readonly created: typeof Schema.Number.Type;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer | Stripedeleted_customer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly flow_directions?:
    | ReadonlyArray<"inbound" | "outbound">
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "setup_attempt";
  readonly on_behalf_of?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly payment_method: typeof Schema.String.Type | Stripepayment_method;
  readonly payment_method_details: Stripesetup_attempt_payment_method_details;
  readonly setup_error?: Stripeapi_errors | typeof Schema.Null.Type;
  readonly setup_intent: typeof Schema.String.Type | Stripesetup_intent;
  readonly status: typeof Schema.String.Type;
  readonly usage: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
