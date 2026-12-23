// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripetax_id } from "./catalog.js";
import {
  Stripeaddress,
  Stripefile,
  Stripelegal_entity_company,
  Stripeperson,
} from "./common.js";
import {
  Stripebank_account,
  Stripecard,
  Stripecard_issuing_account_terms_of_service,
} from "./paymentSources.js";
import { Stripetransfer_schedule } from "./transfers.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripeaccount_capabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      acss_debit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Canadian pre-authorized debits payments capability of the account, or whether the account can directly process Canadian pre-authorized debits charges.",
        }),
      ),
      affirm_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Affirm capability of the account, or whether the account can directly process Affirm charges.",
        }),
      ),
      afterpay_clearpay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Afterpay Clearpay capability of the account, or whether the account can directly process Afterpay Clearpay charges.",
        }),
      ),
      alma_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Alma capability of the account, or whether the account can directly process Alma payments.",
        }),
      ),
      amazon_pay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the AmazonPay capability of the account, or whether the account can directly process AmazonPay payments.",
        }),
      ),
      app_distribution: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the `app_distribution` capability of the account, or whether the platform can distribute apps to other accounts.",
        }),
      ),
      au_becs_debit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the BECS Direct Debit (AU) payments capability of the account, or whether the account can directly process BECS Direct Debit (AU) charges.",
        }),
      ),
      bacs_debit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Bacs Direct Debits payments capability of the account, or whether the account can directly process Bacs Direct Debits charges.",
        }),
      ),
      bancontact_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Bancontact payments capability of the account, or whether the account can directly process Bancontact charges.",
        }),
      ),
      bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the customer_balance payments capability of the account, or whether the account can directly process customer_balance charges.",
        }),
      ),
      billie_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Billie capability of the account, or whether the account can directly process Billie payments.",
        }),
      ),
      bizum_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Bizum capability of the account, or whether the account can directly process Bizum payments.",
        }),
      ),
      blik_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the blik payments capability of the account, or whether the account can directly process blik charges.",
        }),
      ),
      blik_recurring_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the BLIK recurring payments capability of the account, or whether the account can accept recurring and subscription BLIK payments.",
        }),
      ),
      boleto_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the boleto payments capability of the account, or whether the account can directly process boleto charges.",
        }),
      ),
      card_issuing: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the card issuing capability of the account, or whether you can use Issuing to distribute funds on cards",
        }),
      ),
      card_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the card payments capability of the account, or whether the account can directly process credit and debit card charges.",
        }),
      ),
      cartes_bancaires_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Cartes Bancaires payments capability of the account, or whether the account can directly process Cartes Bancaires card charges in EUR currency.",
        }),
      ),
      cashapp_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Cash App Pay capability of the account, or whether the account can directly process Cash App Pay payments.",
        }),
      ),
      crypto_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Crypto capability of the account, or whether the account can directly process Crypto payments.",
        }),
      ),
      eps_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the EPS payments capability of the account, or whether the account can directly process EPS charges.",
        }),
      ),
      fpx_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the FPX payments capability of the account, or whether the account can directly process FPX charges.",
        }),
      ),
      gb_bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the GB customer_balance payments (GBP currency) capability of the account, or whether the account can directly process GB customer_balance charges.",
        }),
      ),
      giropay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the giropay payments capability of the account, or whether the account can directly process giropay charges.",
        }),
      ),
      grabpay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the GrabPay payments capability of the account, or whether the account can directly process GrabPay charges.",
        }),
      ),
      ideal_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the iDEAL payments capability of the account, or whether the account can directly process iDEAL charges.",
        }),
      ),
      india_international_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the india_international_payments capability of the account, or whether the account can process international charges (non INR) in India.",
        }),
      ),
      jcb_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the JCB payments capability of the account, or whether the account (Japan only) can directly process JCB credit card charges in JPY currency.",
        }),
      ),
      jp_bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Japanese customer_balance payments (JPY currency) capability of the account, or whether the account can directly process Japanese customer_balance charges.",
        }),
      ),
      kakao_pay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the KakaoPay capability of the account, or whether the account can directly process KakaoPay payments.",
        }),
      ),
      klarna_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Klarna payments capability of the account, or whether the account can directly process Klarna charges.",
        }),
      ),
      konbini_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the konbini payments capability of the account, or whether the account can directly process konbini charges.",
        }),
      ),
      kr_card_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the KrCard capability of the account, or whether the account can directly process KrCard payments.",
        }),
      ),
      legacy_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the legacy payments capability of the account.",
        }),
      ),
      link_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the link_payments capability of the account, or whether the account can directly process Link charges.",
        }),
      ),
      mb_way_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the MB WAY payments capability of the account, or whether the account can directly process MB WAY charges.",
        }),
      ),
      mobilepay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the MobilePay capability of the account, or whether the account can directly process MobilePay charges.",
        }),
      ),
      multibanco_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Multibanco payments capability of the account, or whether the account can directly process Multibanco charges.",
        }),
      ),
      mx_bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Mexican customer_balance payments (MXN currency) capability of the account, or whether the account can directly process Mexican customer_balance charges.",
        }),
      ),
      naver_pay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the NaverPay capability of the account, or whether the account can directly process NaverPay payments.",
        }),
      ),
      nz_bank_account_becs_debit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the New Zealand BECS Direct Debit payments capability of the account, or whether the account can directly process New Zealand BECS Direct Debit charges.",
        }),
      ),
      oxxo_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the OXXO payments capability of the account, or whether the account can directly process OXXO charges.",
        }),
      ),
      p24_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the P24 payments capability of the account, or whether the account can directly process P24 charges.",
        }),
      ),
      pay_by_bank_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the pay_by_bank payments capability of the account, or whether the account can directly process pay_by_bank charges.",
        }),
      ),
      payco_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Payco capability of the account, or whether the account can directly process Payco payments.",
        }),
      ),
      paynow_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the paynow payments capability of the account, or whether the account can directly process paynow charges.",
        }),
      ),
      paypay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Paypay capability of the account, or whether the account can directly process Paypay payments.",
        }),
      ),
      payto_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the PayTo capability of the account, or whether the account can directly process PayTo charges.",
        }),
      ),
      pix_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the pix payments capability of the account, or whether the account can directly process pix charges.",
        }),
      ),
      promptpay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the promptpay payments capability of the account, or whether the account can directly process promptpay charges.",
        }),
      ),
      revolut_pay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the RevolutPay capability of the account, or whether the account can directly process RevolutPay payments.",
        }),
      ),
      samsung_pay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the SamsungPay capability of the account, or whether the account can directly process SamsungPay payments.",
        }),
      ),
      satispay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Satispay capability of the account, or whether the account can directly process Satispay payments.",
        }),
      ),
      scalapay_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Scalapay capability of the account, or whether the account can directly process Scalapay payments.",
        }),
      ),
      sepa_bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the SEPA customer_balance payments (EUR currency) capability of the account, or whether the account can directly process SEPA customer_balance charges.",
        }),
      ),
      sepa_debit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the SEPA Direct Debits payments capability of the account, or whether the account can directly process SEPA Direct Debits charges.",
        }),
      ),
      sequra_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the SeQura capability of the account, or whether the account can directly process SeQura payments.",
        }),
      ),
      sofort_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Sofort payments capability of the account, or whether the account can directly process Sofort charges.",
        }),
      ),
      sunbit_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Sunbit capability of the account, or whether the account can directly process Sunbit payments.",
        }),
      ),
      swish_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Swish capability of the account, or whether the account can directly process Swish payments.",
        }),
      ),
      tax_reporting_us_1099_k: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the tax reporting 1099-K (US) capability of the account.",
        }),
      ),
      tax_reporting_us_1099_misc: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the tax reporting 1099-MISC (US) capability of the account.",
        }),
      ),
      transfers: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the transfers capability of the account, or whether your platform can transfer funds to the account.",
        }),
      ),
      treasury: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the banking capability, or whether the account can have bank accounts.",
        }),
      ),
      twint_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the TWINT capability of the account, or whether the account can directly process TWINT charges.",
        }),
      ),
      upi_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the upi payments capability of the account, or whether the account can directly process upi charges.",
        }),
      ),
      us_bank_account_ach_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the US bank account ACH payments capability of the account, or whether the account can directly process US bank account charges.",
        }),
      ),
      us_bank_transfer_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the US customer_balance payments (USD currency) capability of the account, or whether the account can directly process US customer_balance charges.",
        }),
      ),
      vipps_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Vipps capability of the account, or whether the account can directly process Vipps payments.",
        }),
      ),
      wero_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Wero capability of the account, or whether the account can directly process Wero payments.",
        }),
      ),
      zip_payments: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("pending"),
        ]).annotate({
          description:
            "The status of the Zip capability of the account, or whether the account can directly process Zip charges.",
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
    identifier: "Stripeaccount_capabilities",
    title: "AccountCapabilities",
    description: "",
  }),
);
export type Stripeaccount_capabilities = typeof Stripeaccount_capabilities.Type;
export const Stripeaccount_group_membership = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        payments_pricing: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The group the account is in to determine their payments pricing, and null if the account is on customized pricing. [See the Platform pricing tool documentation](https://docs.stripe.com/connect/platform-pricing-tools) for details.",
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
      identifier: "Stripeaccount_group_membership",
      title: "AccountGroupMembership",
      description: "",
    }),
);
export type Stripeaccount_group_membership =
  typeof Stripeaccount_group_membership.Type;
