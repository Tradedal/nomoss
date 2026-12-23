// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripebilling_details } from "./billing.js";
import {
  Stripeaddress,
  Stripecustom_logo,
  Stripenetworks,
  Striperadar_radar_options,
  Stripesepa_debit_generated_from,
  Stripethree_d_secure_usage,
  Stripeus_bank_account_networks,
} from "./common.js";
import { Stripecustomer } from "./customers.js";
import { Stripepayment_method_details_card_present_offline } from "./paymentMethodDetails.js";
import { Stripecard_generated_from_payment_method_details } from "./paymentSources.js";
import {
  Stripepayment_flows_private_payment_methods_alipay,
  Stripepayment_flows_private_payment_methods_card_present_common_wallet,
  Stripepayment_flows_private_payment_methods_klarna_dob,
} from "./payments.js";
import { Stripesetup_attempt } from "./setupIntents.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripepayment_method_config_biz_payment_method_configuration_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: "ID of the payment method configuration used.",
        }).check(Schema.isMaxCodePoints(5000)),
        parent: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "ID of the parent payment method configuration used.",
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
        "Stripepayment_method_config_biz_payment_method_configuration_details",
      title: "PaymentMethodConfigBizPaymentMethodConfigurationDetails",
      description: "",
    }),
  );
export type Stripepayment_method_config_biz_payment_method_configuration_details =
  typeof Stripepayment_method_config_biz_payment_method_configuration_details.Type;
export const Stripepayment_method_acss_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Name of the bank associated with the bank account.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        institution_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Institution number of the bank account.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Last four digits of the bank account number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transit_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Transit number of the bank account.",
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
      identifier: "Stripepayment_method_acss_debit",
      title: "payment_method_acss_debit",
      description: "",
    }),
);
export type Stripepayment_method_acss_debit =
  typeof Stripepayment_method_acss_debit.Type;
export const Stripepayment_method_affirm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_affirm",
      title: "payment_method_affirm",
      description: "",
    }),
);
export type Stripepayment_method_affirm =
  typeof Stripepayment_method_affirm.Type;
export const Stripepayment_method_afterpay_clearpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_afterpay_clearpay",
      title: "payment_method_afterpay_clearpay",
      description: "",
    }),
  );
export type Stripepayment_method_afterpay_clearpay =
  typeof Stripepayment_method_afterpay_clearpay.Type;
export const Stripepayment_method_alma = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_alma",
    title: "payment_method_alma",
    description: "",
  }),
);
export type Stripepayment_method_alma = typeof Stripepayment_method_alma.Type;
export const Stripepayment_method_amazon_pay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_amazon_pay",
      title: "payment_method_amazon_pay",
      description: "",
    }),
);
export type Stripepayment_method_amazon_pay =
  typeof Stripepayment_method_amazon_pay.Type;
export const Stripepayment_method_au_becs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        bsb_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Six-digit number identifying bank and branch associated with this bank account.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Last four digits of the bank account number.",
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
      identifier: "Stripepayment_method_au_becs_debit",
      title: "payment_method_au_becs_debit",
      description: "",
    }),
  );
export type Stripepayment_method_au_becs_debit =
  typeof Stripepayment_method_au_becs_debit.Type;
export const Stripepayment_method_bacs_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Last four digits of the bank account number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sort_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Sort code of the bank account. (e.g., `10-20-30`)",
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
      identifier: "Stripepayment_method_bacs_debit",
      title: "payment_method_bacs_debit",
      description: "",
    }),
);
export type Stripepayment_method_bacs_debit =
  typeof Stripepayment_method_bacs_debit.Type;
export const Stripepayment_method_bancontact = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_bancontact",
      title: "payment_method_bancontact",
      description: "",
    }),
);
export type Stripepayment_method_bancontact =
  typeof Stripepayment_method_bancontact.Type;
export const Stripepayment_method_billie = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_billie",
      title: "payment_method_billie",
      description: "",
    }),
);
export type Stripepayment_method_billie =
  typeof Stripepayment_method_billie.Type;
export const Stripepayment_method_bizum = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      buyer_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "A unique identifier for the buyer as determined by the local payment processor.",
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
    identifier: "Stripepayment_method_bizum",
    title: "payment_method_bizum",
    description: "",
  }),
);
export type Stripepayment_method_bizum = typeof Stripepayment_method_bizum.Type;
export const Stripepayment_method_blik = /* @__PURE__ */ initializeSchema(() =>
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
    identifier: "Stripepayment_method_blik",
    title: "payment_method_blik",
    description: "",
  }),
);
export type Stripepayment_method_blik = typeof Stripepayment_method_blik.Type;
export const Stripepayment_method_boleto = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        tax_id: Schema.String.annotate({
          description: "Uniquely identifies the customer tax id (CNPJ or CPF)",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_method_boleto",
      title: "payment_method_boleto",
      description: "",
    }),
);
export type Stripepayment_method_boleto =
  typeof Stripepayment_method_boleto.Type;
export const Stripepayment_method_cashapp = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A unique and immutable identifier assigned by Cash App to every buyer.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        cashtag: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "A public identifier for buyers using Cash App.",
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
      identifier: "Stripepayment_method_cashapp",
      title: "payment_method_cashapp",
      description: "",
    }),
);
export type Stripepayment_method_cashapp =
  typeof Stripepayment_method_cashapp.Type;
export const Stripepayment_method_crypto = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_crypto",
      title: "payment_method_crypto",
      description: "",
    }),
);
export type Stripepayment_method_crypto =
  typeof Stripepayment_method_crypto.Type;
export const Stripepayment_method_customer_balance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_customer_balance",
      title: "payment_method_customer_balance",
      description: "",
    }),
  );
export type Stripepayment_method_customer_balance =
  typeof Stripepayment_method_customer_balance.Type;
export const Stripepayment_method_eps = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(
        Schema.Union([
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
          ]).annotate({
            description:
              "The customer's bank. Should be one of `arzte_und_apotheker_bank`, `austrian_anadi_bank_ag`, `bank_austria`, `bankhaus_carl_spangler`, `bankhaus_schelhammer_und_schattera_ag`, `bawag_psk_ag`, `bks_bank_ag`, `brull_kallmus_bank_ag`, `btv_vier_lander_bank`, `capital_bank_grawe_gruppe_ag`, `deutsche_bank_ag`, `dolomitenbank`, `easybank_ag`, `erste_bank_und_sparkassen`, `hypo_alpeadriabank_international_ag`, `hypo_noe_lb_fur_niederosterreich_u_wien`, `hypo_oberosterreich_salzburg_steiermark`, `hypo_tirol_bank_ag`, `hypo_vorarlberg_bank_ag`, `hypo_bank_burgenland_aktiengesellschaft`, `marchfelder_bank`, `oberbank_ag`, `raiffeisen_bankengruppe_osterreich`, `schoellerbank_ag`, `sparda_bank_wien`, `volksbank_gruppe`, `volkskreditbank_ag`, or `vr_bank_braunau`.",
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
    identifier: "Stripepayment_method_eps",
    title: "payment_method_eps",
    description: "",
  }),
);
export type Stripepayment_method_eps = typeof Stripepayment_method_eps.Type;
export const Stripepayment_method_fpx = /* @__PURE__ */ initializeSchema(() =>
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
      ]).annotate({
        description:
          "The customer's bank, if provided. Can be one of `affin_bank`, `agrobank`, `alliance_bank`, `ambank`, `bank_islam`, `bank_muamalat`, `bnp_paribas`, `bank_rakyat`, `bsn`, `cimb`, `citibank`, `hong_leong_bank`, `hsbc`, `kfh`, `maybank2u`, `ocbc`, `public_bank`, `rhb`, `standard_chartered`, `uob`, `deutsche_bank`, `maybank2e`, `mbsb_bank`, `pb_enterprise`, or `bank_of_china`.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripepayment_method_fpx",
    title: "payment_method_fpx",
    description: "",
  }),
);
export type Stripepayment_method_fpx = typeof Stripepayment_method_fpx.Type;
export const Stripepayment_method_giropay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_giropay",
      title: "payment_method_giropay",
      description: "",
    }),
);
export type Stripepayment_method_giropay =
  typeof Stripepayment_method_giropay.Type;
