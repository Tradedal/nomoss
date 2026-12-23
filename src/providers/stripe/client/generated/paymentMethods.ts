// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripepayment_method } from "./models/paymentMethods.js";
import { schemaPattern_26 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetPaymentMethodsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allow_redisplay: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("limited"),
        Schema.Literal("unspecified"),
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
    type: Schema.optionalKey(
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
        Schema.Literal("custom"),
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
    ),
  }),
);
export type GetPaymentMethodsInput = typeof GetPaymentMethodsInput.Type;
export const PostPaymentMethodsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    acss_debit: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          institution_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          transit_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_method_param",
        description:
          "If this is an `acss_debit` PaymentMethod, this hash contains details about the ACSS Debit payment method.",
      }),
    ),
    affirm: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `affirm` PaymentMethod, this hash contains details about the Affirm payment method.",
      }),
    ),
    afterpay_clearpay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `AfterpayClearpay` PaymentMethod, this hash contains details about the AfterpayClearpay payment method.",
      }),
    ),
    alipay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `Alipay` PaymentMethod, this hash contains details about the Alipay payment method.",
      }),
    ),
    allow_redisplay: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("always"),
        Schema.Literal("limited"),
        Schema.Literal("unspecified"),
      ]).annotate({
        description:
          "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.",
      }),
    ),
    alma: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an Alma PaymentMethod, this hash contains details about the Alma payment method.",
      }),
    ),
    amazon_pay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an AmazonPay PaymentMethod, this hash contains details about the AmazonPay payment method.",
      }),
    ),
    au_becs_debit: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "If this is an `au_becs_debit` PaymentMethod, this hash contains details about the bank account.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `bacs_debit` PaymentMethod, this hash contains details about the Bacs Direct Debit bank account.",
      }),
    ),
    bancontact: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `bancontact` PaymentMethod, this hash contains details about the Bancontact payment method.",
      }),
    ),
    billie: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `billie` PaymentMethod, this hash contains details about the Billie payment method.",
      }),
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
      ).annotate({
        title: "billing_details_inner_params",
        description:
          "Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.",
      }),
    ),
    bizum: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `bizum` PaymentMethod, this hash contains details about the Bizum payment method.",
      }),
    ),
    blik: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `boleto` PaymentMethod, this hash contains details about the Boleto payment method.",
      }),
    ),
    card: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            cvc: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            exp_month: Schema.Number.check(Schema.isInt()),
            exp_year: Schema.Number.check(Schema.isInt()),
            networks: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  preferred: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cartes_bancaires"),
                      Schema.Literal("mastercard"),
                      Schema.Literal("visa"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "networks_params" }),
            ),
            number: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "card_details_params" }),
        Schema.StructWithRest(
          Schema.Struct({
            token: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "token_params" }),
      ]).annotate({
        description:
          'If this is a `card` PaymentMethod, this hash contains the user\'s card details. For backwards compatibility, you can alternatively provide a Stripe token (e.g., for Apple Pay, Amex Express Checkout, or legacy Checkout) into the card hash with format `card: {token: "tok_visa"}`. When providing a card number, you must meet the requirements for [PCI compliance](https://stripe.com/docs/security#validating-pci-compliance). We strongly recommend using Stripe.js instead of interacting with this API directly.',
      }),
    ),
    cashapp: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `cashapp` PaymentMethod, this hash contains details about the Cash App Pay payment method.",
      }),
    ),
    crypto: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a Crypto PaymentMethod, this hash contains details about the Crypto payment method.",
      }),
    ),
    custom: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.String.check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "create_param",
        description:
          "If this is a `custom` PaymentMethod, this hash contains details about the Custom payment method.",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The `Customer` to whom the original PaymentMethod is attached.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_balance: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `customer_balance` PaymentMethod, this hash contains details about the CustomerBalance payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is an `eps` PaymentMethod, this hash contains details about the EPS payment method.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is an `fpx` PaymentMethod, this hash contains details about the FPX payment method.",
      }),
    ),
    giropay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `giropay` PaymentMethod, this hash contains details about the Giropay payment method.",
      }),
    ),
    grabpay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `grabpay` PaymentMethod, this hash contains details about the GrabPay payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is an `ideal` PaymentMethod, this hash contains details about the iDEAL payment method.",
      }),
    ),
    interac_present: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `interac_present` PaymentMethod, this hash contains details about the Interac Present payment method.",
      }),
    ),
    kakao_pay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `kakao_pay` PaymentMethod, this hash contains details about the Kakao Pay payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method.",
      }),
    ),
    konbini: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `konbini` PaymentMethod, this hash contains details about the Konbini payment method.",
      }),
    ),
    kr_card: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `kr_card` PaymentMethod, this hash contains details about the Korean Card payment method.",
      }),
    ),
    link: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `Link` PaymentMethod, this hash contains details about the Link payment method (Link is also known as Onelink in the UK).",
      }),
    ),
    mb_way: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a MB WAY PaymentMethod, this hash contains details about the MB WAY payment method.",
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
    mobilepay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `mobilepay` PaymentMethod, this hash contains details about the MobilePay payment method.",
      }),
    ),
    multibanco: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `multibanco` PaymentMethod, this hash contains details about the Multibanco payment method.",
      }),
    ),
    naver_pay: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          funding: Schema.optionalKey(
            Schema.Union([Schema.Literal("card"), Schema.Literal("points")]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "If this is a `naver_pay` PaymentMethod, this hash contains details about the Naver Pay payment method.",
      }),
    ),
    nz_bank_account: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_name: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
      ).annotate({
        title: "param",
        description:
          "If this is an nz_bank_account PaymentMethod, this hash contains details about the nz_bank_account payment method.",
      }),
    ),
    oxxo: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `oxxo` PaymentMethod, this hash contains details about the OXXO payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `p24` PaymentMethod, this hash contains details about the P24 payment method.",
      }),
    ),
    pay_by_bank: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `pay_by_bank` PaymentMethod, this hash contains details about the PayByBank payment method.",
      }),
    ),
    payco: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `payco` PaymentMethod, this hash contains details about the PAYCO payment method.",
      }),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The PaymentMethod to share.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    paynow: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `paynow` PaymentMethod, this hash contains details about the PayNow payment method.",
      }),
    ),
    paypal: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `paypal` PaymentMethod, this hash contains details about the PayPal payment method.",
      }),
    ),
    paypay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `paypay` PaymentMethod, this hash contains details about the PayPay payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `payto` PaymentMethod, this hash contains details about the PayTo payment method.",
      }),
    ),
    pix: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `pix` PaymentMethod, this hash contains details about the Pix payment method.",
      }),
    ),
    promptpay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `promptpay` PaymentMethod, this hash contains details about the PromptPay payment method.",
      }),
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
      ).annotate({
        title: "radar_options_with_hidden_options",
        description:
          "Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.",
      }),
    ),
    revolut_pay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `revolut_pay` PaymentMethod, this hash contains details about the Revolut Pay payment method.",
      }),
    ),
    samsung_pay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `samsung_pay` PaymentMethod, this hash contains details about the SamsungPay payment method.",
      }),
    ),
    satispay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `satispay` PaymentMethod, this hash contains details about the Satispay payment method.",
      }),
    ),
    scalapay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a Scalapay PaymentMethod, this hash contains details about the Scalapay payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `sepa_debit` PaymentMethod, this hash contains details about the SEPA debit bank account.",
      }),
    ),
    sequra: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a SeQura PaymentMethod, this hash contains details about the SeQura payment method.",
      }),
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
      ).annotate({
        title: "param",
        description:
          "If this is a `sofort` PaymentMethod, this hash contains details about the SOFORT payment method.",
      }),
    ),
    sunbit: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `sunbit` PaymentMethod, this hash contains details about the Sunbit payment method.",
      }),
    ),
    swish: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `swish` PaymentMethod, this hash contains details about the Swish payment method.",
      }),
    ),
    twint: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a TWINT PaymentMethod, this hash contains details about the TWINT payment method.",
      }),
    ),
    type: Schema.optionalKey(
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
        Schema.Literal("custom"),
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
      ]).annotate({
        description:
          "The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.",
      }),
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
            ).annotate({ title: "mandate_options" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "param",
        description:
          "If this is a `upi` PaymentMethod, this hash contains details about the UPI payment method.",
      }),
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
      ).annotate({
        title: "payment_method_param",
        description:
          "If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.",
      }),
    ),
    wechat_pay: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is an `wechat_pay` PaymentMethod, this hash contains details about the wechat_pay payment method.",
      }),
    ),
    wero: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a Wero PaymentMethod, this hash contains details about the Wero payment method.",
      }),
    ),
    zip: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        title: "param",
        description:
          "If this is a `zip` PaymentMethod, this hash contains details about the Zip payment method.",
      }),
    ),
  }),
);
export type PostPaymentMethodsInput = typeof PostPaymentMethodsInput.Type;
export const GetPaymentMethodsPaymentMethodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      payment_method: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetPaymentMethodsPaymentMethodInput =
  typeof GetPaymentMethodsPaymentMethodInput.Type;
export const PostPaymentMethodsPaymentMethodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      allow_redisplay: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("limited"),
          Schema.Literal("unspecified"),
        ]).annotate({
          description:
            "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.",
        }),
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
        ).annotate({
          title: "billing_details_inner_params",
          description:
            "Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.",
        }),
      ),
      card: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            exp_month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            exp_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            networks: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  preferred: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("cartes_bancaires"),
                      Schema.Literal("mastercard"),
                      Schema.Literal("visa"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "networks_update_api_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "update_api_param",
          description:
            "If this is a `card` PaymentMethod, this hash contains the user's card details.",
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
      us_bank_account: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_holder_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]),
            ),
            account_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("savings"),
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
          title: "update_param",
          description:
            "If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.",
        }),
      ),
      payment_method: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentMethodsPaymentMethodInput =
  typeof PostPaymentMethodsPaymentMethodInput.Type;
export const PostPaymentMethodsPaymentMethodAttachInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the customer to which to attach the PaymentMethod.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the Account representing the customer to which to attach the PaymentMethod.",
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
      payment_method: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentMethodsPaymentMethodAttachInput =
  typeof PostPaymentMethodsPaymentMethodAttachInput.Type;
export const PostPaymentMethodsPaymentMethodDetachInput =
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
      payment_method: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostPaymentMethodsPaymentMethodDetachInput =
  typeof PostPaymentMethodsPaymentMethodDetachInput.Type;