export const Stripeaccount_tos_acceptance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the account representative accepted their service agreement",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the account representative accepted their service agreement",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        service_agreement: Schema.optionalKey(
          Schema.String.annotate({
            description: "The user's service agreement type",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        user_agent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The user agent of the browser from which the account representative accepted their service agreement",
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
      identifier: "Stripeaccount_tos_acceptance",
      title: "AccountTOSAcceptance",
      description: "",
    }),
);
export type Stripeaccount_tos_acceptance =
  typeof Stripeaccount_tos_acceptance.Type;
export const Stripeaccount_annual_revenue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "A non-negative integer representing the amount in the [smallest currency unit](/currencies#zero-decimal).",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        currency: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
              format: "currency",
            }),
            Schema.Null,
          ]),
        ),
        fiscal_year_end: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.",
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
      identifier: "Stripeaccount_annual_revenue",
      title: "AccountAnnualRevenue",
      description: "",
    }),
);
export type Stripeaccount_annual_revenue =
  typeof Stripeaccount_annual_revenue.Type;
export const Stripeaccount_monthly_estimated_revenue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "A non-negative integer representing how much to charge in the [smallest currency unit](/currencies#zero-decimal).",
        }).check(Schema.isInt()),
        currency: Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_monthly_estimated_revenue",
      title: "AccountMonthlyEstimatedRevenue",
      description: "",
    }),
  );
export type Stripeaccount_monthly_estimated_revenue =
  typeof Stripeaccount_monthly_estimated_revenue.Type;
export const Stripeaccount_unification_account_controller_fees =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payer: Schema.Union([
          Schema.Literal("account"),
          Schema.Literal("application"),
          Schema.Literal("application_custom"),
          Schema.Literal("application_express"),
        ]).annotate({
          description:
            "A value indicating the responsible payer of a bundle of Stripe fees for pricing-control eligible products on this account. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior).",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_unification_account_controller_fees",
      title: "AccountUnificationAccountControllerFees",
      description: "",
    }),
  );
export type Stripeaccount_unification_account_controller_fees =
  typeof Stripeaccount_unification_account_controller_fees.Type;
export const Stripeaccount_unification_account_controller_losses =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payments: Schema.Union([
          Schema.Literal("application"),
          Schema.Literal("stripe"),
        ]).annotate({
          description:
            "A value indicating who is liable when this account can't pay back negative balances from payments.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_unification_account_controller_losses",
      title: "AccountUnificationAccountControllerLosses",
      description: "",
    }),
  );
export type Stripeaccount_unification_account_controller_losses =
  typeof Stripeaccount_unification_account_controller_losses.Type;
export const Stripeaccount_unification_account_controller_stripe_dashboard =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Union([
          Schema.Literal("express"),
          Schema.Literal("full"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "A value indicating the Stripe dashboard this account has access to independent of the Connect application.",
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
        "Stripeaccount_unification_account_controller_stripe_dashboard",
      title: "AccountUnificationAccountControllerStripeDashboard",
      description: "",
    }),
  );
export type Stripeaccount_unification_account_controller_stripe_dashboard =
  typeof Stripeaccount_unification_account_controller_stripe_dashboard.Type;
export const Stripeaccount_requirements_alternative =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        alternative_fields_due: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Fields that can be provided to resolve all fields in `original_fields_due`.",
        }),
        original_fields_due: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Fields that are due and can be resolved by providing all fields in `alternative_fields_due`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_requirements_alternative",
      title: "AccountRequirementsAlternative",
      description: "",
    }),
  );
export type Stripeaccount_requirements_alternative =
  typeof Stripeaccount_requirements_alternative.Type;