export const Stripepayment_method_grabpay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_grabpay",
      title: "payment_method_grabpay",
      description: "",
    }),
);
export type Stripepayment_method_grabpay =
  typeof Stripepayment_method_grabpay.Type;
export const Stripepayment_method_ideal = /* @__PURE__ */ initializeSchema(() =>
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
              "The customer's bank, if provided. Can be one of `abn_amro`, `adyen`, `asn_bank`, `bunq`, `buut`, `finom`, `handelsbanken`, `ing`, `knab`, `mollie`, `moneyou`, `n26`, `nn`, `rabobank`, `regiobank`, `revolut`, `sns_bank`, `triodos_bank`, `van_lanschot`, or `yoursafe`.",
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
            description:
              "The Bank Identifier Code of the customer's bank, if the bank was provided.",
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
    identifier: "Stripepayment_method_ideal",
    title: "payment_method_ideal",
    description: "",
  }),
);
export type Stripepayment_method_ideal = typeof Stripepayment_method_ideal.Type;
export const Stripepayment_method_kakao_pay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_kakao_pay",
      title: "payment_method_kakao_pay",
      description: "",
    }),
);
export type Stripepayment_method_kakao_pay =
  typeof Stripepayment_method_kakao_pay.Type;
export const Stripepayment_method_konbini = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_konbini",
      title: "payment_method_konbini",
      description: "",
    }),
);
export type Stripepayment_method_konbini =
  typeof Stripepayment_method_konbini.Type;
export const Stripepayment_method_kr_card = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        brand: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("bc"),
              Schema.Literal("citi"),
              Schema.Literal("hana"),
              Schema.Literal("hyundai"),
              Schema.Literal("jeju"),
              Schema.Literal("jeonbuk"),
              Schema.Literal("kakaobank"),
              Schema.Literal("kbank"),
              Schema.Literal("kdbbank"),
              Schema.Literal("kookmin"),
              Schema.Literal("kwangju"),
              Schema.Literal("lotte"),
              Schema.Literal("mg"),
              Schema.Literal("nh"),
              Schema.Literal("post"),
              Schema.Literal("samsung"),
              Schema.Literal("savingsbank"),
              Schema.Literal("shinhan"),
              Schema.Literal("shinhyup"),
              Schema.Literal("suhyup"),
              Schema.Literal("tossbank"),
              Schema.Literal("woori"),
            ]).annotate({
              description: "The local credit or debit card brand.",
            }),
            Schema.Null,
          ]),
        ),
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The last four digits of the card. This may not be present for American Express cards.",
            }).check(Schema.isMaxCodePoints(4)),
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
      identifier: "Stripepayment_method_kr_card",
      title: "payment_method_kr_card",
      description: "",
    }),
);
export type Stripepayment_method_kr_card =
  typeof Stripepayment_method_kr_card.Type;
export const Stripepayment_method_link = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Account owner's email address.",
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
    identifier: "Stripepayment_method_link",
    title: "payment_method_link",
    description: "",
  }),
);
export type Stripepayment_method_link = typeof Stripepayment_method_link.Type;
export const Stripepayment_method_mb_way = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_mb_way",
      title: "payment_method_mb_way",
      description: "",
    }),
);
export type Stripepayment_method_mb_way =
  typeof Stripepayment_method_mb_way.Type;
export const Stripepayment_method_mobilepay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_mobilepay",
      title: "payment_method_mobilepay",
      description: "",
    }),
);
export type Stripepayment_method_mobilepay =
  typeof Stripepayment_method_mobilepay.Type;
export const Stripepayment_method_multibanco = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_multibanco",
      title: "payment_method_multibanco",
      description: "",
    }),
);
export type Stripepayment_method_multibanco =
  typeof Stripepayment_method_multibanco.Type;
export const Stripepayment_method_naver_pay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular Naver Pay account. You can use this attribute to check whether two Naver Pay accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        funding: Schema.Union([
          Schema.Literal("card"),
          Schema.Literal("points"),
        ]).annotate({
          description:
            "Whether to fund this transaction with Naver Pay points or a card.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_method_naver_pay",
      title: "payment_method_naver_pay",
      description: "",
    }),
);
export type Stripepayment_method_naver_pay =
  typeof Stripepayment_method_naver_pay.Type;
export const Stripepayment_method_nz_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The name on the bank account. Only present if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod\u2019s billing details.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        bank_code: Schema.String.annotate({
          description: "The numeric code for the bank account's bank.",
        }).check(Schema.isMaxCodePoints(5000)),
        bank_name: Schema.String.annotate({
          description: "The name of the bank.",
        }).check(Schema.isMaxCodePoints(5000)),
        branch_code: Schema.String.annotate({
          description: "The numeric code for the bank account's bank branch.",
        }).check(Schema.isMaxCodePoints(5000)),
        last4: Schema.String.annotate({
          description: "Last four digits of the bank account number.",
        }).check(Schema.isMaxCodePoints(5000)),
        suffix: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The suffix of the bank account number.",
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
      identifier: "Stripepayment_method_nz_bank_account",
      title: "payment_method_nz_bank_account",
      description: "",
    }),
  );
export type Stripepayment_method_nz_bank_account =
  typeof Stripepayment_method_nz_bank_account.Type;
export const Stripepayment_method_oxxo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_oxxo",
    title: "payment_method_oxxo",
    description: "",
  }),
);
export type Stripepayment_method_oxxo = typeof Stripepayment_method_oxxo.Type;
export const Stripepayment_method_p24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(
        Schema.Union([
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
          ]).annotate({ description: "The customer's bank, if provided." }),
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
    identifier: "Stripepayment_method_p24",
    title: "payment_method_p24",
    description: "",
  }),
);
export type Stripepayment_method_p24 = typeof Stripepayment_method_p24.Type;
export const Stripepayment_method_pay_by_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_pay_by_bank",
      title: "payment_method_pay_by_bank",
      description: "",
    }),
  );
export type Stripepayment_method_pay_by_bank =
  typeof Stripepayment_method_pay_by_bank.Type;
export const Stripepayment_method_payco = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_payco",
    title: "payment_method_payco",
    description: "",
  }),
);
export type Stripepayment_method_payco = typeof Stripepayment_method_payco.Type;
export const Stripepayment_method_paynow = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_paynow",
      title: "payment_method_paynow",
      description: "",
    }),
);
export type Stripepayment_method_paynow =
  typeof Stripepayment_method_paynow.Type;
export const Stripepayment_method_paypal = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the buyer's country. Values are provided by PayPal directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payer_email: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's email. Values are provided by PayPal directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payer_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "PayPal account PayerID. This identifier uniquely identifies the PayPal customer.",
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
      identifier: "Stripepayment_method_paypal",
      title: "payment_method_paypal",
      description: "",
    }),
);
export type Stripepayment_method_paypal =
  typeof Stripepayment_method_paypal.Type;