export const GetPaymentMethodsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetPaymentMethodsError = typeof GetPaymentMethodsError.Type;
export const PostPaymentMethodsError = GetPaymentMethodsError;
export type PostPaymentMethodsError = typeof PostPaymentMethodsError.Type;
export const GetPaymentMethodsPaymentMethodError = GetPaymentMethodsError;
export type GetPaymentMethodsPaymentMethodError =
  typeof GetPaymentMethodsPaymentMethodError.Type;
export const PostPaymentMethodsPaymentMethodError = GetPaymentMethodsError;
export type PostPaymentMethodsPaymentMethodError =
  typeof PostPaymentMethodsPaymentMethodError.Type;
export const PostPaymentMethodsPaymentMethodAttachError =
  GetPaymentMethodsError;
export type PostPaymentMethodsPaymentMethodAttachError =
  typeof PostPaymentMethodsPaymentMethodAttachError.Type;
export const PostPaymentMethodsPaymentMethodDetachError =
  GetPaymentMethodsError;
export type PostPaymentMethodsPaymentMethodDetachError =
  typeof PostPaymentMethodsPaymentMethodDetachError.Type;
export const GetPaymentMethodsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripepayment_method),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_26),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PaymentFlowsPaymentMethodList", description: "" }),
);
export type GetPaymentMethodsOutput = typeof GetPaymentMethodsOutput.Type;
export const PostPaymentMethodsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripepayment_method,
);
export type PostPaymentMethodsOutput = typeof PostPaymentMethodsOutput.Type;
export const GetPaymentMethodsPaymentMethodOutput = PostPaymentMethodsOutput;
export type GetPaymentMethodsPaymentMethodOutput =
  typeof GetPaymentMethodsPaymentMethodOutput.Type;