export const Stripeaccount_requirements_error =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.Union([
          Schema.Literal("external_request"),
          Schema.Literal("information_missing"),
          Schema.Literal("invalid_address_city_state_postal_code"),
          Schema.Literal("invalid_address_cmra_address"),
          Schema.Literal("invalid_address_highway_contract_box"),
          Schema.Literal("invalid_address_private_mailbox"),
          Schema.Literal("invalid_address_registered_agent_address"),
          Schema.Literal("invalid_business_profile_name"),
          Schema.Literal("invalid_business_profile_name_denylisted"),
          Schema.Literal("invalid_company_name_denylisted"),
          Schema.Literal("invalid_dob_age_over_maximum"),
          Schema.Literal("invalid_dob_age_under_18"),
          Schema.Literal("invalid_dob_age_under_minimum"),
          Schema.Literal("invalid_product_description_length"),
          Schema.Literal("invalid_product_description_url_match"),
          Schema.Literal("invalid_representative_country"),
          Schema.Literal("invalid_signator"),
          Schema.Literal("invalid_statement_descriptor_business_mismatch"),
          Schema.Literal("invalid_statement_descriptor_denylisted"),
          Schema.Literal("invalid_statement_descriptor_length"),
          Schema.Literal("invalid_statement_descriptor_prefix_denylisted"),
          Schema.Literal("invalid_statement_descriptor_prefix_mismatch"),
          Schema.Literal("invalid_street_address"),
          Schema.Literal("invalid_tax_id"),
          Schema.Literal("invalid_tax_id_format"),
          Schema.Literal("invalid_tos_acceptance"),
          Schema.Literal("invalid_url_denylisted"),
          Schema.Literal("invalid_url_format"),
          Schema.Literal("invalid_url_web_presence_detected"),
          Schema.Literal("invalid_url_website_business_information_mismatch"),
          Schema.Literal("invalid_url_website_empty"),
          Schema.Literal("invalid_url_website_inaccessible"),
          Schema.Literal("invalid_url_website_inaccessible_geoblocked"),
          Schema.Literal("invalid_url_website_inaccessible_password_protected"),
          Schema.Literal("invalid_url_website_incomplete"),
          Schema.Literal("invalid_url_website_incomplete_cancellation_policy"),
          Schema.Literal(
            "invalid_url_website_incomplete_customer_service_details",
          ),
          Schema.Literal("invalid_url_website_incomplete_legal_restrictions"),
          Schema.Literal("invalid_url_website_incomplete_refund_policy"),
          Schema.Literal("invalid_url_website_incomplete_return_policy"),
          Schema.Literal("invalid_url_website_incomplete_terms_and_conditions"),
          Schema.Literal("invalid_url_website_incomplete_under_construction"),
          Schema.Literal("invalid_url_website_other"),
          Schema.Literal("invalid_value_other"),
          Schema.Literal("unsupported_business_type"),
          Schema.Literal("verification_directors_mismatch"),
          Schema.Literal("verification_document_address_mismatch"),
          Schema.Literal("verification_document_address_missing"),
          Schema.Literal("verification_document_corrupt"),
          Schema.Literal("verification_document_country_not_supported"),
          Schema.Literal("verification_document_directors_mismatch"),
          Schema.Literal("verification_document_dob_mismatch"),
          Schema.Literal("verification_document_duplicate_type"),
          Schema.Literal("verification_document_expired"),
          Schema.Literal("verification_document_failed_copy"),
          Schema.Literal("verification_document_failed_greyscale"),
          Schema.Literal("verification_document_failed_other"),
          Schema.Literal("verification_document_failed_test_mode"),
          Schema.Literal("verification_document_fraudulent"),
          Schema.Literal("verification_document_id_number_mismatch"),
          Schema.Literal("verification_document_id_number_missing"),
          Schema.Literal("verification_document_incomplete"),
          Schema.Literal("verification_document_invalid"),
          Schema.Literal("verification_document_issue_or_expiry_date_missing"),
          Schema.Literal("verification_document_manipulated"),
          Schema.Literal("verification_document_missing_back"),
          Schema.Literal("verification_document_missing_front"),
          Schema.Literal("verification_document_name_mismatch"),
          Schema.Literal("verification_document_name_missing"),
          Schema.Literal("verification_document_nationality_mismatch"),
          Schema.Literal("verification_document_not_readable"),
          Schema.Literal("verification_document_not_signed"),
          Schema.Literal("verification_document_not_uploaded"),
          Schema.Literal("verification_document_photo_mismatch"),
          Schema.Literal("verification_document_too_large"),
          Schema.Literal("verification_document_type_not_supported"),
          Schema.Literal("verification_extraneous_directors"),
          Schema.Literal("verification_failed_address_match"),
          Schema.Literal("verification_failed_authorizer_authority"),
          Schema.Literal("verification_failed_business_iec_number"),
          Schema.Literal("verification_failed_document_match"),
          Schema.Literal("verification_failed_id_number_match"),
          Schema.Literal("verification_failed_keyed_identity"),
          Schema.Literal("verification_failed_keyed_match"),
          Schema.Literal("verification_failed_name_match"),
          Schema.Literal("verification_failed_other"),
          Schema.Literal("verification_failed_representative_authority"),
          Schema.Literal("verification_failed_residential_address"),
          Schema.Literal("verification_failed_tax_id_match"),
          Schema.Literal("verification_failed_tax_id_not_issued"),
          Schema.Literal("verification_legal_entity_structure_mismatch"),
          Schema.Literal("verification_missing_directors"),
          Schema.Literal("verification_missing_executives"),
          Schema.Literal("verification_missing_owners"),
          Schema.Literal("verification_rejected_ownership_exemption_reason"),
          Schema.Literal(
            "verification_requires_additional_memorandum_of_associations",
          ),
          Schema.Literal(
            "verification_requires_additional_proof_of_registration",
          ),
          Schema.Literal("verification_supportability"),
        ]).annotate({ description: "The code for the type of error." }),
        reason: Schema.String.annotate({
          description:
            "An informative message that indicates the error type and provides additional details about the error.",
        }).check(Schema.isMaxCodePoints(5000)),
        requirement: Schema.String.annotate({
          description:
            "The specific user onboarding requirement field (in the requirements hash) that needs to be resolved.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_requirements_error",
      title: "AccountRequirementsError",
      description: "",
    }),
  );
export type Stripeaccount_requirements_error =
  typeof Stripeaccount_requirements_error.Type;