export const Stripepayment_method_paypay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_paypay",
      title: "payment_method_paypay",
      description: "",
    }),
);
export type Stripepayment_method_paypay =
  typeof Stripepayment_method_paypay.Type;
export const Stripepayment_method_payto = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bsb_number: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Bank-State-Branch number of the bank account.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      last4: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Last four digits of the bank account number.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      pay_id: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "The PayID alias for the bank account.",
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
    identifier: "Stripepayment_method_payto",
    title: "payment_method_payto",
    description: "",
  }),
);
export type Stripepayment_method_payto = typeof Stripepayment_method_payto.Type;
export const Stripepayment_method_pix = /* @__PURE__ */ initializeSchema(() =>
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
    identifier: "Stripepayment_method_pix",
    title: "payment_method_pix",
    description: "",
  }),
);
export type Stripepayment_method_pix = typeof Stripepayment_method_pix.Type;
export const Stripepayment_method_promptpay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_promptpay",
      title: "payment_method_promptpay",
      description: "",
    }),
);
export type Stripepayment_method_promptpay =
  typeof Stripepayment_method_promptpay.Type;
export const Stripepayment_method_revolut_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_revolut_pay",
      title: "payment_method_revolut_pay",
      description: "",
    }),
  );
export type Stripepayment_method_revolut_pay =
  typeof Stripepayment_method_revolut_pay.Type;
export const Stripepayment_method_samsung_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_samsung_pay",
      title: "payment_method_samsung_pay",
      description: "",
    }),
  );
export type Stripepayment_method_samsung_pay =
  typeof Stripepayment_method_samsung_pay.Type;
export const Stripepayment_method_satispay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_satispay",
      title: "payment_method_satispay",
      description: "",
    }),
);
export type Stripepayment_method_satispay =
  typeof Stripepayment_method_satispay.Type;
export const Stripepayment_method_scalapay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_scalapay",
      title: "payment_method_scalapay",
      description: "",
    }),
);
export type Stripepayment_method_scalapay =
  typeof Stripepayment_method_scalapay.Type;
export const Stripepayment_method_sequra = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_sequra",
      title: "payment_method_sequra",
      description: "",
    }),
);
export type Stripepayment_method_sequra =
  typeof Stripepayment_method_sequra.Type;
export const Stripepayment_method_sofort = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Two-letter ISO code representing the country the bank account is located in.",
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
      identifier: "Stripepayment_method_sofort",
      title: "payment_method_sofort",
      description: "",
    }),
);
export type Stripepayment_method_sofort =
  typeof Stripepayment_method_sofort.Type;
export const Stripepayment_method_sunbit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_sunbit",
      title: "payment_method_sunbit",
      description: "",
    }),
);
export type Stripepayment_method_sunbit =
  typeof Stripepayment_method_sunbit.Type;
export const Stripepayment_method_swish = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_swish",
    title: "payment_method_swish",
    description: "",
  }),
);
export type Stripepayment_method_swish = typeof Stripepayment_method_swish.Type;
export const Stripepayment_method_twint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_twint",
    title: "payment_method_twint",
    description: "",
  }),
);
export type Stripepayment_method_twint = typeof Stripepayment_method_twint.Type;
export const Stripepayment_method_upi = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      vpa: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Customer's unique Virtual Payment Address",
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
    identifier: "Stripepayment_method_upi",
    title: "payment_method_upi",
    description: "",
  }),
);
export type Stripepayment_method_upi = typeof Stripepayment_method_upi.Type;
export const Stripepayment_method_wechat_pay = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_wechat_pay",
      title: "payment_method_wechat_pay",
      description: "",
    }),
);
export type Stripepayment_method_wechat_pay =
  typeof Stripepayment_method_wechat_pay.Type;
export const Stripepayment_method_wero = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_wero",
    title: "payment_method_wero",
    description: "",
  }),
);
export type Stripepayment_method_wero = typeof Stripepayment_method_wero.Type;
export const Stripepayment_method_zip = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    identifier: "Stripepayment_method_zip",
    title: "payment_method_zip",
    description: "",
  }),
);
export type Stripepayment_method_zip = typeof Stripepayment_method_zip.Type;
export const Stripepayment_method_card_checks =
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
      identifier: "Stripepayment_method_card_checks",
      title: "payment_method_card_checks",
      description: "",
    }),
  );
export type Stripepayment_method_card_checks =
  typeof Stripepayment_method_card_checks.Type;
export const Stripepayment_method_card_present_networks =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        available: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "All networks available for selection via [payment_method_options.card.network](/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).",
        }),
        preferred: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The preferred network for the card.",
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
      identifier: "Stripepayment_method_card_present_networks",
      title: "payment_method_card_present_networks",
      description: "",
    }),
  );
export type Stripepayment_method_card_present_networks =
  typeof Stripepayment_method_card_present_networks.Type;
export const Stripepayment_method_config_resource_display_preference =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        overridable: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description:
                "For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.",
            }),
            Schema.Null,
          ]),
        ),
        preference: Schema.Union([
          Schema.Literal("none"),
          Schema.Literal("off"),
          Schema.Literal("on"),
        ]).annotate({ description: "The account's display preference." }),
        value: Schema.Union([
          Schema.Literal("off"),
          Schema.Literal("on"),
        ]).annotate({ description: "The effective display preference value." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_method_config_resource_display_preference",
      title: "PaymentMethodConfigResourceDisplayPreference",
      description: "",
    }),
  );
export type Stripepayment_method_config_resource_display_preference =
  typeof Stripepayment_method_config_resource_display_preference.Type;
export const Stripepayment_method_domain_resource_payment_method_status_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        error_message: Schema.String.annotate({
          description:
            "The error message associated with the status of the payment method on the domain.",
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
        "Stripepayment_method_domain_resource_payment_method_status_details",
      title: "PaymentMethodStatusDetail",
      description:
        "Contains additional details about the status of a payment method for a specific payment method domain.",
    }),
  );
export type Stripepayment_method_domain_resource_payment_method_status_details =
  typeof Stripepayment_method_domain_resource_payment_method_status_details.Type;
export const Stripepayment_method_card_wallet_amex_express_checkout =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_card_wallet_amex_express_checkout",
      title: "payment_method_card_wallet_amex_express_checkout",
      description: "",
    }),
  );
export type Stripepayment_method_card_wallet_amex_express_checkout =
  typeof Stripepayment_method_card_wallet_amex_express_checkout.Type;
export const Stripepayment_method_card_wallet_apple_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_card_wallet_apple_pay",
      title: "payment_method_card_wallet_apple_pay",
      description: "",
    }),
  );
export type Stripepayment_method_card_wallet_apple_pay =
  typeof Stripepayment_method_card_wallet_apple_pay.Type;
export const Stripepayment_method_card_wallet_google_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_card_wallet_google_pay",
      title: "payment_method_card_wallet_google_pay",
      description: "",
    }),
  );
export type Stripepayment_method_card_wallet_google_pay =
  typeof Stripepayment_method_card_wallet_google_pay.Type;
export const Stripepayment_method_card_wallet_link =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_card_wallet_link",
      title: "payment_method_card_wallet_link",
      description: "",
    }),
  );
export type Stripepayment_method_card_wallet_link =
  typeof Stripepayment_method_card_wallet_link.Type;