export const PostPaymentMethodsPaymentMethodOutput = PostPaymentMethodsOutput;
export type PostPaymentMethodsPaymentMethodOutput =
  typeof PostPaymentMethodsPaymentMethodOutput.Type;
export const PostPaymentMethodsPaymentMethodAttachOutput =
  PostPaymentMethodsOutput;
export type PostPaymentMethodsPaymentMethodAttachOutput =
  typeof PostPaymentMethodsPaymentMethodAttachOutput.Type;
export const PostPaymentMethodsPaymentMethodDetachOutput =
  PostPaymentMethodsOutput;
export type PostPaymentMethodsPaymentMethodDetachOutput =
  typeof PostPaymentMethodsPaymentMethodDetachOutput.Type;

/**
 * The GetPaymentMethodsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentMethodsOperation: StripeOperation & {
  readonly input: typeof GetPaymentMethodsInput;
  readonly output: typeof GetPaymentMethodsOutput;
  readonly error: typeof GetPaymentMethodsError;
} = {
  name: "GetPaymentMethods",
  method: "GET",
  path: "/v1/payment_methods",
  pathParameters: [],
  queryParameters: [
    "allow_redisplay",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "type",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentMethodsInput,
  output: GetPaymentMethodsOutput,
  error: GetPaymentMethodsError,
};
/**
 * The PostPaymentMethodsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentMethodsOperation: StripeOperation & {
  readonly input: typeof PostPaymentMethodsInput;
  readonly output: typeof PostPaymentMethodsOutput;
  readonly error: typeof PostPaymentMethodsError;
} = {
  name: "PostPaymentMethods",
  method: "POST",
  path: "/v1/payment_methods",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentMethodsInput,
  output: PostPaymentMethodsOutput,
  error: PostPaymentMethodsError,
};
/**
 * The GetPaymentMethodsPaymentMethodOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetPaymentMethodsPaymentMethodOperation: StripeOperation & {
  readonly input: typeof GetPaymentMethodsPaymentMethodInput;
  readonly output: typeof GetPaymentMethodsPaymentMethodOutput;
  readonly error: typeof GetPaymentMethodsPaymentMethodError;
} = {
  name: "GetPaymentMethodsPaymentMethod",
  method: "GET",
  path: "/v1/payment_methods/{payment_method}",
  pathParameters: ["payment_method"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetPaymentMethodsPaymentMethodInput,
  output: GetPaymentMethodsPaymentMethodOutput,
  error: GetPaymentMethodsPaymentMethodError,
};
/**
 * The PostPaymentMethodsPaymentMethodOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentMethodsPaymentMethodOperation: StripeOperation & {
  readonly input: typeof PostPaymentMethodsPaymentMethodInput;
  readonly output: typeof PostPaymentMethodsPaymentMethodOutput;
  readonly error: typeof PostPaymentMethodsPaymentMethodError;
} = {
  name: "PostPaymentMethodsPaymentMethod",
  method: "POST",
  path: "/v1/payment_methods/{payment_method}",
  pathParameters: ["payment_method"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentMethodsPaymentMethodInput,
  output: PostPaymentMethodsPaymentMethodOutput,
  error: PostPaymentMethodsPaymentMethodError,
};
/**
 * The PostPaymentMethodsPaymentMethodAttachOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentMethodsPaymentMethodAttachOperation: StripeOperation & {
  readonly input: typeof PostPaymentMethodsPaymentMethodAttachInput;
  readonly output: typeof PostPaymentMethodsPaymentMethodAttachOutput;
  readonly error: typeof PostPaymentMethodsPaymentMethodAttachError;
} = {
  name: "PostPaymentMethodsPaymentMethodAttach",
  method: "POST",
  path: "/v1/payment_methods/{payment_method}/attach",
  pathParameters: ["payment_method"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentMethodsPaymentMethodAttachInput,
  output: PostPaymentMethodsPaymentMethodAttachOutput,
  error: PostPaymentMethodsPaymentMethodAttachError,
};
/**
 * The PostPaymentMethodsPaymentMethodDetachOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostPaymentMethodsPaymentMethodDetachOperation: StripeOperation & {
  readonly input: typeof PostPaymentMethodsPaymentMethodDetachInput;
  readonly output: typeof PostPaymentMethodsPaymentMethodDetachOutput;
  readonly error: typeof PostPaymentMethodsPaymentMethodDetachError;
} = {
  name: "PostPaymentMethodsPaymentMethodDetach",
  method: "POST",
  path: "/v1/payment_methods/{payment_method}/detach",
  pathParameters: ["payment_method"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostPaymentMethodsPaymentMethodDetachInput,
  output: PostPaymentMethodsPaymentMethodDetachOutput,
  error: PostPaymentMethodsPaymentMethodDetachError,
};
/**
 * The makePaymentMethodsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makePaymentMethodsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetPaymentMethods function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentMethods = Effect.fn("paymentMethods.GetPaymentMethods")(
      function* (input: GetPaymentMethodsInput) {
        const response: GetPaymentMethodsOutput = yield* client.invoke(
          GetPaymentMethodsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostPaymentMethods function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentMethods = Effect.fn("paymentMethods.PostPaymentMethods")(
      function* (input: PostPaymentMethodsInput) {
        const response: PostPaymentMethodsOutput = yield* client.invoke(
          PostPaymentMethodsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The GetPaymentMethodsPaymentMethod function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetPaymentMethodsPaymentMethod = Effect.fn(
      "paymentMethods.GetPaymentMethodsPaymentMethod",
    )(function* (input: GetPaymentMethodsPaymentMethodInput) {
      const response: GetPaymentMethodsPaymentMethodOutput =
        yield* client.invoke(GetPaymentMethodsPaymentMethodOperation, input);
      return response;
    });
    /**
     * The PostPaymentMethodsPaymentMethod function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentMethodsPaymentMethod = Effect.fn(
      "paymentMethods.PostPaymentMethodsPaymentMethod",
    )(function* (input: PostPaymentMethodsPaymentMethodInput) {
      const response: PostPaymentMethodsPaymentMethodOutput =
        yield* client.invoke(PostPaymentMethodsPaymentMethodOperation, input);
      return response;
    });
    /**
     * The PostPaymentMethodsPaymentMethodAttach function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentMethodsPaymentMethodAttach = Effect.fn(
      "paymentMethods.PostPaymentMethodsPaymentMethodAttach",
    )(function* (input: PostPaymentMethodsPaymentMethodAttachInput) {
      const response: PostPaymentMethodsPaymentMethodAttachOutput =
        yield* client.invoke(
          PostPaymentMethodsPaymentMethodAttachOperation,
          input,
        );
      return response;
    });
    /**
     * The PostPaymentMethodsPaymentMethodDetach function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostPaymentMethodsPaymentMethodDetach = Effect.fn(
      "paymentMethods.PostPaymentMethodsPaymentMethodDetach",
    )(function* (input: PostPaymentMethodsPaymentMethodDetachInput) {
      const response: PostPaymentMethodsPaymentMethodDetachOutput =
        yield* client.invoke(
          PostPaymentMethodsPaymentMethodDetachOperation,
          input,
        );
      return response;
    });
    return {
      GetPaymentMethods,
      PostPaymentMethods,
      GetPaymentMethodsPaymentMethod,
      PostPaymentMethodsPaymentMethod,
      PostPaymentMethodsPaymentMethodAttach,
      PostPaymentMethodsPaymentMethodDetach,
    };
  },
);