export const Stripeaccount_bacs_debit_payments_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Bacs Direct Debit display name for this account. For payments made with Bacs Direct Debit, this name appears on the mandate as the statement descriptor. Mobile banking apps display it as the name of the business. To use custom branding, set the Bacs Direct Debit Display Name during or right after creation. Custom branding incurs an additional monthly fee for the platform. The fee appears 5 business days after requesting Bacs. If you don't set the display name before requesting Bacs capability, it's automatically set as \"Stripe\" and the account is onboarded to Stripe branding, which is free.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        service_user_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Bacs Direct Debit Service user number for this account. For payments made with Bacs Direct Debit, this number is a unique identifier of the account with our banking partners.",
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
      identifier: "Stripeaccount_bacs_debit_payments_settings",
      title: "AccountBacsDebitPaymentsSettings",
      description: "",
    }),
  );
export type Stripeaccount_bacs_debit_payments_settings =
  typeof Stripeaccount_bacs_debit_payments_settings.Type;
export const Stripeaccount_dashboard_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        display_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The display name for this account. This is used on the Stripe Dashboard to differentiate between accounts.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        timezone: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The timezone used in the Stripe Dashboard for this account. A list of possible time zone values is maintained at the [IANA Time Zone Database](http://www.iana.org/time-zones).",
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
      identifier: "Stripeaccount_dashboard_settings",
      title: "AccountDashboardSettings",
      description: "",
    }),
  );
export type Stripeaccount_dashboard_settings =
  typeof Stripeaccount_dashboard_settings.Type;
export const Stripeaccount_payments_settings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        statement_descriptor: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        statement_descriptor_kana: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Kana variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        statement_descriptor_kanji: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Kanji variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).",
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
      identifier: "Stripeaccount_payments_settings",
      title: "AccountPaymentsSettings",
      description: "",
    }),
);
export type Stripeaccount_payments_settings =
  typeof Stripeaccount_payments_settings.Type;
export const Stripeaccount_sepa_debit_payments_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        creditor_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "SEPA creditor identifier that identifies the company making the payment.",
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
      identifier: "Stripeaccount_sepa_debit_payments_settings",
      title: "AccountSepaDebitPaymentsSettings",
      description: "",
    }),
  );
export type Stripeaccount_sepa_debit_payments_settings =
  typeof Stripeaccount_sepa_debit_payments_settings.Type;
export const Stripeaccount_decline_charge_on = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        avs_failure: Schema.Boolean.annotate({
          description:
            "Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.",
        }),
        cvc_failure: Schema.Boolean.annotate({
          description:
            "Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeaccount_decline_charge_on",
      title: "AccountDeclineChargeOn",
      description: "",
    }),
);
export type Stripeaccount_decline_charge_on =
  typeof Stripeaccount_decline_charge_on.Type;
export const Stripeaccount_terms_of_service = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The Unix timestamp marking when the account representative accepted the service agreement.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        ip: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The IP address from which the account representative accepted the service agreement.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        user_agent: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The user agent of the browser from which the account representative accepted the service agreement.",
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
      identifier: "Stripeaccount_terms_of_service",
      title: "AccountTermsOfService",
      description: "",
    }),
);
export type Stripeaccount_terms_of_service =
  typeof Stripeaccount_terms_of_service.Type;
export const Stripeaccount_paypay_site_accessible_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripeaccount_paypay_site_accessible_settings",
      title: "AccountPaypaySiteAccessibleSettings",
      description: "",
    }),
  );
export type Stripeaccount_paypay_site_accessible_settings =
  typeof Stripeaccount_paypay_site_accessible_settings.Type;
export const Stripeaccount_paypay_site_in_development_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        password_provided: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Field to indicate that the website password has been provided.",
          }),
        ),
        username: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The username needed to access your business's website.",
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
      identifier: "Stripeaccount_paypay_site_in_development_settings",
      title: "AccountPaypaySiteInDevelopmentSettings",
      description: "",
    }),
  );
export type Stripeaccount_paypay_site_in_development_settings =
  typeof Stripeaccount_paypay_site_in_development_settings.Type;
export const Stripeaccount_paypay_site_restricted_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payment_flow_file: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "File explaining the payment flow for your business.",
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
      identifier: "Stripeaccount_paypay_site_restricted_settings",
      title: "AccountPaypaySiteRestrictedSettings",
      description: "",
    }),
  );
export type Stripeaccount_paypay_site_restricted_settings =
  typeof Stripeaccount_paypay_site_restricted_settings.Type;
export const Stripeaccount_business_profile: Schema.Codec<Stripeaccount_business_profile> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_business_profile> =>
      Schema.StructWithRest(
        Schema.Struct({
          annual_revenue: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaccount_annual_revenue]).annotate({
                description:
                  "The applicant's gross annual revenue for its preceding fiscal year.",
              }),
              Schema.Null,
            ]),
          ),
          estimated_worker_count: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "An estimated upper bound of employees, contractors, vendors, etc. currently working for the business.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          mcc: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "[The merchant category code for the account](/connect/setting-mcc). MCCs are used to classify businesses based on the goods or services they provide.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          minority_owned_business_designation: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("lgbtqi_owned_business"),
                  Schema.Literal("minority_owned_business"),
                  Schema.Literal("none_of_these_apply"),
                  Schema.Literal("prefer_not_to_answer"),
                  Schema.Literal("women_owned_business"),
                ]),
              ).annotate({
                description:
                  "Whether the business is a minority-owned, women-owned, and/or LGBTQI+ -owned business.",
              }),
              Schema.Null,
            ]),
          ),
          monthly_estimated_revenue: Schema.optionalKey(
            Stripeaccount_monthly_estimated_revenue,
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The customer-facing business name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          product_description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.",
              }).check(Schema.isMaxCodePoints(40000)),
              Schema.Null,
            ]),
          ),
          specified_commercial_transactions_act_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A link to the business's publicly available terms related to the Specified Commercial Transaction Act. Only used for accounts in Japan.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          support_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "A publicly available mailing address for sending support issues to.",
              }),
              Schema.Null,
            ]),
          ),
          support_email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A publicly available email address for sending support issues to.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          support_phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A publicly available phone number to call with support issues.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          support_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A publicly available website for handling support issues.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The business's publicly available website.",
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
        identifier: "Stripeaccount_business_profile",
        title: "AccountBusinessProfile",
        description: "",
      }),
  );