export const Stripepayment_method_card_wallet_samsung_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_card_wallet_samsung_pay",
      title: "payment_method_card_wallet_samsung_pay",
      description: "",
    }),
  );
export type Stripepayment_method_card_wallet_samsung_pay =
  typeof Stripepayment_method_card_wallet_samsung_pay.Type;
export const Stripepayment_method_us_bank_account_blocked =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        network_code: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("R02"),
              Schema.Literal("R03"),
              Schema.Literal("R04"),
              Schema.Literal("R05"),
              Schema.Literal("R07"),
              Schema.Literal("R08"),
              Schema.Literal("R10"),
              Schema.Literal("R11"),
              Schema.Literal("R16"),
              Schema.Literal("R20"),
              Schema.Literal("R29"),
              Schema.Literal("R31"),
            ]).annotate({
              description: "The ACH network code that resulted in this block.",
            }),
            Schema.Null,
          ]),
        ),
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("bank_account_closed"),
              Schema.Literal("bank_account_frozen"),
              Schema.Literal("bank_account_invalid_details"),
              Schema.Literal("bank_account_restricted"),
              Schema.Literal("bank_account_unusable"),
              Schema.Literal("debit_not_authorized"),
              Schema.Literal("tokenized_account_number_deactivated"),
            ]).annotate({
              description:
                "The reason why this PaymentMethod's fingerprint has been blocked",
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
      identifier: "Stripepayment_method_us_bank_account_blocked",
      title: "payment_method_us_bank_account_blocked",
      description: "",
    }),
  );
export type Stripepayment_method_us_bank_account_blocked =
  typeof Stripepayment_method_us_bank_account_blocked.Type;
export const Stripepayment_method_card_wallet_masterpass: Schema.Codec<Stripepayment_method_card_wallet_masterpass> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card_wallet_masterpass> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          shipping_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_card_wallet_masterpass",
        title: "payment_method_card_wallet_masterpass",
        description: "",
      }),
  );
export type Stripepayment_method_card_wallet_masterpass = {
  readonly billing_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly shipping_address?: Stripeaddress | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_card_wallet_visa_checkout: Schema.Codec<Stripepayment_method_card_wallet_visa_checkout> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card_wallet_visa_checkout> =>
      Schema.StructWithRest(
        Schema.Struct({
          billing_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          shipping_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_card_wallet_visa_checkout",
        title: "payment_method_card_wallet_visa_checkout",
        description: "",
      }),
  );
export type Stripepayment_method_card_wallet_visa_checkout = {
  readonly billing_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly shipping_address?: Stripeaddress | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_interac_present: Schema.Codec<Stripepayment_method_interac_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_interac_present> =>
      Schema.StructWithRest(
        Schema.Struct({
          brand: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Card brand. Can be `interac`, `mastercard` or `visa`.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          cardholder_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.",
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
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A high-level description of the type of cards issued in this range.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exp_month: Schema.Number.annotate({
            description:
              "Two-digit number representing the card's expiration month.",
          }).check(Schema.isInt()),
          exp_year: Schema.Number.annotate({
            description:
              "Four-digit number representing the card's expiration year.",
          }).check(Schema.isInt()),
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
          issuer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The name of the card's issuing bank.",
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
          networks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_card_present_networks,
              ]).annotate({
                description:
                  "Contains information about card networks that can be used to process the payment.",
              }),
              Schema.Null,
            ]),
          ),
          preferred_locales: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.",
              }),
              Schema.Null,
            ]),
          ),
          read_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("contact_emv"),
                Schema.Literal("contactless_emv"),
                Schema.Literal("contactless_magstripe_mode"),
                Schema.Literal("magnetic_stripe_fallback"),
                Schema.Literal("magnetic_stripe_track2"),
              ]).annotate({
                description: "How card details were read in this transaction.",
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
        identifier: "Stripepayment_method_interac_present",
        title: "payment_method_interac_present",
        description: "",
      }),
  );
export type Stripepayment_method_interac_present = {
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly cardholder_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly networks?:
    | Stripepayment_method_card_present_networks
    | typeof Schema.Null.Type;
  readonly preferred_locales?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly read_method?:
    | (
        | "contact_emv"
        | "contactless_emv"
        | "contactless_magstripe_mode"
        | "magnetic_stripe_fallback"
        | "magnetic_stripe_track2"
      )
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_card_present: Schema.Codec<Stripepayment_method_card_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card_present> =>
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
          brand_product: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          cardholder_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.",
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
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A high-level description of the type of cards issued in this range.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exp_month: Schema.Number.annotate({
            description:
              "Two-digit number representing the card's expiration month.",
          }).check(Schema.isInt()),
          exp_year: Schema.Number.annotate({
            description:
              "Four-digit number representing the card's expiration year.",
          }).check(Schema.isInt()),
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
          issuer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The name of the card's issuing bank.",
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
          networks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_card_present_networks,
              ]).annotate({
                description:
                  "Contains information about card networks that can be used to process the payment.",
              }),
              Schema.Null,
            ]),
          ),
          offline: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_present_offline,
              ]).annotate({
                description: "Details about payment methods collected offline.",
              }),
              Schema.Null,
            ]),
          ),
          preferred_locales: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.",
              }),
              Schema.Null,
            ]),
          ),
          read_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("contact_emv"),
                Schema.Literal("contactless_emv"),
                Schema.Literal("contactless_magstripe_mode"),
                Schema.Literal("magnetic_stripe_fallback"),
                Schema.Literal("magnetic_stripe_track2"),
              ]).annotate({
                description: "How card details were read in this transaction.",
              }),
              Schema.Null,
            ]),
          ),
          wallet: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_present_common_wallet,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_card_present",
        title: "payment_method_card_present",
        description: "",
      }),
  );
