// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";

export type StripePaymentMethodPropsSchemaInputResourceInputProperties = {
  readonly account_number: string;
  readonly institution_number: string;
  readonly transit_number: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_1 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_2 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_3 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputAlternatives =
  | "always"
  | "limited"
  | "unspecified";
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_4 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_5 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_6 = {
  readonly account_number: string;
  readonly bsb_number: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_7 = {
  readonly account_number?: string;
  readonly sort_code?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_8 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_9 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_10 = {
  readonly address?:
    | ({
        readonly city?: string;
        readonly country?: string;
        readonly line1?: string;
        readonly line2?: string;
        readonly postal_code?: string;
        readonly state?: string;
      } & { readonly [x: string]: Schema.Json })
    | "";
  readonly email?: string | "";
  readonly name?: string | "";
  readonly phone?: string | "";
  readonly tax_id?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_11 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_12 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_13 = {
  readonly tax_id: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputAlternatives_1 =
  | ({
      readonly cvc?: string;
      readonly exp_month: number;
      readonly exp_year: number;
      readonly networks?: {
        readonly preferred?: "cartes_bancaires" | "mastercard" | "visa";
      } & { readonly [x: string]: Schema.Json };
      readonly number: string;
    } & { readonly [x: string]: Schema.Json })
  | ({ readonly token: string } & { readonly [x: string]: Schema.Json });
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_14 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_15 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_16 = {
  readonly type: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_17 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_18 = {
  readonly bank?:
    | "arzte_und_apotheker_bank"
    | "austrian_anadi_bank_ag"
    | "bank_austria"
    | "bankhaus_carl_spangler"
    | "bankhaus_schelhammer_und_schattera_ag"
    | "bawag_psk_ag"
    | "bks_bank_ag"
    | "brull_kallmus_bank_ag"
    | "btv_vier_lander_bank"
    | "capital_bank_grawe_gruppe_ag"
    | "deutsche_bank_ag"
    | "dolomitenbank"
    | "easybank_ag"
    | "erste_bank_und_sparkassen"
    | "hypo_alpeadriabank_international_ag"
    | "hypo_bank_burgenland_aktiengesellschaft"
    | "hypo_noe_lb_fur_niederosterreich_u_wien"
    | "hypo_oberosterreich_salzburg_steiermark"
    | "hypo_tirol_bank_ag"
    | "hypo_vorarlberg_bank_ag"
    | "marchfelder_bank"
    | "oberbank_ag"
    | "raiffeisen_bankengruppe_osterreich"
    | "schoellerbank_ag"
    | "sparda_bank_wien"
    | "volksbank_gruppe"
    | "volkskreditbank_ag"
    | "vr_bank_braunau";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_19 = {
  readonly bank:
    | "affin_bank"
    | "agrobank"
    | "alliance_bank"
    | "ambank"
    | "bank_islam"
    | "bank_muamalat"
    | "bank_of_china"
    | "bank_rakyat"
    | "bnp_paribas"
    | "bsn"
    | "cimb"
    | "citibank"
    | "deutsche_bank"
    | "hong_leong_bank"
    | "hsbc"
    | "kfh"
    | "maybank2e"
    | "maybank2u"
    | "mbsb_bank"
    | "ocbc"
    | "pb_enterprise"
    | "public_bank"
    | "rhb"
    | "standard_chartered"
    | "uob";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_20 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_21 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_22 = {
  readonly bank?:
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
    | "yoursafe";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_23 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_24 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_25 = {
  readonly dob?: {
    readonly day: number;
    readonly month: number;
    readonly year: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_26 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_27 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_28 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_29 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_30 = {
  readonly [x: string]: string;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_31 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_32 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_33 = {
  readonly funding?: "card" | "points";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_34 = {
  readonly account_holder_name?: string;
  readonly account_number: string;
  readonly bank_code: string;
  readonly branch_code: string;
  readonly reference?: string;
  readonly suffix: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_35 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_36 = {
  readonly bank?:
    | "alior_bank"
    | "bank_millennium"
    | "bank_nowy_bfg_sa"
    | "bank_pekao_sa"
    | "banki_spbdzielcze"
    | "blik"
    | "bnp_paribas"
    | "boz"
    | "citi_handlowy"
    | "credit_agricole"
    | "envelobank"
    | "etransfer_pocztowy24"
    | "getin_bank"
    | "ideabank"
    | "ing"
    | "inteligo"
    | "mbank_mtransfer"
    | "nest_przelew"
    | "noble_pay"
    | "pbac_z_ipko"
    | "plus_bank"
    | "santander_przelew24"
    | "tmobile_usbugi_bankowe"
    | "toyota_bank"
    | "velobank"
    | "volkswagen_bank";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_37 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_38 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_39 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_40 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_41 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_42 = {
  readonly account_number?: string;
  readonly bsb_number?: string;
  readonly pay_id?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_43 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_44 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_45 = {
  readonly session?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_46 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_47 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_48 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_49 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_50 = {
  readonly iban: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_51 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_52 = {
  readonly country: "AT" | "BE" | "DE" | "ES" | "IT" | "NL";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_53 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_54 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_55 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputAlternatives_2 =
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
  | "custom"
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
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_56 = {
  readonly mandate_options?: {
    readonly amount?: number;
    readonly amount_type?: "fixed" | "maximum";
    readonly description?: string;
    readonly end_date?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_57 = {
  readonly account_holder_type?: "company" | "individual";
  readonly account_number?: string;
  readonly account_type?: "checking" | "savings";
  readonly financial_connections_account?: string;
  readonly routing_number?: string;
  readonly token?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_58 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_59 = {
  readonly [x: string]: Schema.Json;
};
export type StripePaymentMethodPropsSchemaInputResourceInputProperties_60 = {
  readonly [x: string]: Schema.Json;
};

export const StripePaymentMethodPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      account_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      institution_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      transit_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "payment_method_param",
    description:
      "If this is an `acss_debit` PaymentMethod, this hash contains details about the ACSS Debit payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_1 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `affirm` PaymentMethod, this hash contains details about the Affirm payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_2 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `AfterpayClearpay` PaymentMethod, this hash contains details about the AfterpayClearpay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_3 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `Alipay` PaymentMethod, this hash contains details about the Alipay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["always", "limited", "unspecified"]).annotate({
    description:
      "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_4 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an Alma PaymentMethod, this hash contains details about the Alma payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_5 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an AmazonPay PaymentMethod, this hash contains details about the AmazonPay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_6 =
  Schema.StructWithRest(
    Schema.Struct({
      account_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      bsb_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "param",
    description:
      "If this is an `au_becs_debit` PaymentMethod, this hash contains details about the bank account.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_7 =
  Schema.StructWithRest(
    Schema.Struct({
      account_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      sort_code: Schema.optionalKey(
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
  ).annotate({
    title: "param",
    description:
      "If this is a `bacs_debit` PaymentMethod, this hash contains details about the Bacs Direct Debit bank account.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_8 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `bancontact` PaymentMethod, this hash contains details about the Bancontact payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_9 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `billie` PaymentMethod, this hash contains details about the Billie payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_10 =
  Schema.StructWithRest(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              city: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              country: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              line1: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              line2: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              postal_code: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              state: Schema.optionalKey(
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
          ).annotate({ title: "billing_details_address" }),
          Schema.Literal(""),
        ]),
      ),
      email: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(800).annotate({
              expected: "a string with at most 800 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      phone: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      tax_id: Schema.optionalKey(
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
  ).annotate({
    title: "billing_details_inner_params",
    description:
      "Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_11 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `bizum` PaymentMethod, this hash contains details about the Bizum payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_12 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_13 =
  Schema.StructWithRest(
    Schema.Struct({
      tax_id: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "param",
    description:
      "If this is a `boleto` PaymentMethod, this hash contains details about the Boleto payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        cvc: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        exp_month: Schema.Int,
        exp_year: Schema.Int,
        networks: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              preferred: Schema.optionalKey(
                Schema.Literals(["cartes_bancaires", "mastercard", "visa"]),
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
        number: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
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
        token: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_14 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `cashapp` PaymentMethod, this hash contains details about the Cash App Pay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_15 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a Crypto PaymentMethod, this hash contains details about the Crypto payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_16 =
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "create_param",
    description:
      "If this is a `custom` PaymentMethod, this hash contains details about the Custom payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_17 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `customer_balance` PaymentMethod, this hash contains details about the CustomerBalance payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_18 =
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(
        Schema.Literals([
          "arzte_und_apotheker_bank",
          "austrian_anadi_bank_ag",
          "bank_austria",
          "bankhaus_carl_spangler",
          "bankhaus_schelhammer_und_schattera_ag",
          "bawag_psk_ag",
          "bks_bank_ag",
          "brull_kallmus_bank_ag",
          "btv_vier_lander_bank",
          "capital_bank_grawe_gruppe_ag",
          "deutsche_bank_ag",
          "dolomitenbank",
          "easybank_ag",
          "erste_bank_und_sparkassen",
          "hypo_alpeadriabank_international_ag",
          "hypo_bank_burgenland_aktiengesellschaft",
          "hypo_noe_lb_fur_niederosterreich_u_wien",
          "hypo_oberosterreich_salzburg_steiermark",
          "hypo_tirol_bank_ag",
          "hypo_vorarlberg_bank_ag",
          "marchfelder_bank",
          "oberbank_ag",
          "raiffeisen_bankengruppe_osterreich",
          "schoellerbank_ag",
          "sparda_bank_wien",
          "volksbank_gruppe",
          "volkskreditbank_ag",
          "vr_bank_braunau",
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputItems =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_19 =
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.Literals([
        "affin_bank",
        "agrobank",
        "alliance_bank",
        "ambank",
        "bank_islam",
        "bank_muamalat",
        "bank_of_china",
        "bank_rakyat",
        "bnp_paribas",
        "bsn",
        "cimb",
        "citibank",
        "deutsche_bank",
        "hong_leong_bank",
        "hsbc",
        "kfh",
        "maybank2e",
        "maybank2u",
        "mbsb_bank",
        "ocbc",
        "pb_enterprise",
        "public_bank",
        "rhb",
        "standard_chartered",
        "uob",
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_20 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `giropay` PaymentMethod, this hash contains details about the Giropay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_21 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `grabpay` PaymentMethod, this hash contains details about the GrabPay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_22 =
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(
        Schema.Literals([
          "abn_amro",
          "adyen",
          "asn_bank",
          "bunq",
          "buut",
          "finom",
          "handelsbanken",
          "ing",
          "knab",
          "mollie",
          "moneyou",
          "n26",
          "nn",
          "rabobank",
          "regiobank",
          "revolut",
          "sns_bank",
          "triodos_bank",
          "van_lanschot",
          "yoursafe",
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_23 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `interac_present` PaymentMethod, this hash contains details about the Interac Present payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_24 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `kakao_pay` PaymentMethod, this hash contains details about the Kakao Pay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_25 =
  Schema.StructWithRest(
    Schema.Struct({
      dob: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            day: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ).check(
              Schema.isLessThanOrEqualTo(31).annotate({
                expected: "a value less than or equal to 31",
              }),
            ),
            month: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            ).check(
              Schema.isLessThanOrEqualTo(12).annotate({
                expected: "a value less than or equal to 12",
              }),
            ),
            year: Schema.Int.check(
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_26 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `konbini` PaymentMethod, this hash contains details about the Konbini payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_27 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `kr_card` PaymentMethod, this hash contains details about the Korean Card payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_28 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `Link` PaymentMethod, this hash contains details about the Link payment method (Link is also known as Onelink in the UK).",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_29 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a MB WAY PaymentMethod, this hash contains details about the MB WAY payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_30 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_31 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `mobilepay` PaymentMethod, this hash contains details about the MobilePay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_32 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `multibanco` PaymentMethod, this hash contains details about the Multibanco payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_33 =
  Schema.StructWithRest(
    Schema.Struct({
      funding: Schema.optionalKey(Schema.Literals(["card", "points"])),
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_34 =
  Schema.StructWithRest(
    Schema.Struct({
      account_holder_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      account_number: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      bank_code: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      branch_code: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
      reference: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      suffix: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "param",
    description:
      "If this is an nz_bank_account PaymentMethod, this hash contains details about the nz_bank_account payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_35 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `oxxo` PaymentMethod, this hash contains details about the OXXO payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_36 =
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(
        Schema.Literals([
          "alior_bank",
          "bank_millennium",
          "bank_nowy_bfg_sa",
          "bank_pekao_sa",
          "banki_spbdzielcze",
          "blik",
          "bnp_paribas",
          "boz",
          "citi_handlowy",
          "credit_agricole",
          "envelobank",
          "etransfer_pocztowy24",
          "getin_bank",
          "ideabank",
          "ing",
          "inteligo",
          "mbank_mtransfer",
          "nest_przelew",
          "noble_pay",
          "pbac_z_ipko",
          "plus_bank",
          "santander_przelew24",
          "tmobile_usbugi_bankowe",
          "toyota_bank",
          "velobank",
          "volkswagen_bank",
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_37 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `pay_by_bank` PaymentMethod, this hash contains details about the PayByBank payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_38 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `payco` PaymentMethod, this hash contains details about the PAYCO payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_39 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `paynow` PaymentMethod, this hash contains details about the PayNow payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_40 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `paypal` PaymentMethod, this hash contains details about the PayPal payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_41 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `paypay` PaymentMethod, this hash contains details about the PayPay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_42 =
  Schema.StructWithRest(
    Schema.Struct({
      account_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      bsb_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      pay_id: Schema.optionalKey(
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
  ).annotate({
    title: "param",
    description:
      "If this is a `payto` PaymentMethod, this hash contains details about the PayTo payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_43 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `pix` PaymentMethod, this hash contains details about the Pix payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_44 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `promptpay` PaymentMethod, this hash contains details about the PromptPay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_45 =
  Schema.StructWithRest(
    Schema.Struct({
      session: Schema.optionalKey(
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
  ).annotate({
    title: "radar_options_with_hidden_options",
    description:
      "Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_46 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `revolut_pay` PaymentMethod, this hash contains details about the Revolut Pay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_47 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `samsung_pay` PaymentMethod, this hash contains details about the SamsungPay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_48 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `satispay` PaymentMethod, this hash contains details about the Satispay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_49 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a Scalapay PaymentMethod, this hash contains details about the Scalapay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_50 =
  Schema.StructWithRest(
    Schema.Struct({
      iban: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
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
    title: "param",
    description:
      "If this is a `sepa_debit` PaymentMethod, this hash contains details about the SEPA debit bank account.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_51 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a SeQura PaymentMethod, this hash contains details about the SeQura payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_52 =
  Schema.StructWithRest(
    Schema.Struct({
      country: Schema.Literals(["AT", "BE", "DE", "ES", "IT", "NL"]),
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_53 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `sunbit` PaymentMethod, this hash contains details about the Sunbit payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_54 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `swish` PaymentMethod, this hash contains details about the Swish payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_55 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a TWINT PaymentMethod, this hash contains details about the TWINT payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals([
    "acss_debit",
    "affirm",
    "afterpay_clearpay",
    "alipay",
    "alma",
    "amazon_pay",
    "au_becs_debit",
    "bacs_debit",
    "bancontact",
    "billie",
    "bizum",
    "blik",
    "boleto",
    "card",
    "cashapp",
    "crypto",
    "custom",
    "customer_balance",
    "eps",
    "fpx",
    "giropay",
    "grabpay",
    "ideal",
    "kakao_pay",
    "klarna",
    "konbini",
    "kr_card",
    "link",
    "mb_way",
    "mobilepay",
    "multibanco",
    "naver_pay",
    "nz_bank_account",
    "oxxo",
    "p24",
    "pay_by_bank",
    "payco",
    "paynow",
    "paypal",
    "paypay",
    "payto",
    "pix",
    "promptpay",
    "revolut_pay",
    "samsung_pay",
    "satispay",
    "scalapay",
    "sepa_debit",
    "sequra",
    "sofort",
    "sunbit",
    "swish",
    "twint",
    "upi",
    "us_bank_account",
    "wechat_pay",
    "wero",
    "zip",
  ]).annotate({
    description:
      "The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_56 =
  Schema.StructWithRest(
    Schema.Struct({
      mandate_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
            ),
            amount_type: Schema.optionalKey(
              Schema.Literals(["fixed", "maximum"]),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(20).annotate({
                  expected: "a string with at most 20 code points",
                }),
              ),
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
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_57 =
  Schema.StructWithRest(
    Schema.Struct({
      account_holder_type: Schema.optionalKey(
        Schema.Literals(["company", "individual"]),
      ),
      account_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      account_type: Schema.optionalKey(
        Schema.Literals(["checking", "savings"]),
      ),
      financial_connections_account: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      routing_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      token: Schema.optionalKey(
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
  ).annotate({
    title: "payment_method_param",
    description:
      "If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_58 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is an `wechat_pay` PaymentMethod, this hash contains details about the wechat_pay payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_59 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a Wero PaymentMethod, this hash contains details about the Wero payment method.",
  });
export const StripePaymentMethodPropsSchemaInputResourceInputProperties_60 =
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    title: "param",
    description:
      "If this is a `zip` PaymentMethod, this hash contains details about the Zip payment method.",
  });