export type Stripeaccount_business_profile = {
  readonly annual_revenue?:
    | Stripeaccount_annual_revenue
    | typeof Schema.Null.Type;
  readonly estimated_worker_count?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly mcc?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly minority_owned_business_designation?:
    | ReadonlyArray<
        | "lgbtqi_owned_business"
        | "minority_owned_business"
        | "none_of_these_apply"
        | "prefer_not_to_answer"
        | "women_owned_business"
      >
    | typeof Schema.Null.Type;
  readonly monthly_estimated_revenue?: Stripeaccount_monthly_estimated_revenue;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly product_description?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly specified_commercial_transactions_act_url?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly support_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly support_email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly support_phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly support_url?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly url?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_unification_account_controller: Schema.Codec<Stripeaccount_unification_account_controller> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_unification_account_controller> =>
      Schema.StructWithRest(
        Schema.Struct({
          fees: Schema.optionalKey(
            Stripeaccount_unification_account_controller_fees,
          ),
          is_controller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "`true` if the Connect application retrieving the resource controls the account and can therefore exercise [platform controls](https://docs.stripe.com/connect/platform-controls-for-standard-accounts). Otherwise, this field is null.",
            }),
          ),
          losses: Schema.optionalKey(
            Stripeaccount_unification_account_controller_losses,
          ),
          requirement_collection: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("application"),
              Schema.Literal("stripe"),
            ]).annotate({
              description:
                "A value indicating responsibility for collecting requirements on this account. Only returned when the Connect application retrieving the resource controls the account.",
            }),
          ),
          stripe_dashboard: Schema.optionalKey(
            Stripeaccount_unification_account_controller_stripe_dashboard,
          ),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("application"),
          ]).annotate({
            description:
              "The controller type. Can be `application`, if a Connect application controls the account, or `account`, if the account controls itself.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_unification_account_controller",
        title: "AccountUnificationAccountController",
        description: "",
      }),
  );