export type Stripepayment_method_card_present = {
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly brand_product?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly cardholder_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly networks?:
    | Stripepayment_method_card_present_networks
    | typeof Schema.Null.Type;
  readonly offline?:
    | Stripepayment_method_details_card_present_offline
    | typeof Schema.Null.Type;
  readonly preferred_locales?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly read_method?:
    | (
        | "contact_emv"
        | "contactless_emv"
        | "contactless_magstripe_mode"
        | "magnetic_stripe_fallback"
        | "magnetic_stripe_track2"
      )
    | typeof Schema.Null.Type;
  readonly wallet?: Stripepayment_flows_private_payment_methods_card_present_common_wallet;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_custom: Schema.Codec<Stripepayment_method_custom> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_custom> =>
      Schema.StructWithRest(
        Schema.Struct({
          display_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Display name of the Dashboard-only CustomPaymentMethodType.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          logo: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecustom_logo]).annotate({
                description:
                  "Contains information about the Dashboard-only CustomPaymentMethodType logo.",
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.String.annotate({
            description:
              "ID of the Dashboard-only CustomPaymentMethodType. Not expandable.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_custom",
        title: "payment_method_custom",
        description: "",
      }),
  );
export type Stripepayment_method_custom = {
  readonly display_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly logo?: Stripecustom_logo | typeof Schema.Null.Type;
  readonly type: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_klarna: Schema.Codec<Stripepayment_method_klarna> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_klarna> =>
      Schema.StructWithRest(
        Schema.Struct({
          dob: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_flows_private_payment_methods_klarna_dob,
              ]).annotate({
                description: "The customer's date of birth, if provided.",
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
        identifier: "Stripepayment_method_klarna",
        title: "payment_method_klarna",
        description: "",
      }),
  );
export type Stripepayment_method_klarna = {
  readonly dob?:
    | Stripepayment_flows_private_payment_methods_klarna_dob
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_config_resource_payment_method_properties: Schema.Codec<Stripepayment_method_config_resource_payment_method_properties> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_config_resource_payment_method_properties> =>
      Schema.StructWithRest(
        Schema.Struct({
          available: Schema.Boolean.annotate({
            description:
              "Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.",
          }),
          display_preference:
            Stripepayment_method_config_resource_display_preference,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripepayment_method_config_resource_payment_method_properties",
        title: "PaymentMethodConfigResourcePaymentMethodProperties",
        description: "",
      }),
  );
export type Stripepayment_method_config_resource_payment_method_properties = {
  readonly available: typeof Schema.Boolean.Type;
  readonly display_preference: Stripepayment_method_config_resource_display_preference;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_domain_resource_payment_method_status: Schema.Codec<Stripepayment_method_domain_resource_payment_method_status> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_domain_resource_payment_method_status> =>
      Schema.StructWithRest(
        Schema.Struct({
          status: Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("inactive"),
          ]).annotate({
            description: "The status of the payment method on the domain.",
          }),
          status_details: Schema.optionalKey(
            Stripepayment_method_domain_resource_payment_method_status_details,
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
          "Stripepayment_method_domain_resource_payment_method_status",
        title: "PaymentMethodStatus",
        description:
          "Indicates the status of a specific payment method on a payment method domain.",
      }),
  );
export type Stripepayment_method_domain_resource_payment_method_status = {
  readonly status: "active" | "inactive";
  readonly status_details?: Stripepayment_method_domain_resource_payment_method_status_details;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_us_bank_account_status_details: Schema.Codec<Stripepayment_method_us_bank_account_status_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_us_bank_account_status_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          blocked: Schema.optionalKey(
            Stripepayment_method_us_bank_account_blocked,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_us_bank_account_status_details",
        title: "payment_method_us_bank_account_status_details",
        description: "",
      }),
  );
export type Stripepayment_method_us_bank_account_status_details = {
  readonly blocked?: Stripepayment_method_us_bank_account_blocked;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_card_wallet: Schema.Codec<Stripepayment_method_card_wallet> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card_wallet> =>
      Schema.StructWithRest(
        Schema.Struct({
          amex_express_checkout: Schema.optionalKey(
            Stripepayment_method_card_wallet_amex_express_checkout,
          ),
          apple_pay: Schema.optionalKey(
            Stripepayment_method_card_wallet_apple_pay,
          ),
          dynamic_last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "(For tokenized numbers only.) The last four digits of the device account number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          google_pay: Schema.optionalKey(
            Stripepayment_method_card_wallet_google_pay,
          ),
          link: Schema.optionalKey(Stripepayment_method_card_wallet_link),
          masterpass: Schema.optionalKey(
            Stripepayment_method_card_wallet_masterpass,
          ),
          samsung_pay: Schema.optionalKey(
            Stripepayment_method_card_wallet_samsung_pay,
          ),
          type: Schema.Union([
            Schema.Literal("amex_express_checkout"),
            Schema.Literal("apple_pay"),
            Schema.Literal("google_pay"),
            Schema.Literal("link"),
            Schema.Literal("masterpass"),
            Schema.Literal("samsung_pay"),
            Schema.Literal("visa_checkout"),
          ]).annotate({
            description:
              "The type of the card wallet, one of `amex_express_checkout`, `apple_pay`, `google_pay`, `masterpass`, `samsung_pay`, `visa_checkout`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.",
          }),
          visa_checkout: Schema.optionalKey(
            Stripepayment_method_card_wallet_visa_checkout,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_card_wallet",
        title: "payment_method_card_wallet",
        description: "",
      }),
  );
export type Stripepayment_method_card_wallet = {
  readonly amex_express_checkout?: Stripepayment_method_card_wallet_amex_express_checkout;
  readonly apple_pay?: Stripepayment_method_card_wallet_apple_pay;
  readonly dynamic_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly google_pay?: Stripepayment_method_card_wallet_google_pay;
  readonly link?: Stripepayment_method_card_wallet_link;
  readonly masterpass?: Stripepayment_method_card_wallet_masterpass;
  readonly samsung_pay?: Stripepayment_method_card_wallet_samsung_pay;
  readonly type:
    | "amex_express_checkout"
    | "apple_pay"
    | "google_pay"
    | "link"
    | "masterpass"
    | "samsung_pay"
    | "visa_checkout";
  readonly visa_checkout?: Stripepayment_method_card_wallet_visa_checkout;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_configuration: Schema.Codec<Stripepayment_method_configuration> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_configuration> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          active: Schema.Boolean.annotate({
            description:
              "Whether the configuration can be used for new payments.",
          }),
          affirm: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          afterpay_clearpay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          alipay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          alma: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          amazon_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          apple_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          application: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "For child configs, the Connect application associated with the configuration.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          au_becs_debit: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          bacs_debit: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          bancontact: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          billie: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          bizum: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          blik: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          boleto: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          card: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          cartes_bancaires: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          cashapp: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          crypto: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          customer_balance: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          eps: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          fpx: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          giropay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          google_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          grabpay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          ideal: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          is_default: Schema.Boolean.annotate({
            description:
              "The default configuration is used whenever a payment method configuration is not specified.",
          }),
          jcb: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          kakao_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          klarna: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          konbini: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          kr_card: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          link: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          mb_way: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          mobilepay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          multibanco: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          name: Schema.String.annotate({
            description: "The configuration's name.",
          }).check(Schema.isMaxCodePoints(5000)),
          naver_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          nz_bank_account: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          object: Schema.Literal("payment_method_configuration").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          oxxo: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          p24: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          parent: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "For child configs, the configuration's parent configuration.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          pay_by_bank: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          payco: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          paynow: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          paypal: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          paypay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          payto: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          pix: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          promptpay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          revolut_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          samsung_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          satispay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          scalapay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          sepa_debit: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          sequra: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          sofort: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          sunbit: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          swish: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          twint: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          upi: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          us_bank_account: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          wechat_pay: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          wero: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
          zip: Schema.optionalKey(
            Stripepayment_method_config_resource_payment_method_properties,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_configuration",
        title: "Payment Method Configuration",
        description:
          "PaymentMethodConfigurations control which payment methods are displayed to your customers when you don't explicitly specify payment method types. You can have multiple configurations with different sets of payment methods for different scenarios.\n\nThere are two types of PaymentMethodConfigurations. Which is used depends on the [charge type](https://docs.stripe.com/connect/charges):\n\n**Direct** configurations apply to payments created on your account, including Connect destination charges, Connect separate charges and transfers, and payments not involving Connect.\n\n**Child** configurations apply to payments created on your connected accounts using direct charges, and charges with the on_behalf_of parameter.\n\nChild configurations have a `parent` that sets default values and controls which settings connected accounts may override. You can specify a parent ID at payment time, and Stripe will automatically resolve the connected account\u2019s associated child configuration. Parent configurations are [managed in the dashboard](https://dashboard.stripe.com/settings/payment_methods/connected_accounts) and are not available in this API.\n\nRelated guides:\n- [Payment Method Configurations API](https://docs.stripe.com/connect/payment-method-configurations)\n- [Multiple configurations on dynamic payment methods](https://docs.stripe.com/payments/multiple-payment-method-configs)\n- [Multiple configurations for your Connect accounts](https://docs.stripe.com/connect/multiple-payment-method-configurations)",
      }),
  );
export type Stripepayment_method_configuration = {
  readonly acss_debit?: Stripepayment_method_config_resource_payment_method_properties;
  readonly active: typeof Schema.Boolean.Type;
  readonly affirm?: Stripepayment_method_config_resource_payment_method_properties;
  readonly afterpay_clearpay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly alipay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly alma?: Stripepayment_method_config_resource_payment_method_properties;
  readonly amazon_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly apple_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly application?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly au_becs_debit?: Stripepayment_method_config_resource_payment_method_properties;
  readonly bacs_debit?: Stripepayment_method_config_resource_payment_method_properties;
  readonly bancontact?: Stripepayment_method_config_resource_payment_method_properties;
  readonly billie?: Stripepayment_method_config_resource_payment_method_properties;
  readonly bizum?: Stripepayment_method_config_resource_payment_method_properties;
  readonly blik?: Stripepayment_method_config_resource_payment_method_properties;
  readonly boleto?: Stripepayment_method_config_resource_payment_method_properties;
  readonly card?: Stripepayment_method_config_resource_payment_method_properties;
  readonly cartes_bancaires?: Stripepayment_method_config_resource_payment_method_properties;
  readonly cashapp?: Stripepayment_method_config_resource_payment_method_properties;
  readonly crypto?: Stripepayment_method_config_resource_payment_method_properties;
  readonly customer_balance?: Stripepayment_method_config_resource_payment_method_properties;
  readonly eps?: Stripepayment_method_config_resource_payment_method_properties;
  readonly fpx?: Stripepayment_method_config_resource_payment_method_properties;
  readonly giropay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly google_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly grabpay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly id: typeof Schema.String.Type;
  readonly ideal?: Stripepayment_method_config_resource_payment_method_properties;
  readonly is_default: typeof Schema.Boolean.Type;
  readonly jcb?: Stripepayment_method_config_resource_payment_method_properties;
  readonly kakao_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly klarna?: Stripepayment_method_config_resource_payment_method_properties;
  readonly konbini?: Stripepayment_method_config_resource_payment_method_properties;
  readonly kr_card?: Stripepayment_method_config_resource_payment_method_properties;
  readonly link?: Stripepayment_method_config_resource_payment_method_properties;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly mb_way?: Stripepayment_method_config_resource_payment_method_properties;
  readonly mobilepay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly multibanco?: Stripepayment_method_config_resource_payment_method_properties;
  readonly name: typeof Schema.String.Type;
  readonly naver_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly nz_bank_account?: Stripepayment_method_config_resource_payment_method_properties;
  readonly object: "payment_method_configuration";
  readonly oxxo?: Stripepayment_method_config_resource_payment_method_properties;
  readonly p24?: Stripepayment_method_config_resource_payment_method_properties;
  readonly parent?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly pay_by_bank?: Stripepayment_method_config_resource_payment_method_properties;
  readonly payco?: Stripepayment_method_config_resource_payment_method_properties;
  readonly paynow?: Stripepayment_method_config_resource_payment_method_properties;
  readonly paypal?: Stripepayment_method_config_resource_payment_method_properties;
  readonly paypay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly payto?: Stripepayment_method_config_resource_payment_method_properties;
  readonly pix?: Stripepayment_method_config_resource_payment_method_properties;
  readonly promptpay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly revolut_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly samsung_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly satispay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly scalapay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly sepa_debit?: Stripepayment_method_config_resource_payment_method_properties;
  readonly sequra?: Stripepayment_method_config_resource_payment_method_properties;
  readonly sofort?: Stripepayment_method_config_resource_payment_method_properties;
  readonly sunbit?: Stripepayment_method_config_resource_payment_method_properties;
  readonly swish?: Stripepayment_method_config_resource_payment_method_properties;
  readonly twint?: Stripepayment_method_config_resource_payment_method_properties;
  readonly upi?: Stripepayment_method_config_resource_payment_method_properties;
  readonly us_bank_account?: Stripepayment_method_config_resource_payment_method_properties;
  readonly wechat_pay?: Stripepayment_method_config_resource_payment_method_properties;
  readonly wero?: Stripepayment_method_config_resource_payment_method_properties;
  readonly zip?: Stripepayment_method_config_resource_payment_method_properties;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_domain: Schema.Codec<Stripepayment_method_domain> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_domain> =>
      Schema.StructWithRest(
        Schema.Struct({
          amazon_pay:
            Stripepayment_method_domain_resource_payment_method_status,
          apple_pay: Stripepayment_method_domain_resource_payment_method_status,
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          domain_name: Schema.String.annotate({
            description:
              "The domain name that this payment method domain object represents.",
          }).check(Schema.isMaxCodePoints(5000)),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether this payment method domain is enabled. If the domain is not enabled, payment methods that require a payment method domain will not appear in Elements.",
          }),
          google_pay:
            Stripepayment_method_domain_resource_payment_method_status,
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          klarna: Stripepayment_method_domain_resource_payment_method_status,
          link: Stripepayment_method_domain_resource_payment_method_status,
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          object: Schema.Literal("payment_method_domain").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          paypal: Stripepayment_method_domain_resource_payment_method_status,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_domain",
        title: "PaymentMethodDomain",
        description:
          "A payment method domain represents a web domain that you have registered with Stripe.\nStripe Elements use registered payment method domains to control where certain payment methods are shown.\n\nRelated guide: [Payment method domains](https://docs.stripe.com/payments/payment-methods/pmd-registration).",
      }),
  );
export type Stripepayment_method_domain = {
  readonly amazon_pay: Stripepayment_method_domain_resource_payment_method_status;
  readonly apple_pay: Stripepayment_method_domain_resource_payment_method_status;
  readonly created: typeof Schema.Number.Type;
  readonly domain_name: typeof Schema.String.Type;
  readonly enabled: typeof Schema.Boolean.Type;
  readonly google_pay: Stripepayment_method_domain_resource_payment_method_status;
  readonly id: typeof Schema.String.Type;
  readonly klarna: Stripepayment_method_domain_resource_payment_method_status;
  readonly link: Stripepayment_method_domain_resource_payment_method_status;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "payment_method_domain";
  readonly paypal: Stripepayment_method_domain_resource_payment_method_status;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_us_bank_account: Schema.Codec<Stripepayment_method_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]).annotate({
                description: "Account holder type: individual or company.",
              }),
              Schema.Null,
            ]),
          ),
          account_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("checking"),
                Schema.Literal("savings"),
              ]).annotate({
                description:
                  "Account type: checkings or savings. Defaults to checking if omitted.",
              }),
              Schema.Null,
            ]),
          ),
          bank_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The name of the bank.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          financial_connections_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the Financial Connections Account used to create the payment method.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four digits of the bank account number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          networks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeus_bank_account_networks]).annotate({
                description:
                  "Contains information about US bank account networks that can be used.",
              }),
              Schema.Null,
            ]),
          ),
          routing_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Routing number of the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_us_bank_account_status_details,
              ]).annotate({
                description:
                  "Contains information about the future reusability of this PaymentMethod.",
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
        identifier: "Stripepayment_method_us_bank_account",
        title: "payment_method_us_bank_account",
        description: "",
      }),
  );
export type Stripepayment_method_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly financial_connections_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly networks?: Stripeus_bank_account_networks | typeof Schema.Null.Type;
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly status_details?:
    | Stripepayment_method_us_bank_account_status_details
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_card_generated_card: Schema.Codec<Stripepayment_method_card_generated_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card_generated_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          charge: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The charge that created this object.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          payment_method_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripecard_generated_from_payment_method_details,
              ]).annotate({
                description:
                  "Transaction-specific details of the payment method used in the payment.",
              }),
              Schema.Null,
            ]),
          ),
          setup_attempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripesetup_attempt,
              ]).annotate({
                description:
                  "The ID of the SetupAttempt that generated this PaymentMethod, if any.",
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
        identifier: "Stripepayment_method_card_generated_card",
        title: "payment_method_card_generated_card",
        description: "",
      }),
  );
export type Stripepayment_method_card_generated_card = {
  readonly charge?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly payment_method_details?:
    | Stripecard_generated_from_payment_method_details
    | typeof Schema.Null.Type;
  readonly setup_attempt?:
    | (typeof Schema.String.Type | Stripesetup_attempt)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_card: Schema.Codec<Stripepayment_method_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          brand: Schema.String.annotate({
            description:
              "Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.",
          }).check(Schema.isMaxCodePoints(5000)),
          checks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepayment_method_card_checks]).annotate({
                description: "Checks on Card address and CVC if provided.",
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
          display_brand: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The brand to use when displaying the card, this accounts for customer's brand choice on dual-branded cards. Can be `american_express`, `cartes_bancaires`, `diners_club`, `discover`, `eftpos_australia`, `interac`, `jcb`, `mastercard`, `union_pay`, `visa`, or `other` and may contain more values in the future.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exp_month: Schema.Number.annotate({
            description:
              "Two-digit number representing the card's expiration month.",
          }).check(Schema.isInt()),
          exp_year: Schema.Number.annotate({
            description:
              "Four-digit number representing the card's expiration year.",
          }).check(Schema.isInt()),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular card number. You can use this attribute to check whether two customers who\u2019ve signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.\n\n*As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          funding: Schema.String.annotate({
            description:
              "Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.",
          }).check(Schema.isMaxCodePoints(5000)),
          generated_from: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepayment_method_card_generated_card]).annotate(
                {
                  description:
                    "Details of the original PaymentMethod that created this object.",
                },
              ),
              Schema.Null,
            ]),
          ),
          last4: Schema.String.annotate({
            description: "The last four digits of the card.",
          }).check(Schema.isMaxCodePoints(5000)),
          networks: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripenetworks]).annotate({
                description:
                  "Contains information about card networks that can be used to process the payment.",
              }),
              Schema.Null,
            ]),
          ),
          regulated_status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("regulated"),
                Schema.Literal("unregulated"),
              ]).annotate({
                description: "Status of a card based on the card issuer.",
              }),
              Schema.Null,
            ]),
          ),
          three_d_secure_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripethree_d_secure_usage]).annotate({
                description:
                  "Contains details on how this Card may be used for 3D Secure authentication.",
              }),
              Schema.Null,
            ]),
          ),
          wallet: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepayment_method_card_wallet]).annotate({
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
        identifier: "Stripepayment_method_card",
        title: "payment_method_card",
        description: "",
      }),
  );