export type Stripeaccount_unification_account_controller = {
  readonly fees?: Stripeaccount_unification_account_controller_fees;
  readonly is_controller?: typeof Schema.Boolean.Type;
  readonly losses?: Stripeaccount_unification_account_controller_losses;
  readonly requirement_collection?: "application" | "stripe";
  readonly stripe_dashboard?: Stripeaccount_unification_account_controller_stripe_dashboard;
  readonly type: "account" | "application";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_future_requirements: Schema.Codec<Stripeaccount_future_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_future_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.",
              }),
              Schema.Null,
            ]),
          ),
          current_deadline: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty. After the transition, `currently_due` requirements may immediately become `past_due`, but the account may also be given a grace period depending on its enablement state prior to transitioning.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that need to be resolved to keep the account enabled. If not resolved by `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash.",
              }),
              Schema.Null,
            ]),
          ),
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("action_required.requested_capabilities"),
                Schema.Literal("listed"),
                Schema.Literal("other"),
                Schema.Literal("platform_paused"),
                Schema.Literal("rejected.fraud"),
                Schema.Literal("rejected.incomplete_verification"),
                Schema.Literal("rejected.listed"),
                Schema.Literal("rejected.other"),
                Schema.Literal("rejected.platform_fraud"),
                Schema.Literal("rejected.platform_other"),
                Schema.Literal("rejected.platform_terms_of_service"),
                Schema.Literal("rejected.terms_of_service"),
                Schema.Literal("requirements.past_due"),
                Schema.Literal("requirements.pending_verification"),
                Schema.Literal("under_review"),
              ]).annotate({
                description:
                  "This is typed as an enum for consistency with `requirements.disabled_reason`.",
              }),
              Schema.Null,
            ]),
          ),
          errors: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_error).annotate({
                description:
                  "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
              }),
              Schema.Null,
            ]),
          ),
          eventually_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well.",
              }),
              Schema.Null,
            ]),
          ),
          past_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that haven't been resolved by `requirements.current_deadline`. These fields need to be resolved to enable the capability on the account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
              }),
              Schema.Null,
            ]),
          ),
          pending_verification: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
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
        identifier: "Stripeaccount_future_requirements",
        title: "AccountFutureRequirements",
        description: "",
      }),
  );
export type Stripeaccount_future_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly current_deadline?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly currently_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly disabled_reason?:
    | (
        | "action_required.requested_capabilities"
        | "listed"
        | "other"
        | "platform_paused"
        | "rejected.fraud"
        | "rejected.incomplete_verification"
        | "rejected.listed"
        | "rejected.other"
        | "rejected.platform_fraud"
        | "rejected.platform_other"
        | "rejected.platform_terms_of_service"
        | "rejected.terms_of_service"
        | "requirements.past_due"
        | "requirements.pending_verification"
        | "under_review"
      )
    | typeof Schema.Null.Type;
  readonly errors?:
    | ReadonlyArray<Stripeaccount_requirements_error>
    | typeof Schema.Null.Type;
  readonly eventually_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly past_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly pending_verification?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_requirements: Schema.Codec<Stripeaccount_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Many alternatives can list the same `original_fields_due`, and any of these alternatives can serve as a pathway for attempting to resolve the fields again. Re-providing `original_fields_due` also serves as a pathway for attempting to resolve the fields again.",
              }),
              Schema.Null,
            ]),
          ),
          current_deadline: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date by which the fields in `currently_due` must be collected to keep the account enabled. These fields may disable the account sooner if the next threshold is reached before they are collected.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that need to be resolved to keep the account enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the account will be disabled.",
              }),
              Schema.Null,
            ]),
          ),
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("action_required.requested_capabilities"),
                Schema.Literal("listed"),
                Schema.Literal("other"),
                Schema.Literal("platform_paused"),
                Schema.Literal("rejected.fraud"),
                Schema.Literal("rejected.incomplete_verification"),
                Schema.Literal("rejected.listed"),
                Schema.Literal("rejected.other"),
                Schema.Literal("rejected.platform_fraud"),
                Schema.Literal("rejected.platform_other"),
                Schema.Literal("rejected.platform_terms_of_service"),
                Schema.Literal("rejected.terms_of_service"),
                Schema.Literal("requirements.past_due"),
                Schema.Literal("requirements.pending_verification"),
                Schema.Literal("under_review"),
              ]).annotate({
                description:
                  "If the account is disabled, this enum describes why. [Learn more about handling verification issues](https://docs.stripe.com/connect/handling-api-verification).",
              }),
              Schema.Null,
            ]),
          ),
          errors: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_error).annotate({
                description:
                  "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
              }),
              Schema.Null,
            ]),
          ),
          eventually_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.",
              }),
              Schema.Null,
            ]),
          ),
          past_due: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the account.",
              }),
              Schema.Null,
            ]),
          ),
          pending_verification: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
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
        identifier: "Stripeaccount_requirements",
        title: "AccountRequirements",
        description: "",
      }),
  );
export type Stripeaccount_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly current_deadline?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly currently_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly disabled_reason?:
    | (
        | "action_required.requested_capabilities"
        | "listed"
        | "other"
        | "platform_paused"
        | "rejected.fraud"
        | "rejected.incomplete_verification"
        | "rejected.listed"
        | "rejected.other"
        | "rejected.platform_fraud"
        | "rejected.platform_other"
        | "rejected.platform_terms_of_service"
        | "rejected.terms_of_service"
        | "requirements.past_due"
        | "requirements.pending_verification"
        | "under_review"
      )
    | typeof Schema.Null.Type;
  readonly errors?:
    | ReadonlyArray<Stripeaccount_requirements_error>
    | typeof Schema.Null.Type;
  readonly eventually_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly past_due?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly pending_verification?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_capability_future_requirements: Schema.Codec<Stripeaccount_capability_future_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_capability_future_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Multiple alternatives can reference the same `original_fields_due`. When this happens, any of these alternatives can serve as a pathway for attempting to resolve the fields. Additionally, providing `original_fields_due` again also serves as a pathway for attempting to resolve the fields.",
              }),
              Schema.Null,
            ]),
          ),
          current_deadline: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Date on which `future_requirements` becomes the main `requirements` hash and `future_requirements` becomes empty. After the transition, `currently_due` requirements may immediately become `past_due`, but the account may also be given a grace period depending on the capability's enablement state prior to transitioning.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that need to be resolved to keep the capability enabled. If not resolved by `future_requirements[current_deadline]`, these fields will transition to the main `requirements` hash.",
          }),
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("other"),
                Schema.Literal("paused.inactivity"),
                Schema.Literal("pending.onboarding"),
                Schema.Literal("pending.review"),
                Schema.Literal("platform_disabled"),
                Schema.Literal("platform_paused"),
                Schema.Literal("rejected.inactivity"),
                Schema.Literal("rejected.other"),
                Schema.Literal("rejected.unsupported_business"),
                Schema.Literal("requirements.fields_needed"),
              ]).annotate({
                description:
                  "This is typed as an enum for consistency with `requirements.disabled_reason`, but it safe to assume `future_requirements.disabled_reason` is null because fields in `future_requirements` will never disable the account.",
              }),
              Schema.Null,
            ]),
          ),
          errors: Schema.Array(Stripeaccount_requirements_error).annotate({
            description:
              "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
          }),
          eventually_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well.",
          }),
          past_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that haven't been resolved by `requirements.current_deadline`. These fields need to be resolved to enable the capability on the account. `future_requirements.past_due` is a subset of `requirements.past_due`.",
          }),
          pending_verification: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_capability_future_requirements",
        title: "AccountCapabilityFutureRequirements",
        description: "",
      }),
  );
export type Stripeaccount_capability_future_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly current_deadline?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly currently_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly disabled_reason?:
    | (
        | "other"
        | "paused.inactivity"
        | "pending.onboarding"
        | "pending.review"
        | "platform_disabled"
        | "platform_paused"
        | "rejected.inactivity"
        | "rejected.other"
        | "rejected.unsupported_business"
        | "requirements.fields_needed"
      )
    | typeof Schema.Null.Type;
  readonly errors: ReadonlyArray<Stripeaccount_requirements_error>;
  readonly eventually_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly past_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly pending_verification: ReadonlyArray<typeof Schema.String.Type>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_capability_requirements: Schema.Codec<Stripeaccount_capability_requirements> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_capability_requirements> =>
      Schema.StructWithRest(
        Schema.Struct({
          alternatives: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeaccount_requirements_alternative).annotate({
                description:
                  "Fields that are due and can be resolved by providing the corresponding alternative fields instead. Multiple alternatives can reference the same `original_fields_due`. When this happens, any of these alternatives can serve as a pathway for attempting to resolve the fields. Additionally, providing `original_fields_due` again also serves as a pathway for attempting to resolve the fields.",
              }),
              Schema.Null,
            ]),
          ),
          current_deadline: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The date by which all required account information must be both submitted and verified. This includes fields listed in `currently_due` as well as those in `pending_verification`. If any required information is missing or unverified by this date, the account may be disabled. Note that `current_deadline` may change if additional `currently_due` requirements are requested.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          currently_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that need to be resolved to keep the capability enabled. If not resolved by `current_deadline`, these fields will appear in `past_due` as well, and the capability is disabled.",
          }),
          disabled_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("other"),
                Schema.Literal("paused.inactivity"),
                Schema.Literal("pending.onboarding"),
                Schema.Literal("pending.review"),
                Schema.Literal("platform_disabled"),
                Schema.Literal("platform_paused"),
                Schema.Literal("rejected.inactivity"),
                Schema.Literal("rejected.other"),
                Schema.Literal("rejected.unsupported_business"),
                Schema.Literal("requirements.fields_needed"),
              ]).annotate({
                description:
                  "Description of why the capability is disabled. [Learn more about handling verification issues](https://docs.stripe.com/connect/handling-api-verification).",
              }),
              Schema.Null,
            ]),
          ),
          errors: Schema.Array(Stripeaccount_requirements_error).annotate({
            description:
              "Fields that are `currently_due` and need to be collected again because validation or verification failed.",
          }),
          eventually_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields you must collect when all thresholds are reached. As they become required, they appear in `currently_due` as well, and `current_deadline` becomes set.",
          }),
          past_due: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that haven't been resolved by `current_deadline`. These fields need to be resolved to enable the capability on the account.",
          }),
          pending_verification: Schema.Array(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({
            description:
              "Fields that are being reviewed, or might become required depending on the results of a review. If the review fails, these fields can move to `eventually_due`, `currently_due`, `past_due` or `alternatives`. Fields might appear in `eventually_due`, `currently_due`, `past_due` or `alternatives` and in `pending_verification` if one verification fails but another is still pending.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_capability_requirements",
        title: "AccountCapabilityRequirements",
        description: "",
      }),
  );
export type Stripeaccount_capability_requirements = {
  readonly alternatives?:
    | ReadonlyArray<Stripeaccount_requirements_alternative>
    | typeof Schema.Null.Type;
  readonly current_deadline?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly currently_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly disabled_reason?:
    | (
        | "other"
        | "paused.inactivity"
        | "pending.onboarding"
        | "pending.review"
        | "platform_disabled"
        | "platform_paused"
        | "rejected.inactivity"
        | "rejected.other"
        | "rejected.unsupported_business"
        | "requirements.fields_needed"
      )
    | typeof Schema.Null.Type;
  readonly errors: ReadonlyArray<Stripeaccount_requirements_error>;
  readonly eventually_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly past_due: ReadonlyArray<typeof Schema.String.Type>;
  readonly pending_verification: ReadonlyArray<typeof Schema.String.Type>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_card_issuing_settings: Schema.Codec<Stripeaccount_card_issuing_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_card_issuing_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          tos_acceptance: Schema.optionalKey(
            Stripecard_issuing_account_terms_of_service,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_card_issuing_settings",
        title: "AccountCardIssuingSettings",
        description: "",
      }),
  );
export type Stripeaccount_card_issuing_settings = {
  readonly tos_acceptance?: Stripecard_issuing_account_terms_of_service;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_card_payments_settings: Schema.Codec<Stripeaccount_card_payments_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_card_payments_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          decline_on: Schema.optionalKey(Stripeaccount_decline_charge_on),
          statement_descriptor_prefix: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge. `statement_descriptor_prefix` is useful for maximizing descriptor space for the dynamic portion.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          statement_descriptor_prefix_kana: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kana variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kana` specified on the charge. `statement_descriptor_prefix_kana` is useful for maximizing descriptor space for the dynamic portion.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          statement_descriptor_prefix_kanji: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Kanji variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kanji` specified on the charge. `statement_descriptor_prefix_kanji` is useful for maximizing descriptor space for the dynamic portion.",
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
        identifier: "Stripeaccount_card_payments_settings",
        title: "AccountCardPaymentsSettings",
        description: "",
      }),
  );
export type Stripeaccount_card_payments_settings = {
  readonly decline_on?: Stripeaccount_decline_charge_on;
  readonly statement_descriptor_prefix?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly statement_descriptor_prefix_kana?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly statement_descriptor_prefix_kanji?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_payout_settings: Schema.Codec<Stripeaccount_payout_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_payout_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          debit_negative_balances: Schema.Boolean.annotate({
            description:
              "A Boolean indicating if Stripe should try to reclaim negative balances from an attached bank account. See [Understanding Connect account balances](/connect/account-balances) for details. The default value is `false` when [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, otherwise `true`.",
          }),
          schedule: Stripetransfer_schedule,
          statement_descriptor: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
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
        identifier: "Stripeaccount_payout_settings",
        title: "AccountPayoutSettings",
        description: "",
      }),
  );
export type Stripeaccount_payout_settings = {
  readonly debit_negative_balances: typeof Schema.Boolean.Type;
  readonly schedule: Stripetransfer_schedule;
  readonly statement_descriptor?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_treasury_settings: Schema.Codec<Stripeaccount_treasury_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_treasury_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          tos_acceptance: Schema.optionalKey(Stripeaccount_terms_of_service),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_treasury_settings",
        title: "AccountTreasurySettings",
        description: "",
      }),
  );
export type Stripeaccount_treasury_settings = {
  readonly tos_acceptance?: Stripeaccount_terms_of_service;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_paypay_site_settings: Schema.Codec<Stripeaccount_paypay_site_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_paypay_site_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          accessible: Schema.optionalKey(
            Stripeaccount_paypay_site_accessible_settings,
          ),
          in_development: Schema.optionalKey(
            Stripeaccount_paypay_site_in_development_settings,
          ),
          restricted: Schema.optionalKey(
            Stripeaccount_paypay_site_restricted_settings,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("accessible"),
              Schema.Literal("in_development"),
              Schema.Literal("restricted"),
            ]).annotate({
              description: "The status of your business's website.",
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
        identifier: "Stripeaccount_paypay_site_settings",
        title: "AccountPaypaySiteSettings",
        description: "",
      }),
  );
export type Stripeaccount_paypay_site_settings = {
  readonly accessible?: Stripeaccount_paypay_site_accessible_settings;
  readonly in_development?: Stripeaccount_paypay_site_in_development_settings;
  readonly restricted?: Stripeaccount_paypay_site_restricted_settings;
  readonly type?: "accessible" | "in_development" | "restricted";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_branding_settings: Schema.Codec<Stripeaccount_branding_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_branding_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          icon: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) An icon for the account. Must be square and at least 128px x 128px.",
              }),
              Schema.Null,
            ]),
          ),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripefile,
              ]).annotate({
                description:
                  "(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A logo for the account that will be used in Checkout instead of the icon and without the account's name next to it if provided. Must be at least 128px x 128px.",
              }),
              Schema.Null,
            ]),
          ),
          primary_color: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A CSS hex color value representing the primary branding color for this account",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          secondary_color: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A CSS hex color value representing the secondary branding color for this account",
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
        identifier: "Stripeaccount_branding_settings",
        title: "AccountBrandingSettings",
        description: "",
      }),
  );
export type Stripeaccount_branding_settings = {
  readonly icon?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
  readonly logo?:
    | (typeof Schema.String.Type | Stripefile)
    | typeof Schema.Null.Type;
  readonly primary_color?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly secondary_color?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_paypay_payments_settings: Schema.Codec<Stripeaccount_paypay_payments_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_paypay_payments_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          additional_files: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ).annotate({
              description:
                "Additional files that are required to support the onboarding process of your business.",
            }),
          ),
          goods_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("digital_content"),
              Schema.Literal("other"),
            ]).annotate({
              description:
                "The type of goods your business sells. Use `digital_content` if you sell digital content. Use `other` for all other types of goods or services.",
            }),
          ),
          site: Schema.optionalKey(Stripeaccount_paypay_site_settings),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_paypay_payments_settings",
        title: "AccountPaypayPaymentsSettings",
        description: "",
      }),
  );
export type Stripeaccount_paypay_payments_settings = {
  readonly additional_files?: ReadonlyArray<typeof Schema.String.Type>;
  readonly goods_type?: "digital_content" | "other";
  readonly site?: Stripeaccount_paypay_site_settings;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_invoices_settings: Schema.Codec<Stripeaccount_invoices_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_invoices_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          default_account_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Stripetax_id,
                ]),
              ).annotate({
                description:
                  "The list of default Account Tax IDs to automatically include on invoices. Account Tax IDs get added when an invoice is finalized.",
              }),
              Schema.Null,
            ]),
          ),
          hosted_payment_method_save: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("never"),
                Schema.Literal("offer"),
              ]).annotate({
                description:
                  "Whether to save the payment method after a payment is completed for a one-time invoice or a subscription invoice when the customer already has a default payment method on the hosted invoice page.",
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
        identifier: "Stripeaccount_invoices_settings",
        title: "AccountInvoicesSettings",
        description: "",
      }),
  );
export type Stripeaccount_invoices_settings = {
  readonly default_account_tax_ids?:
    | ReadonlyArray<typeof Schema.String.Type | Stripetax_id>
    | typeof Schema.Null.Type;
  readonly hosted_payment_method_save?:
    | ("always" | "never" | "offer")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount_settings: Schema.Codec<Stripeaccount_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          bacs_debit_payments: Schema.optionalKey(
            Stripeaccount_bacs_debit_payments_settings,
          ),
          branding: Stripeaccount_branding_settings,
          card_issuing: Schema.optionalKey(Stripeaccount_card_issuing_settings),
          card_payments: Stripeaccount_card_payments_settings,
          dashboard: Stripeaccount_dashboard_settings,
          invoices: Schema.optionalKey(Stripeaccount_invoices_settings),
          payments: Stripeaccount_payments_settings,
          payouts: Schema.optionalKey(Stripeaccount_payout_settings),
          paypay_payments: Schema.optionalKey(
            Stripeaccount_paypay_payments_settings,
          ),
          sepa_debit_payments: Schema.optionalKey(
            Stripeaccount_sepa_debit_payments_settings,
          ),
          treasury: Schema.optionalKey(Stripeaccount_treasury_settings),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeaccount_settings",
        title: "AccountSettings",
        description: "",
      }),
  );
export type Stripeaccount_settings = {
  readonly bacs_debit_payments?: Stripeaccount_bacs_debit_payments_settings;
  readonly branding: Stripeaccount_branding_settings;
  readonly card_issuing?: Stripeaccount_card_issuing_settings;
  readonly card_payments: Stripeaccount_card_payments_settings;
  readonly dashboard: Stripeaccount_dashboard_settings;
  readonly invoices?: Stripeaccount_invoices_settings;
  readonly payments: Stripeaccount_payments_settings;
  readonly payouts?: Stripeaccount_payout_settings;
  readonly paypay_payments?: Stripeaccount_paypay_payments_settings;
  readonly sepa_debit_payments?: Stripeaccount_sepa_debit_payments_settings;
  readonly treasury?: Stripeaccount_treasury_settings;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeaccount: Schema.Codec<Stripeaccount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeaccount> =>
      Schema.StructWithRest(
        Schema.Struct({
          business_profile: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaccount_business_profile]).annotate({
                description: "Business information about the account.",
              }),
              Schema.Null,
            ]),
          ),
          business_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("government_entity"),
                Schema.Literal("individual"),
                Schema.Literal("non_profit"),
              ]).annotate({ description: "The business type." }),
              Schema.Null,
            ]),
          ),
          capabilities: Schema.optionalKey(Stripeaccount_capabilities),
          charges_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the account can process charges.",
            }),
          ),
          company: Schema.optionalKey(Stripelegal_entity_company),
          controller: Schema.optionalKey(
            Stripeaccount_unification_account_controller,
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description: "The account's country.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          created: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Time at which the account was connected. Measured in seconds since the Unix epoch.",
              format: "unix-time",
            }).check(Schema.isInt()),
          ),
          default_currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Three-letter ISO currency code representing the default currency for the account. This must be a currency that [Stripe supports in the account's country](https://stripe.com/docs/payouts).",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          details_submitted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether account details have been submitted. Accounts with Stripe Dashboard access, which includes Standard accounts, cannot receive payouts before this is true. Accounts where this is false should be directed to [an onboarding flow](/connect/onboarding) to finish submitting account details.",
            }),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An email address associated with the account. It's not used for authentication and Stripe doesn't market to this field without explicit approval from the platform.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          external_accounts: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(
                  Schema.Union([Stripebank_account, Stripecard]).annotate({
                    title: "Polymorphic",
                  }),
                ).annotate({
                  description:
                    "The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.",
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
              title: "ExternalAccountList",
              description:
                "External accounts (bank accounts and debit cards) currently attached to this account. External accounts are only returned for requests where `controller[is_controller]` is true.",
            }),
          ),
          future_requirements: Schema.optionalKey(
            Stripeaccount_future_requirements,
          ),
          groups: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaccount_group_membership]).annotate({
                description: "The groups associated with the account.",
              }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          individual: Schema.optionalKey(Stripeperson),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ).annotate({
              description:
                "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
            }),
          ),
          object: Schema.Literal("account").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          payouts_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the funds in this account can be paid out.",
            }),
          ),
          requirements: Schema.optionalKey(Stripeaccount_requirements),
          settings: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaccount_settings]).annotate({
                description:
                  "Options for customizing how the account functions within Stripe.",
              }),
              Schema.Null,
            ]),
          ),
          tos_acceptance: Schema.optionalKey(Stripeaccount_tos_acceptance),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("custom"),
              Schema.Literal("express"),
              Schema.Literal("none"),
              Schema.Literal("standard"),
            ]).annotate({
              description:
                "The Stripe account type. Can be `standard`, `express`, `custom`, or `none`.",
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
        identifier: "Stripeaccount",
        title: "Account",
        description:
          "For new integrations, we recommend using the [Accounts v2 API](/api/v2/core/accounts), in place of /v1/accounts and /v1/customers to represent a user.\n\nThis is an object representing a Stripe account. You can retrieve it to see\nproperties on the account like whether the account is enabled to make live charges\nor receive payouts. Connect platforms can also retrieve a connected account to see\nits current requirements.\n\nFor accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection)\nis `application`, which includes Custom accounts, the properties below are always\nreturned.\n\nFor accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection)\nis `stripe`, which includes Standard and Express accounts, some properties are only returned\nuntil you create an [Account Link](/api/account_links) or [Account Session](/api/account_sessions)\nto start Connect Onboarding. Learn about the [differences between accounts](/connect/accounts).",
      }),
  );
export type Stripeaccount = {
  readonly business_profile?:
    | Stripeaccount_business_profile
    | typeof Schema.Null.Type;
  readonly business_type?:
    | ("company" | "government_entity" | "individual" | "non_profit")
    | typeof Schema.Null.Type;
  readonly capabilities?: Stripeaccount_capabilities;
  readonly charges_enabled?: typeof Schema.Boolean.Type;
  readonly company?: Stripelegal_entity_company;
  readonly controller?: Stripeaccount_unification_account_controller;
  readonly country?: typeof Schema.String.Type;
  readonly created?: typeof Schema.Number.Type;
  readonly default_currency?: typeof Schema.String.Type;
  readonly details_submitted?: typeof Schema.Boolean.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly external_accounts?: {
    readonly data: ReadonlyArray<Stripebank_account | Stripecard>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly future_requirements?: Stripeaccount_future_requirements;
  readonly groups?: Stripeaccount_group_membership | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly individual?: Stripeperson;
  readonly metadata?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "account";
  readonly payouts_enabled?: typeof Schema.Boolean.Type;
  readonly requirements?: Stripeaccount_requirements;
  readonly settings?: Stripeaccount_settings | typeof Schema.Null.Type;
  readonly tos_acceptance?: Stripeaccount_tos_acceptance;
  readonly type?: "custom" | "express" | "none" | "standard";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