export type Stripepayment_method_card = {
  readonly brand: typeof Schema.String.Type;
  readonly checks?: Stripepayment_method_card_checks | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly display_brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding: typeof Schema.String.Type;
  readonly generated_from?:
    | Stripepayment_method_card_generated_card
    | typeof Schema.Null.Type;
  readonly last4: typeof Schema.String.Type;
  readonly networks?: Stripenetworks | typeof Schema.Null.Type;
  readonly regulated_status?:
    | ("regulated" | "unregulated")
    | typeof Schema.Null.Type;
  readonly three_d_secure_usage?:
    | Stripethree_d_secure_usage
    | typeof Schema.Null.Type;
  readonly wallet?: Stripepayment_method_card_wallet | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_sepa_debit: Schema.Codec<Stripepayment_method_sepa_debit> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_sepa_debit> =>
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
          branch_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Branch code of bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the country the bank account is located in.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          fingerprint: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          generated_from: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesepa_debit_generated_from]).annotate({
                description:
                  "Information about the object that generated this PaymentMethod.",
              }),
              Schema.Null,
            ]),
          ),
          last4: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Last four characters of the IBAN.",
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
        identifier: "Stripepayment_method_sepa_debit",
        title: "payment_method_sepa_debit",
        description: "",
      }),
  );
export type Stripepayment_method_sepa_debit = {
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly branch_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_from?:
    | Stripesepa_debit_generated_from
    | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method: Schema.Codec<Stripepayment_method> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(Stripepayment_method_acss_debit),
          affirm: Schema.optionalKey(Stripepayment_method_affirm),
          afterpay_clearpay: Schema.optionalKey(
            Stripepayment_method_afterpay_clearpay,
          ),
          alipay: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_alipay,
          ),
          allow_redisplay: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("limited"),
              Schema.Literal("unspecified"),
            ]).annotate({
              description:
                "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to \u201Cunspecified\u201D.",
            }),
          ),
          alma: Schema.optionalKey(Stripepayment_method_alma),
          amazon_pay: Schema.optionalKey(Stripepayment_method_amazon_pay),
          au_becs_debit: Schema.optionalKey(Stripepayment_method_au_becs_debit),
          bacs_debit: Schema.optionalKey(Stripepayment_method_bacs_debit),
          bancontact: Schema.optionalKey(Stripepayment_method_bancontact),
          billie: Schema.optionalKey(Stripepayment_method_billie),
          billing_details: Stripebilling_details,
          bizum: Schema.optionalKey(Stripepayment_method_bizum),
          blik: Schema.optionalKey(Stripepayment_method_blik),
          boleto: Schema.optionalKey(Stripepayment_method_boleto),
          card: Schema.optionalKey(Stripepayment_method_card),
          card_present: Schema.optionalKey(Stripepayment_method_card_present),
          cashapp: Schema.optionalKey(Stripepayment_method_cashapp),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          crypto: Schema.optionalKey(Stripepayment_method_crypto),
          custom: Schema.optionalKey(Stripepayment_method_custom),
          customer: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecustomer> => Stripecustomer,
                ),
              ]).annotate({
                description:
                  "The ID of the Customer to which this PaymentMethod is saved. This will not be set when the PaymentMethod has not been saved to a Customer.",
              }),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_balance: Schema.optionalKey(
            Stripepayment_method_customer_balance,
          ),
          eps: Schema.optionalKey(Stripepayment_method_eps),
          fpx: Schema.optionalKey(Stripepayment_method_fpx),
          giropay: Schema.optionalKey(Stripepayment_method_giropay),
          grabpay: Schema.optionalKey(Stripepayment_method_grabpay),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          ideal: Schema.optionalKey(Stripepayment_method_ideal),
          interac_present: Schema.optionalKey(
            Stripepayment_method_interac_present,
          ),
          kakao_pay: Schema.optionalKey(Stripepayment_method_kakao_pay),
          klarna: Schema.optionalKey(Stripepayment_method_klarna),
          konbini: Schema.optionalKey(Stripepayment_method_konbini),
          kr_card: Schema.optionalKey(Stripepayment_method_kr_card),
          link: Schema.optionalKey(Stripepayment_method_link),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          mb_way: Schema.optionalKey(Stripepayment_method_mb_way),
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
          mobilepay: Schema.optionalKey(Stripepayment_method_mobilepay),
          multibanco: Schema.optionalKey(Stripepayment_method_multibanco),
          naver_pay: Schema.optionalKey(Stripepayment_method_naver_pay),
          nz_bank_account: Schema.optionalKey(
            Stripepayment_method_nz_bank_account,
          ),
          object: Schema.Literal("payment_method").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          oxxo: Schema.optionalKey(Stripepayment_method_oxxo),
          p24: Schema.optionalKey(Stripepayment_method_p24),
          pay_by_bank: Schema.optionalKey(Stripepayment_method_pay_by_bank),
          payco: Schema.optionalKey(Stripepayment_method_payco),
          paynow: Schema.optionalKey(Stripepayment_method_paynow),
          paypal: Schema.optionalKey(Stripepayment_method_paypal),
          paypay: Schema.optionalKey(Stripepayment_method_paypay),
          payto: Schema.optionalKey(Stripepayment_method_payto),
          pix: Schema.optionalKey(Stripepayment_method_pix),
          promptpay: Schema.optionalKey(Stripepayment_method_promptpay),
          radar_options: Schema.optionalKey(Striperadar_radar_options),
          revolut_pay: Schema.optionalKey(Stripepayment_method_revolut_pay),
          samsung_pay: Schema.optionalKey(Stripepayment_method_samsung_pay),
          satispay: Schema.optionalKey(Stripepayment_method_satispay),
          scalapay: Schema.optionalKey(Stripepayment_method_scalapay),
          sepa_debit: Schema.optionalKey(Stripepayment_method_sepa_debit),
          sequra: Schema.optionalKey(Stripepayment_method_sequra),
          sofort: Schema.optionalKey(Stripepayment_method_sofort),
          sunbit: Schema.optionalKey(Stripepayment_method_sunbit),
          swish: Schema.optionalKey(Stripepayment_method_swish),
          twint: Schema.optionalKey(Stripepayment_method_twint),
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
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("cashapp"),
            Schema.Literal("crypto"),
            Schema.Literal("custom"),
            Schema.Literal("customer_balance"),
            Schema.Literal("eps"),
            Schema.Literal("fpx"),
            Schema.Literal("giropay"),
            Schema.Literal("grabpay"),
            Schema.Literal("ideal"),
            Schema.Literal("interac_present"),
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
          upi: Schema.optionalKey(Stripepayment_method_upi),
          us_bank_account: Schema.optionalKey(
            Stripepayment_method_us_bank_account,
          ),
          wechat_pay: Schema.optionalKey(Stripepayment_method_wechat_pay),
          wero: Schema.optionalKey(Stripepayment_method_wero),
          zip: Schema.optionalKey(Stripepayment_method_zip),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method",
        title: "PaymentMethod",
        description:
          "PaymentMethod objects represent your customer's payment instruments.\nYou can use them with [PaymentIntents](https://docs.stripe.com/payments/payment-intents) to collect payments or save them to\nCustomer objects to store instrument details for future payments.\n\nRelated guides: [Payment Methods](https://docs.stripe.com/payments/payment-methods) and [More Payment Scenarios](https://docs.stripe.com/payments/more-payment-scenarios).",
      }),
  );
export type Stripepayment_method = {
  readonly acss_debit?: Stripepayment_method_acss_debit;
  readonly affirm?: Stripepayment_method_affirm;
  readonly afterpay_clearpay?: Stripepayment_method_afterpay_clearpay;
  readonly alipay?: Stripepayment_flows_private_payment_methods_alipay;
  readonly allow_redisplay?: "always" | "limited" | "unspecified";
  readonly alma?: Stripepayment_method_alma;
  readonly amazon_pay?: Stripepayment_method_amazon_pay;
  readonly au_becs_debit?: Stripepayment_method_au_becs_debit;
  readonly bacs_debit?: Stripepayment_method_bacs_debit;
  readonly bancontact?: Stripepayment_method_bancontact;
  readonly billie?: Stripepayment_method_billie;
  readonly billing_details: Stripebilling_details;
  readonly bizum?: Stripepayment_method_bizum;
  readonly blik?: Stripepayment_method_blik;
  readonly boleto?: Stripepayment_method_boleto;
  readonly card?: Stripepayment_method_card;
  readonly card_present?: Stripepayment_method_card_present;
  readonly cashapp?: Stripepayment_method_cashapp;
  readonly created: typeof Schema.Number.Type;
  readonly crypto?: Stripepayment_method_crypto;
  readonly custom?: Stripepayment_method_custom;
  readonly customer?:
    | (typeof Schema.String.Type | Stripecustomer)
    | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer_balance?: Stripepayment_method_customer_balance;
  readonly eps?: Stripepayment_method_eps;
  readonly fpx?: Stripepayment_method_fpx;
  readonly giropay?: Stripepayment_method_giropay;
  readonly grabpay?: Stripepayment_method_grabpay;
  readonly id: typeof Schema.String.Type;
  readonly ideal?: Stripepayment_method_ideal;
  readonly interac_present?: Stripepayment_method_interac_present;
  readonly kakao_pay?: Stripepayment_method_kakao_pay;
  readonly klarna?: Stripepayment_method_klarna;
  readonly konbini?: Stripepayment_method_konbini;
  readonly kr_card?: Stripepayment_method_kr_card;
  readonly link?: Stripepayment_method_link;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly mb_way?: Stripepayment_method_mb_way;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly mobilepay?: Stripepayment_method_mobilepay;
  readonly multibanco?: Stripepayment_method_multibanco;
  readonly naver_pay?: Stripepayment_method_naver_pay;
  readonly nz_bank_account?: Stripepayment_method_nz_bank_account;
  readonly object: "payment_method";
  readonly oxxo?: Stripepayment_method_oxxo;
  readonly p24?: Stripepayment_method_p24;
  readonly pay_by_bank?: Stripepayment_method_pay_by_bank;
  readonly payco?: Stripepayment_method_payco;
  readonly paynow?: Stripepayment_method_paynow;
  readonly paypal?: Stripepayment_method_paypal;
  readonly paypay?: Stripepayment_method_paypay;
  readonly payto?: Stripepayment_method_payto;
  readonly pix?: Stripepayment_method_pix;
  readonly promptpay?: Stripepayment_method_promptpay;
  readonly radar_options?: Striperadar_radar_options;
  readonly revolut_pay?: Stripepayment_method_revolut_pay;
  readonly samsung_pay?: Stripepayment_method_samsung_pay;
  readonly satispay?: Stripepayment_method_satispay;
  readonly scalapay?: Stripepayment_method_scalapay;
  readonly sepa_debit?: Stripepayment_method_sepa_debit;
  readonly sequra?: Stripepayment_method_sequra;
  readonly sofort?: Stripepayment_method_sofort;
  readonly sunbit?: Stripepayment_method_sunbit;
  readonly swish?: Stripepayment_method_swish;
  readonly twint?: Stripepayment_method_twint;
  readonly type:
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
    | "card_present"
    | "cashapp"
    | "crypto"
    | "custom"
    | "customer_balance"
    | "eps"
    | "fpx"
    | "giropay"
    | "grabpay"
    | "ideal"
    | "interac_present"
    | "kakao_pay"
    | "klarna"
    | "konbini"
    | "kr_card"
    | "link"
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
    | "zip";
  readonly upi?: Stripepayment_method_upi;
  readonly us_bank_account?: Stripepayment_method_us_bank_account;
  readonly wechat_pay?: Stripepayment_method_wechat_pay;
  readonly wero?: Stripepayment_method_wero;
  readonly zip?: Stripepayment_method_zip;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
