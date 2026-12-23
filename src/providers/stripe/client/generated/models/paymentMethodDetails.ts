// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import {
  Stripeaddress,
  Stripeamazon_pay_underlying_payment_method_funding_details,
  Stripeinternal_card,
  Stripeklarna_payer_details,
  Stripemandate,
  Stripepaypal_seller_protection,
  Striperevolut_pay_underlying_payment_method_funding_details,
  Stripethree_d_secure_details_charge,
} from "./common.js";
import { Stripepayment_method } from "./paymentMethods.js";
import {
  Stripepayment_flows_private_payment_methods_alma_details_resource_installments,
  Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization,
  Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization,
  Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture,
  Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture,
  Stripepayment_flows_private_payment_methods_card_present_common_wallet,
  Stripepayment_flows_private_payment_methods_konbini_details_resource_store,
  Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources,
  Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments,
  Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding,
  Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details,
  Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store,
  Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card,
  Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding,
} from "./payments.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripepayment_method_details_ach_credit_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Account number to transfer funds to.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        bank_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Name of the bank associated with the routing number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        routing_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Routing transit number for the bank account to transfer funds to.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        swift_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "SWIFT code of the bank associated with the routing number.",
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
      identifier: "Stripepayment_method_details_ach_credit_transfer",
      title: "payment_method_details_ach_credit_transfer",
      description: "",
    }),
  );
export type Stripepayment_method_details_ach_credit_transfer =
  typeof Stripepayment_method_details_ach_credit_transfer.Type;
export const Stripepayment_method_details_ach_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("company"),
              Schema.Literal("individual"),
            ]).annotate({
              description:
                "Type of entity that holds the account. This can be either `individual` or `company`.",
            }),
            Schema.Null,
          ]),
        ),
        bank_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Name of the bank associated with the bank account.",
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
        last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Last four digits of the bank account number.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        routing_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Routing transit number of the bank account.",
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
      identifier: "Stripepayment_method_details_ach_debit",
      title: "payment_method_details_ach_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_ach_debit =
  typeof Stripepayment_method_details_ach_debit.Type;
export const Stripepayment_method_details_acss_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
              description: "Institution number of the bank account",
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
          }).check(Schema.isMaxCodePoints(5000)),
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
      identifier: "Stripepayment_method_details_acss_debit",
      title: "payment_method_details_acss_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_acss_debit =
  typeof Stripepayment_method_details_acss_debit.Type;
export const Stripepayment_method_details_affirm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        location: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the location that this reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the reader this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Affirm transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_affirm",
      title: "payment_method_details_affirm",
      description: "",
    }),
  );
export type Stripepayment_method_details_affirm =
  typeof Stripepayment_method_details_affirm.Type;
export const Stripepayment_method_details_afterpay_clearpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        order_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Afterpay order ID associated with this payment intent.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Order identifier shown to the merchant in Afterpay's online portal.",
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
      identifier: "Stripepayment_method_details_afterpay_clearpay",
      title: "payment_method_details_afterpay_clearpay",
      description: "",
    }),
  );
export type Stripepayment_method_details_afterpay_clearpay =
  typeof Stripepayment_method_details_afterpay_clearpay.Type;
export const Stripepayment_method_details_alipay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Transaction ID of this particular Alipay transaction.",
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
      identifier: "Stripepayment_method_details_alipay",
      title: "payment_method_details_alipay",
      description: "",
    }),
  );
export type Stripepayment_method_details_alipay =
  typeof Stripepayment_method_details_alipay.Type;
export const Stripepayment_method_details_au_becs_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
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
      identifier: "Stripepayment_method_details_au_becs_debit",
      title: "payment_method_details_au_becs_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_au_becs_debit =
  typeof Stripepayment_method_details_au_becs_debit.Type;
export const Stripepayment_method_details_bacs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
        mandate: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ID of the mandate used to make this payment.",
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
      identifier: "Stripepayment_method_details_bacs_debit",
      title: "payment_method_details_bacs_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_bacs_debit =
  typeof Stripepayment_method_details_bacs_debit.Type;
export const Stripepayment_method_details_billie =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Billie transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_billie",
      title: "payment_method_details_billie",
      description: "",
    }),
  );
export type Stripepayment_method_details_billie =
  typeof Stripepayment_method_details_billie.Type;
export const Stripepayment_method_details_bizum =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Bizum transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_bizum",
      title: "payment_method_details_bizum",
      description: "",
    }),
  );
export type Stripepayment_method_details_bizum =
  typeof Stripepayment_method_details_bizum.Type;
export const Stripepayment_method_details_blik =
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
      identifier: "Stripepayment_method_details_blik",
      title: "payment_method_details_blik",
      description: "",
    }),
  );
export type Stripepayment_method_details_blik =
  typeof Stripepayment_method_details_blik.Type;
export const Stripepayment_method_details_boleto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        tax_id: Schema.String.annotate({
          description:
            "The tax ID of the customer (CPF for individuals consumers or CNPJ for businesses consumers)",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_method_details_boleto",
      title: "payment_method_details_boleto",
      description: "",
    }),
  );
export type Stripepayment_method_details_boleto =
  typeof Stripepayment_method_details_boleto.Type;
export const Stripepayment_method_details_cashapp =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A unique and immutable identifier of payments assigned by Cash App",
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
      identifier: "Stripepayment_method_details_cashapp",
      title: "payment_method_details_cashapp",
      description: "",
    }),
  );
export type Stripepayment_method_details_cashapp =
  typeof Stripepayment_method_details_cashapp.Type;
export const Stripepayment_method_details_crypto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_address: Schema.optionalKey(
          Schema.String.annotate({
            description: "The wallet address of the customer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        network: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("base"),
            Schema.Literal("ethereum"),
            Schema.Literal("polygon"),
            Schema.Literal("solana"),
            Schema.Literal("sui"),
            Schema.Literal("tempo"),
            Schema.Literal("tron"),
          ]).annotate({
            description:
              "The blockchain network that the transaction was sent on.",
          }),
        ),
        token_currency: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("ousd"),
            Schema.Literal("phantom_cash"),
            Schema.Literal("usdc"),
            Schema.Literal("usdg"),
            Schema.Literal("usdp"),
            Schema.Literal("usdsui"),
            Schema.Literal("usdt"),
          ]).annotate({
            description:
              "The token currency that the transaction was sent with.",
          }),
        ),
        transaction_hash: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The blockchain transaction hash of the crypto payment.",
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
      identifier: "Stripepayment_method_details_crypto",
      title: "payment_method_details_crypto",
      description: "",
    }),
  );
export type Stripepayment_method_details_crypto =
  typeof Stripepayment_method_details_crypto.Type;
export const Stripepayment_method_details_customer_balance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_customer_balance",
      title: "payment_method_details_customer_balance",
      description: "",
    }),
  );
export type Stripepayment_method_details_customer_balance =
  typeof Stripepayment_method_details_customer_balance.Type;
export const Stripepayment_method_details_eps =
  /* @__PURE__ */ initializeSchema(() =>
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
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by EPS directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.\nEPS rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_eps",
      title: "payment_method_details_eps",
      description: "",
    }),
  );
export type Stripepayment_method_details_eps =
  typeof Stripepayment_method_details_eps.Type;
export const Stripepayment_method_details_fpx =
  /* @__PURE__ */ initializeSchema(() =>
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
            "The customer's bank. Can be one of `affin_bank`, `agrobank`, `alliance_bank`, `ambank`, `bank_islam`, `bank_muamalat`, `bnp_paribas`, `bank_rakyat`, `bsn`, `cimb`, `citibank`, `hong_leong_bank`, `hsbc`, `kfh`, `maybank2u`, `ocbc`, `public_bank`, `rhb`, `standard_chartered`, `uob`, `deutsche_bank`, `maybank2e`, `mbsb_bank`, `pb_enterprise`, or `bank_of_china`.",
        }),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Unique transaction id generated by FPX for every request from the merchant",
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
      identifier: "Stripepayment_method_details_fpx",
      title: "payment_method_details_fpx",
      description: "",
    }),
  );
export type Stripepayment_method_details_fpx =
  typeof Stripepayment_method_details_fpx.Type;
export const Stripepayment_method_details_giropay =
  /* @__PURE__ */ initializeSchema(() =>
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
              description: "Name of the bank associated with the bank account.",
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
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by Giropay directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.\nGiropay rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_giropay",
      title: "payment_method_details_giropay",
      description: "",
    }),
  );
export type Stripepayment_method_details_giropay =
  typeof Stripepayment_method_details_giropay.Type;
export const Stripepayment_method_details_grabpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Unique transaction id generated by GrabPay",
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
      identifier: "Stripepayment_method_details_grabpay",
      title: "payment_method_details_grabpay",
      description: "",
    }),
  );
export type Stripepayment_method_details_grabpay =
  typeof Stripepayment_method_details_grabpay.Type;
export const Stripepayment_method_details_kakao_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Kakao Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_kakao_pay",
      title: "payment_method_details_kakao_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_kakao_pay =
  typeof Stripepayment_method_details_kakao_pay.Type;
export const Stripepayment_method_details_kr_card =
  /* @__PURE__ */ initializeSchema(() =>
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
        buyer_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A unique identifier for the buyer as determined by the local payment processor.",
            }).check(Schema.isMaxCodePoints(5000)),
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Korean Card transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_kr_card",
      title: "payment_method_details_kr_card",
      description: "",
    }),
  );
export type Stripepayment_method_details_kr_card =
  typeof Stripepayment_method_details_kr_card.Type;
export const Stripepayment_method_details_mb_way =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_mb_way",
      title: "payment_method_details_mb_way",
      description: "",
    }),
  );
export type Stripepayment_method_details_mb_way =
  typeof Stripepayment_method_details_mb_way.Type;
export const Stripepayment_method_details_multibanco =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        entity: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Entity number associated with this Multibanco payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Reference number associated with this Multibanco payment.",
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
      identifier: "Stripepayment_method_details_multibanco",
      title: "payment_method_details_multibanco",
      description: "",
    }),
  );
export type Stripepayment_method_details_multibanco =
  typeof Stripepayment_method_details_multibanco.Type;
export const Stripepayment_method_details_naver_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Naver Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_naver_pay",
      title: "payment_method_details_naver_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_naver_pay =
  typeof Stripepayment_method_details_naver_pay.Type;
export const Stripepayment_method_details_nz_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The name on the bank account. Only present if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod's billing details.",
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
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
      identifier: "Stripepayment_method_details_nz_bank_account",
      title: "payment_method_details_nz_bank_account",
      description: "",
    }),
  );
export type Stripepayment_method_details_nz_bank_account =
  typeof Stripepayment_method_details_nz_bank_account.Type;
export const Stripepayment_method_details_oxxo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "OXXO reference number",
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
      identifier: "Stripepayment_method_details_oxxo",
      title: "payment_method_details_oxxo",
      description: "",
    }),
  );
export type Stripepayment_method_details_oxxo =
  typeof Stripepayment_method_details_oxxo.Type;
export const Stripepayment_method_details_p24 =
  /* @__PURE__ */ initializeSchema(() =>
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
            ]).annotate({
              description:
                "The customer's bank. Can be one of `ing`, `citi_handlowy`, `tmobile_usbugi_bankowe`, `plus_bank`, `etransfer_pocztowy24`, `banki_spbdzielcze`, `bank_nowy_bfg_sa`, `getin_bank`, `velobank`, `blik`, `noble_pay`, `ideabank`, `envelobank`, `santander_przelew24`, `nest_przelew`, `mbank_mtransfer`, `inteligo`, `pbac_z_ipko`, `bnp_paribas`, `credit_agricole`, `toyota_bank`, `bank_pekao_sa`, `volkswagen_bank`, `bank_millennium`, `alior_bank`, or `boz`.",
            }),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Unique reference for this Przelewy24 payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by Przelewy24 directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.\nPrzelewy24 rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_p24",
      title: "payment_method_details_p24",
      description: "",
    }),
  );
export type Stripepayment_method_details_p24 =
  typeof Stripepayment_method_details_p24.Type;
export const Stripepayment_method_details_pay_by_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_pay_by_bank",
      title: "payment_method_details_pay_by_bank",
      description: "",
    }),
  );
export type Stripepayment_method_details_pay_by_bank =
  typeof Stripepayment_method_details_pay_by_bank.Type;
export const Stripepayment_method_details_payco =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Payco transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payco",
      title: "payment_method_details_payco",
      description: "",
    }),
  );
export type Stripepayment_method_details_payco =
  typeof Stripepayment_method_details_payco.Type;
export const Stripepayment_method_details_paynow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Reference number associated with this PayNow payment",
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
      identifier: "Stripepayment_method_details_paynow",
      title: "payment_method_details_paynow",
      description: "",
    }),
  );
export type Stripepayment_method_details_paynow =
  typeof Stripepayment_method_details_paynow.Type;
export const Stripepayment_method_details_paypay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular PayPay account. You can use this attribute to check whether two PayPay accounts are the same.",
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
      identifier: "Stripepayment_method_details_paypay",
      title: "payment_method_details_paypay",
      description: "",
    }),
  );
export type Stripepayment_method_details_paypay =
  typeof Stripepayment_method_details_paypay.Type;
export const Stripepayment_method_details_payto =
  /* @__PURE__ */ initializeSchema(() =>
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
          }).check(Schema.isMaxCodePoints(5000)),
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
      identifier: "Stripepayment_method_details_payto",
      title: "payment_method_details_payto",
      description: "",
    }),
  );
export type Stripepayment_method_details_payto =
  typeof Stripepayment_method_details_payto.Type;
export const Stripepayment_method_details_pix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Unique transaction id generated by BCB",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular Pix account. You can use this attribute to check whether two Pix accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.",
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
      identifier: "Stripepayment_method_details_pix",
      title: "payment_method_details_pix",
      description: "",
    }),
  );
export type Stripepayment_method_details_pix =
  typeof Stripepayment_method_details_pix.Type;
export const Stripepayment_method_details_promptpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Bill reference generated by PromptPay",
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
      identifier: "Stripepayment_method_details_promptpay",
      title: "payment_method_details_promptpay",
      description: "",
    }),
  );
export type Stripepayment_method_details_promptpay =
  typeof Stripepayment_method_details_promptpay.Type;
export const Stripepayment_method_details_samsung_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Samsung Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_samsung_pay",
      title: "payment_method_details_samsung_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_samsung_pay =
  typeof Stripepayment_method_details_samsung_pay.Type;
export const Stripepayment_method_details_satispay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Satispay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_satispay",
      title: "payment_method_details_satispay",
      description: "",
    }),
  );
export type Stripepayment_method_details_satispay =
  typeof Stripepayment_method_details_satispay.Type;
export const Stripepayment_method_details_scalapay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Scalapay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_scalapay",
      title: "payment_method_details_scalapay",
      description: "",
    }),
  );
export type Stripepayment_method_details_scalapay =
  typeof Stripepayment_method_details_scalapay.Type;
export const Stripepayment_method_details_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
              description: "Last four characters of the IBAN.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        mandate: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Find the ID of the mandate used for this payment under the [payment_method_details.sepa_debit.mandate](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-sepa_debit-mandate) property on the Charge. Use this mandate ID to [retrieve the Mandate](https://docs.stripe.com/api/mandates/retrieve).",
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
      identifier: "Stripepayment_method_details_sepa_debit",
      title: "payment_method_details_sepa_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_sepa_debit =
  typeof Stripepayment_method_details_sepa_debit.Type;
export const Stripepayment_method_details_sequra =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The SeQura transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_sequra",
      title: "payment_method_details_sequra",
      description: "",
    }),
  );
export type Stripepayment_method_details_sequra =
  typeof Stripepayment_method_details_sequra.Type;
export const Stripepayment_method_details_stripe_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_stripe_account",
      title: "payment_method_details_stripe_account",
      description: "",
    }),
  );
export type Stripepayment_method_details_stripe_account =
  typeof Stripepayment_method_details_stripe_account.Type;
export const Stripepayment_method_details_sunbit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Sunbit transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_sunbit",
      title: "payment_method_details_sunbit",
      description: "",
    }),
  );
export type Stripepayment_method_details_sunbit =
  typeof Stripepayment_method_details_sunbit.Type;
export const Stripepayment_method_details_swish =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies the payer's Swish account. You can use this attribute to check whether two Swish transactions were paid for by the same payer",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Payer bank reference number for the payment",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        verified_phone_last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The last four digits of the Swish account phone number",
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
      identifier: "Stripepayment_method_details_swish",
      title: "payment_method_details_swish",
      description: "",
    }),
  );
export type Stripepayment_method_details_swish =
  typeof Stripepayment_method_details_swish.Type;
export const Stripepayment_method_details_twint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.",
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
      identifier: "Stripepayment_method_details_twint",
      title: "payment_method_details_twint",
      description: "",
    }),
  );
export type Stripepayment_method_details_twint =
  typeof Stripepayment_method_details_twint.Type;
export const Stripepayment_method_details_upi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        vpa: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Customer's unique Virtual Payment Address.",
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
      identifier: "Stripepayment_method_details_upi",
      title: "payment_method_details_upi",
      description: "",
    }),
  );
export type Stripepayment_method_details_upi =
  typeof Stripepayment_method_details_upi.Type;
export const Stripepayment_method_details_wechat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_wechat",
      title: "payment_method_details_wechat",
      description: "",
    }),
  );
export type Stripepayment_method_details_wechat =
  typeof Stripepayment_method_details_wechat.Type;
export const Stripepayment_method_details_wechat_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular WeChat Pay account. You can use this attribute to check whether two WeChat accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Transaction ID of this particular WeChat Pay transaction.",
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
      identifier: "Stripepayment_method_details_wechat_pay",
      title: "payment_method_details_wechat_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_wechat_pay =
  typeof Stripepayment_method_details_wechat_pay.Type;
export const Stripepayment_method_details_wero =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_wero",
      title: "payment_method_details_wero",
      description: "",
    }),
  );
export type Stripepayment_method_details_wero =
  typeof Stripepayment_method_details_wero.Type;
export const Stripepayment_method_details_zip =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_zip",
      title: "payment_method_details_zip",
      description: "",
    }),
  );
export type Stripepayment_method_details_zip =
  typeof Stripepayment_method_details_zip.Type;
export const Stripepayment_method_details_card_present_offline =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        stored_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Time at which the payment was collected while offline",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("deferred").annotate({
              description:
                "The method used to process this payment method offline. Only deferred is allowed.",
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
      identifier: "Stripepayment_method_details_card_present_offline",
      title: "payment_method_details_card_present_offline",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_present_offline =
  typeof Stripepayment_method_details_card_present_offline.Type;
export const Stripepayment_method_details_card_checks =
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
      identifier: "Stripepayment_method_details_card_checks",
      title: "payment_method_details_card_checks",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_checks =
  typeof Stripepayment_method_details_card_checks.Type;
export const Stripepayment_method_details_card_network_token =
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
      identifier: "Stripepayment_method_details_card_network_token",
      title: "payment_method_details_card_network_token",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_network_token =
  typeof Stripepayment_method_details_card_network_token.Type;
export const Stripepayment_method_details_card_present_receipt =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("checking"),
            Schema.Literal("credit"),
            Schema.Literal("prepaid"),
            Schema.Literal("unknown"),
          ]).annotate({
            description: "The type of account being debited or credited",
          }),
        ),
        application_cryptogram: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Application Cryptogram, a unique value generated by the card to authenticate the transaction with issuers.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        application_preferred_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Application Identifier (AID) on the card used to determine which networks are eligible to process the transaction. Referenced from EMV tag 9F12, data encoded on the card's chip.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        authorization_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Identifier for this transaction.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        authorization_response_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "EMV tag 8A. A code returned by the card issuer.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        cardholder_verification_method: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Describes the method used by the cardholder to verify ownership of the card. One of the following: `approval`, `failure`, `none`, `offline_pin`, `offline_pin_and_signature`, `online_pin`, or `signature`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        dedicated_file_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Similar to the application_preferred_name, identifying the applications (AIDs) available on the card. Referenced from EMV tag 84.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        terminal_verification_results: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A 5-byte string that records the checks and validations that occur between the card and the terminal. These checks determine how the terminal processes the transaction and what risk tolerance is acceptable. Referenced from EMV Tag 95.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transaction_status_information: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An indication of which steps were completed during the card read process. Referenced from EMV Tag 9B.",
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
      identifier: "Stripepayment_method_details_card_present_receipt",
      title: "payment_method_details_card_present_receipt",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_present_receipt =
  typeof Stripepayment_method_details_card_present_receipt.Type;
export const Stripepayment_method_details_interac_present_receipt =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("checking"),
            Schema.Literal("savings"),
            Schema.Literal("unknown"),
          ]).annotate({
            description: "The type of account being debited or credited",
          }),
        ),
        application_cryptogram: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Application Cryptogram, a unique value generated by the card to authenticate the transaction with issuers.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        application_preferred_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Application Identifier (AID) on the card used to determine which networks are eligible to process the transaction. Referenced from EMV tag 9F12, data encoded on the card's chip.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        authorization_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Identifier for this transaction.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        authorization_response_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "EMV tag 8A. A code returned by the card issuer.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        cardholder_verification_method: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Describes the method used by the cardholder to verify ownership of the card. One of the following: `approval`, `failure`, `none`, `offline_pin`, `offline_pin_and_signature`, `online_pin`, or `signature`.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        dedicated_file_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Similar to the application_preferred_name, identifying the applications (AIDs) available on the card. Referenced from EMV tag 84.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        terminal_verification_results: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A 5-byte string that records the checks and validations that occur between the card and the terminal. These checks determine how the terminal processes the transaction and what risk tolerance is acceptable. Referenced from EMV Tag 95.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transaction_status_information: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An indication of which steps were completed during the card read process. Referenced from EMV Tag 9B.",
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
      identifier: "Stripepayment_method_details_interac_present_receipt",
      title: "payment_method_details_interac_present_receipt",
      description: "",
    }),
  );
export type Stripepayment_method_details_interac_present_receipt =
  typeof Stripepayment_method_details_interac_present_receipt.Type;
export const Stripepayment_method_details_payment_record_acss_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
              description: "Institution number of the bank account",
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
          }).check(Schema.isMaxCodePoints(5000)),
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
      identifier: "Stripepayment_method_details_payment_record_acss_debit",
      title: "payment_method_details_payment_record_acss_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_acss_debit =
  typeof Stripepayment_method_details_payment_record_acss_debit.Type;
export const Stripepayment_method_details_payment_record_affirm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        location: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the location that this reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the reader this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Affirm transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_affirm",
      title: "payment_method_details_payment_record_affirm",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_affirm =
  typeof Stripepayment_method_details_payment_record_affirm.Type;
export const Stripepayment_method_details_payment_record_afterpay_clearpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        order_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Afterpay order ID associated with this payment intent.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Order identifier shown to the merchant in Afterpay's online portal.",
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
        "Stripepayment_method_details_payment_record_afterpay_clearpay",
      title: "payment_method_details_payment_record_afterpay_clearpay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_afterpay_clearpay =
  typeof Stripepayment_method_details_payment_record_afterpay_clearpay.Type;
export const Stripepayment_method_details_payment_record_alipay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        buyer_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Transaction ID of this particular Alipay transaction.",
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
      identifier: "Stripepayment_method_details_payment_record_alipay",
      title: "payment_method_details_payment_record_alipay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_alipay =
  typeof Stripepayment_method_details_payment_record_alipay.Type;
export const Stripepayment_method_details_payment_record_au_becs_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_au_becs_debit",
      title: "payment_method_details_payment_record_au_becs_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_au_becs_debit =
  typeof Stripepayment_method_details_payment_record_au_becs_debit.Type;
export const Stripepayment_method_details_payment_record_bacs_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
        mandate: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "ID of the mandate used to make this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_bacs_debit",
      title: "payment_method_details_payment_record_bacs_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_bacs_debit =
  typeof Stripepayment_method_details_payment_record_bacs_debit.Type;
export const Stripepayment_method_details_payment_record_billie =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Billie transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_billie",
      title: "payment_method_details_payment_record_billie",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_billie =
  typeof Stripepayment_method_details_payment_record_billie.Type;
export const Stripepayment_method_details_payment_record_bizum =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Bizum transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_bizum",
      title: "payment_method_details_payment_record_bizum",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_bizum =
  typeof Stripepayment_method_details_payment_record_bizum.Type;
export const Stripepayment_method_details_payment_record_blik =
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
      identifier: "Stripepayment_method_details_payment_record_blik",
      title: "payment_method_details_payment_record_blik",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_blik =
  typeof Stripepayment_method_details_payment_record_blik.Type;
export const Stripepayment_method_details_payment_record_boleto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        tax_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The tax ID of the customer (CPF for individuals consumers or CNPJ for businesses consumers)",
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
      identifier: "Stripepayment_method_details_payment_record_boleto",
      title: "payment_method_details_payment_record_boleto",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_boleto =
  typeof Stripepayment_method_details_payment_record_boleto.Type;
export const Stripepayment_method_details_payment_record_cashapp =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A unique and immutable identifier of payments assigned by Cash App.",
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
      identifier: "Stripepayment_method_details_payment_record_cashapp",
      title: "payment_method_details_payment_record_cashapp",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_cashapp =
  typeof Stripepayment_method_details_payment_record_cashapp.Type;
export const Stripepayment_method_details_payment_record_eps =
  /* @__PURE__ */ initializeSchema(() =>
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
                "The customer's bank. Should be one of `arzte_und_apotheker_bank`, `austrian_anadi_bank_ag`, `bank_austria`, `bankhaus_carl_spangler`, `bankhaus_schelhammer_und_schattera_ag`, `bawag_psk_ag`, `bks_bank_ag`, `brull_kallmus_bank_ag`, `btv_vier_lander_bank`, `capital_bank_grawe_gruppe_ag`, `deutsche_bank_ag`, `dolomitenbank`, `easybank_ag`, `erste_bank_und_sparkassen`, `hypo_alpeadriabank_international_ag`, `hypo_noe_lb_fur_niederosterreich_u_wien`, `hypo_oberosterreich_salzburg_steiermark`, `hypo_tirol_bank_ag`, `hypo_vorarlberg_bank_ag`, `hypo_bank_burgenland_aktiengesellschaft`, `marchfelder_bank`, `oberbank_ag`, `raiffeisen_bankengruppe_osterreich`, `schoellerbank_ag`, `sparda_bank_wien`, `volksbank_gruppe`, `volkskreditbank_ag`, or `vr_bank_braunau`",
            }),
            Schema.Null,
          ]),
        ),
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by EPS directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. EPS rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_payment_record_eps",
      title: "payment_method_details_payment_record_eps",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_eps =
  typeof Stripepayment_method_details_payment_record_eps.Type;
export const Stripepayment_method_details_payment_record_giropay =
  /* @__PURE__ */ initializeSchema(() =>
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
              description: "Name of the bank associated with the bank account.",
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
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by Giropay directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. Giropay rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_payment_record_giropay",
      title: "payment_method_details_payment_record_giropay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_giropay =
  typeof Stripepayment_method_details_payment_record_giropay.Type;
export const Stripepayment_method_details_payment_record_kakao_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Kakao Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_kakao_pay",
      title: "payment_method_details_payment_record_kakao_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_kakao_pay =
  typeof Stripepayment_method_details_payment_record_kakao_pay.Type;
export const Stripepayment_method_details_payment_record_mb_way =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_payment_record_mb_way",
      title: "payment_method_details_payment_record_mb_way",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_mb_way =
  typeof Stripepayment_method_details_payment_record_mb_way.Type;
export const Stripepayment_method_details_payment_record_momo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular MoMo account. You can use this attribute to check whether two MoMo accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the multi-use Mandate created by, or used to make, this MoMo payment.",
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
      identifier: "Stripepayment_method_details_payment_record_momo",
      title: "payment_method_details_payment_record_momo",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_momo =
  typeof Stripepayment_method_details_payment_record_momo.Type;
export const Stripepayment_method_details_payment_record_multibanco =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        entity: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Entity number associated with this Multibanco payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Reference number associated with this Multibanco payment.",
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
      identifier: "Stripepayment_method_details_payment_record_multibanco",
      title: "payment_method_details_payment_record_multibanco",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_multibanco =
  typeof Stripepayment_method_details_payment_record_multibanco.Type;
export const Stripepayment_method_details_payment_record_naver_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Naver Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_naver_pay",
      title: "payment_method_details_payment_record_naver_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_naver_pay =
  typeof Stripepayment_method_details_payment_record_naver_pay.Type;
export const Stripepayment_method_details_payment_record_nz_bank_account =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The name on the bank account. Only present if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod's billing details.",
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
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
      identifier: "Stripepayment_method_details_payment_record_nz_bank_account",
      title: "payment_method_details_payment_record_nz_bank_account",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_nz_bank_account =
  typeof Stripepayment_method_details_payment_record_nz_bank_account.Type;
export const Stripepayment_method_details_payment_record_oxxo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "OXXO reference number",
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
      identifier: "Stripepayment_method_details_payment_record_oxxo",
      title: "payment_method_details_payment_record_oxxo",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_oxxo =
  typeof Stripepayment_method_details_payment_record_oxxo.Type;
export const Stripepayment_method_details_payment_record_p24 =
  /* @__PURE__ */ initializeSchema(() =>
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
            ]).annotate({
              description:
                "The customer's bank. Can be one of `ing`, `citi_handlowy`, `tmobile_usbugi_bankowe`, `plus_bank`, `etransfer_pocztowy24`, `banki_spbdzielcze`, `bank_nowy_bfg_sa`, `getin_bank`, `velobank`, `blik`, `noble_pay`, `ideabank`, `envelobank`, `santander_przelew24`, `nest_przelew`, `mbank_mtransfer`, `inteligo`, `pbac_z_ipko`, `bnp_paribas`, `credit_agricole`, `toyota_bank`, `bank_pekao_sa`, `volkswagen_bank`, `bank_millennium`, `alior_bank`, or `boz`.",
            }),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Unique reference for this Przelewy24 payment.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        verified_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Owner's verified full name. Values are verified or provided by Przelewy24 directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. Przelewy24 rarely provides this information so the attribute is usually empty.",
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
      identifier: "Stripepayment_method_details_payment_record_p24",
      title: "payment_method_details_payment_record_p24",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_p24 =
  typeof Stripepayment_method_details_payment_record_p24.Type;
export const Stripepayment_method_details_payment_record_pay_by_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_payment_record_pay_by_bank",
      title: "payment_method_details_payment_record_pay_by_bank",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_pay_by_bank =
  typeof Stripepayment_method_details_payment_record_pay_by_bank.Type;
export const Stripepayment_method_details_payment_record_payco =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Payco transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_payco",
      title: "payment_method_details_payment_record_payco",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_payco =
  typeof Stripepayment_method_details_payment_record_payco.Type;
export const Stripepayment_method_details_payment_record_paynow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Reference number associated with this PayNow payment",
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
      identifier: "Stripepayment_method_details_payment_record_paynow",
      title: "payment_method_details_payment_record_paynow",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_paynow =
  typeof Stripepayment_method_details_payment_record_paynow.Type;
export const Stripepayment_method_details_payment_record_paypay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Uniquely identifies this particular PayPay account. You can use this attribute to check whether two PayPay accounts are the same.",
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
      identifier: "Stripepayment_method_details_payment_record_paypay",
      title: "payment_method_details_payment_record_paypay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_paypay =
  typeof Stripepayment_method_details_payment_record_paypay.Type;
export const Stripepayment_method_details_payment_record_payto =
  /* @__PURE__ */ initializeSchema(() =>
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
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description: "ID of the mandate used to make this payment.",
          }).check(Schema.isMaxCodePoints(5000)),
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
      identifier: "Stripepayment_method_details_payment_record_payto",
      title: "payment_method_details_payment_record_payto",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_payto =
  typeof Stripepayment_method_details_payment_record_payto.Type;
export const Stripepayment_method_details_payment_record_pix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Unique transaction id generated by BCB",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.",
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
      identifier: "Stripepayment_method_details_payment_record_pix",
      title: "payment_method_details_payment_record_pix",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_pix =
  typeof Stripepayment_method_details_payment_record_pix.Type;
export const Stripepayment_method_details_payment_record_promptpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Bill reference generated by PromptPay",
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
      identifier: "Stripepayment_method_details_payment_record_promptpay",
      title: "payment_method_details_payment_record_promptpay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_promptpay =
  typeof Stripepayment_method_details_payment_record_promptpay.Type;
export const Stripepayment_method_details_payment_record_samsung_pay =
  /* @__PURE__ */ initializeSchema(() =>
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
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Samsung Pay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_samsung_pay",
      title: "payment_method_details_payment_record_samsung_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_samsung_pay =
  typeof Stripepayment_method_details_payment_record_samsung_pay.Type;
export const Stripepayment_method_details_payment_record_satispay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Satispay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_satispay",
      title: "payment_method_details_payment_record_satispay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_satispay =
  typeof Stripepayment_method_details_payment_record_satispay.Type;
export const Stripepayment_method_details_payment_record_scalapay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Scalapay transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_scalapay",
      title: "payment_method_details_payment_record_scalapay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_scalapay =
  typeof Stripepayment_method_details_payment_record_scalapay.Type;
export const Stripepayment_method_details_payment_record_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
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
        expected_debit_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
          }).check(Schema.isMaxCodePoints(5000)),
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
              description: "Last four characters of the IBAN.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        mandate: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Find the ID of the mandate used for this payment under the [payment_method_details.sepa_debit.mandate](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-sepa_debit-mandate) property on the Charge. Use this mandate ID to [retrieve the Mandate](https://docs.stripe.com/api/mandates/retrieve).",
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
      identifier: "Stripepayment_method_details_payment_record_sepa_debit",
      title: "payment_method_details_payment_record_sepa_debit",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_sepa_debit =
  typeof Stripepayment_method_details_payment_record_sepa_debit.Type;
export const Stripepayment_method_details_payment_record_sequra =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The SeQura transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_sequra",
      title: "payment_method_details_payment_record_sequra",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_sequra =
  typeof Stripepayment_method_details_payment_record_sequra.Type;
export const Stripepayment_method_details_payment_record_sunbit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The Sunbit transaction ID associated with this payment.",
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
      identifier: "Stripepayment_method_details_payment_record_sunbit",
      title: "payment_method_details_payment_record_sunbit",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_sunbit =
  typeof Stripepayment_method_details_payment_record_sunbit.Type;
export const Stripepayment_method_details_payment_record_swish =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies the payer's Swish account. You can use this attribute to check whether two Swish transactions were paid for by the same payer",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        payment_reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Payer bank reference number for the payment",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        verified_phone_last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The last four digits of the Swish account phone number",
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
      identifier: "Stripepayment_method_details_payment_record_swish",
      title: "payment_method_details_payment_record_swish",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_swish =
  typeof Stripepayment_method_details_payment_record_swish.Type;
export const Stripepayment_method_details_payment_record_twint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        mandate: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.",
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
      identifier: "Stripepayment_method_details_payment_record_twint",
      title: "payment_method_details_payment_record_twint",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_twint =
  typeof Stripepayment_method_details_payment_record_twint.Type;
export const Stripepayment_method_details_payment_record_upi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        vpa: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "Customer's unique Virtual Payment Address.",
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
      identifier: "Stripepayment_method_details_payment_record_upi",
      title: "payment_method_details_payment_record_upi",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_upi =
  typeof Stripepayment_method_details_payment_record_upi.Type;
export const Stripepayment_method_details_payment_record_wechat_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Uniquely identifies this particular WeChat Pay account. You can use this attribute to check whether two WeChat accounts are the same.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        location: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reader: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        transaction_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Transaction ID of this particular WeChat Pay transaction.",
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
      identifier: "Stripepayment_method_details_payment_record_wechat_pay",
      title: "payment_method_details_payment_record_wechat_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_wechat_pay =
  typeof Stripepayment_method_details_payment_record_wechat_pay.Type;
export const Stripepayment_method_details_payment_record_wero =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_payment_record_wero",
      title: "payment_method_details_payment_record_wero",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_wero =
  typeof Stripepayment_method_details_payment_record_wero.Type;
export const Stripepayment_method_details_payment_record_zip =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_payment_record_zip",
      title: "payment_method_details_payment_record_zip",
      description: "",
    }),
  );
export type Stripepayment_method_details_payment_record_zip =
  typeof Stripepayment_method_details_payment_record_zip.Type;
export const Stripepayment_method_details_passthrough_card =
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
      identifier: "Stripepayment_method_details_passthrough_card",
      title: "payment_method_details_passthrough_card",
      description: "",
    }),
  );
export type Stripepayment_method_details_passthrough_card =
  typeof Stripepayment_method_details_passthrough_card.Type;
export const Stripepayment_method_details_card_installments_plan =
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
                "For `fixed_count` installment plans, this is the interval between installment payments your customer will make to their credit card.\nOne of `month`.",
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
            "Type of installment plan, one of `fixed_count`, `bonus`, or `revolving`.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripepayment_method_details_card_installments_plan",
      title: "payment_method_details_card_installments_plan",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_installments_plan =
  typeof Stripepayment_method_details_card_installments_plan.Type;
export const Stripepayment_method_details_card_wallet_amex_express_checkout =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier:
        "Stripepayment_method_details_card_wallet_amex_express_checkout",
      title: "payment_method_details_card_wallet_amex_express_checkout",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_wallet_amex_express_checkout =
  typeof Stripepayment_method_details_card_wallet_amex_express_checkout.Type;
export const Stripepayment_method_details_card_wallet_apple_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_card_wallet_apple_pay",
      title: "payment_method_details_card_wallet_apple_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_wallet_apple_pay =
  typeof Stripepayment_method_details_card_wallet_apple_pay.Type;
export const Stripepayment_method_details_card_wallet_google_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_card_wallet_google_pay",
      title: "payment_method_details_card_wallet_google_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_wallet_google_pay =
  typeof Stripepayment_method_details_card_wallet_google_pay.Type;
export const Stripepayment_method_details_card_wallet_samsung_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_details_card_wallet_samsung_pay",
      title: "payment_method_details_card_wallet_samsung_pay",
      description: "",
    }),
  );
export type Stripepayment_method_details_card_wallet_samsung_pay =
  typeof Stripepayment_method_details_card_wallet_samsung_pay.Type;
export const Stripepayment_method_details_card_wallet_masterpass: Schema.Codec<Stripepayment_method_details_card_wallet_masterpass> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_wallet_masterpass> =>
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
        identifier: "Stripepayment_method_details_card_wallet_masterpass",
        title: "payment_method_details_card_wallet_masterpass",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_wallet_masterpass = {
  readonly billing_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly shipping_address?: Stripeaddress | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card_wallet_visa_checkout: Schema.Codec<Stripepayment_method_details_card_wallet_visa_checkout> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_wallet_visa_checkout> =>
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
        identifier: "Stripepayment_method_details_card_wallet_visa_checkout",
        title: "payment_method_details_card_wallet_visa_checkout",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_wallet_visa_checkout = {
  readonly billing_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly shipping_address?: Stripeaddress | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_alma: Schema.Codec<Stripepayment_method_details_alma> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_alma> =>
      Schema.StructWithRest(
        Schema.Struct({
          installments: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_alma_details_resource_installments,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Alma transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_alma",
        title: "payment_method_details_alma",
        description: "",
      }),
  );
export type Stripepayment_method_details_alma = {
  readonly installments?: Stripepayment_flows_private_payment_methods_alma_details_resource_installments;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_link_funding_source_card: Schema.Codec<Stripepayment_method_details_link_funding_source_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_link_funding_source_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_authorized: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The authorized amount.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          authorization_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Authorization code on the charge.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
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
              Schema.Union([Stripepayment_method_details_card_checks]).annotate(
                {
                  description:
                    "Check results by Card networks on Card address and CVC at time of payment.",
                },
              ),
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
          electronic_commerce_indicator: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Electronic Commerce Indicator (ECI) returned by the card network in the authorization response. Indicates the level of authentication used. Only populated for Visa and Mastercard transactions. This is the network's final ECI and can differ from the request value. An authenticated ECI alone doesn't determine liability shift.",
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
          network_token: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_network_token,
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
          three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripethree_d_secure_details_charge]).annotate({
                description:
                  "Populated if this transaction used 3D Secure authentication.",
              }),
              Schema.Null,
            ]),
          ),
          transaction_link_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Transaction Link ID (TLID) is a unique identifier for a transaction. This is used by some card networks, such as Mastercard, for transaction linking, in addition to Network Transaction IDs. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(22)),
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
        identifier: "Stripepayment_method_details_link_funding_source_card",
        title: "payment_method_details_link_funding_source_card",
        description: "",
      }),
  );
export type Stripepayment_method_details_link_funding_source_card = {
  readonly amount_authorized?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly authorization_code?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly checks?:
    | Stripepayment_method_details_card_checks
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly electronic_commerce_indicator?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network_token?:
    | Stripepayment_method_details_card_network_token
    | typeof Schema.Null.Type;
  readonly network_transaction_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly regulated_status?:
    | ("regulated" | "unregulated")
    | typeof Schema.Null.Type;
  readonly three_d_secure?:
    | Stripethree_d_secure_details_charge
    | typeof Schema.Null.Type;
  readonly transaction_link_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card_present: Schema.Codec<Stripepayment_method_details_card_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_present> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_authorized: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The authorized amount",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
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
          capture_before: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "When using manual capture, a future timestamp after which the charge will be automatically refunded if uncaptured.",
              format: "unix-time",
            }).check(Schema.isInt()),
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
          emv_auth_data: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Authorization response cryptogram.",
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
          generated_card: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          incremental_authorization_supported: Schema.Boolean.annotate({
            description:
              "Whether this [PaymentIntent](https://docs.stripe.com/api/payment_intents) is eligible for incremental authorizations. Request support using [request_incremental_authorization_support](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-payment_method_options-card_present-request_incremental_authorization_support).",
          }),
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
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
            }).check(Schema.isMaxCodePoints(5000)),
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
          network_transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(5000)),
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
          overcapture_supported: Schema.Boolean.annotate({
            description:
              "Defines whether the authorized amount can be over-captured or not",
          }),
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
          reader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          receipt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_present_receipt,
              ]).annotate({
                description:
                  "A collection of fields required to be displayed on receipts. Only required for EMV transactions.",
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
        identifier: "Stripepayment_method_details_card_present",
        title: "payment_method_details_card_present",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_present = {
  readonly amount_authorized?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly brand_product?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly capture_before?: typeof Schema.Number.Type;
  readonly cardholder_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly emv_auth_data?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_card?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly incremental_authorization_supported: typeof Schema.Boolean.Type;
  readonly issuer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly location?: typeof Schema.String.Type;
  readonly network?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network_transaction_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly offline?:
    | Stripepayment_method_details_card_present_offline
    | typeof Schema.Null.Type;
  readonly overcapture_supported: typeof Schema.Boolean.Type;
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
  readonly reader?: typeof Schema.String.Type;
  readonly receipt?:
    | Stripepayment_method_details_card_present_receipt
    | typeof Schema.Null.Type;
  readonly wallet?: Stripepayment_flows_private_payment_methods_card_present_common_wallet;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_interac_present: Schema.Codec<Stripepayment_method_details_interac_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_interac_present> =>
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
          emv_auth_data: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Authorization response cryptogram.",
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
          generated_card: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.",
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
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
            }).check(Schema.isMaxCodePoints(5000)),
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
          network_transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(5000)),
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
          reader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          receipt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_interac_present_receipt,
              ]).annotate({
                description:
                  "A collection of fields required to be displayed on receipts. Only required for EMV transactions.",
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
        identifier: "Stripepayment_method_details_interac_present",
        title: "payment_method_details_interac_present",
        description: "",
      }),
  );
export type Stripepayment_method_details_interac_present = {
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly cardholder_name?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly emv_auth_data?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_card?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly location?: typeof Schema.String.Type;
  readonly network?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network_transaction_id?:
    | typeof Schema.String.Type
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
  readonly reader?: typeof Schema.String.Type;
  readonly receipt?:
    | Stripepayment_method_details_interac_present_receipt
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_konbini: Schema.Codec<Stripepayment_method_details_konbini> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_konbini> =>
      Schema.StructWithRest(
        Schema.Struct({
          store: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_flows_private_payment_methods_konbini_details_resource_store,
              ]).annotate({
                description:
                  "If the payment succeeded, this contains the details of the convenience store where the payment was completed.",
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
        identifier: "Stripepayment_method_details_konbini",
        title: "payment_method_details_konbini",
        description: "",
      }),
  );
export type Stripepayment_method_details_konbini = {
  readonly store?:
    | Stripepayment_flows_private_payment_methods_konbini_details_resource_store
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_mobilepay: Schema.Codec<Stripepayment_method_details_mobilepay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_mobilepay> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinternal_card]).annotate({
                description: "Internal card details",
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
        identifier: "Stripepayment_method_details_mobilepay",
        title: "payment_method_details_mobilepay",
        description: "",
      }),
  );
export type Stripepayment_method_details_mobilepay = {
  readonly card?: Stripeinternal_card | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_paypal: Schema.Codec<Stripepayment_method_details_paypal> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_paypal> =>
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
          payer_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's full name. Values provided by PayPal directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          seller_protection: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepaypal_seller_protection]).annotate({
                description:
                  "The level of protection offered as defined by PayPal Seller Protection for Merchants, for this transaction.",
              }),
              Schema.Null,
            ]),
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique ID generated by PayPal for this transaction.",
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
        identifier: "Stripepayment_method_details_paypal",
        title: "payment_method_details_paypal",
        description: "",
      }),
  );
export type Stripepayment_method_details_paypal = {
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly payer_email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly payer_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly payer_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly seller_protection?:
    | Stripepaypal_seller_protection
    | typeof Schema.Null.Type;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card_installments: Schema.Codec<Stripepayment_method_details_card_installments> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_installments> =>
      Schema.StructWithRest(
        Schema.Struct({
          plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_installments_plan,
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
        identifier: "Stripepayment_method_details_card_installments",
        title: "payment_method_details_card_installments",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_installments = {
  readonly plan?:
    | Stripepayment_method_details_card_installments_plan
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_alma: Schema.Codec<Stripepayment_method_details_payment_record_alma> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_alma> =>
      Schema.StructWithRest(
        Schema.Struct({
          installments: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Alma transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_payment_record_alma",
        title: "payment_method_details_payment_record_alma",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_alma = {
  readonly installments?: Stripepayments_primitives_payment_records_resource_payment_method_alma_details_resource_installments;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_konbini: Schema.Codec<Stripepayment_method_details_payment_record_konbini> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_konbini> =>
      Schema.StructWithRest(
        Schema.Struct({
          store: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store,
              ]).annotate({
                description:
                  "If the payment succeeded, this contains the details of the convenience store where the payment was completed.",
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
        identifier: "Stripepayment_method_details_payment_record_konbini",
        title: "payment_method_details_payment_record_konbini",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_konbini = {
  readonly store?:
    | Stripepayments_primitives_payment_records_resource_payment_method_konbini_details_resource_store
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_mobilepay: Schema.Codec<Stripepayment_method_details_payment_record_mobilepay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_mobilepay> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card,
              ]).annotate({ description: "Internal card details" }),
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
        identifier: "Stripepayment_method_details_payment_record_mobilepay",
        title: "payment_method_details_payment_record_mobilepay",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_mobilepay = {
  readonly card?:
    | Stripepayments_primitives_payment_records_resource_payment_method_mobilepay_details_resource_card
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_link_funding_source: Schema.Codec<Stripepayment_method_details_link_funding_source> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_link_funding_source> =>
      Schema.StructWithRest(
        Schema.Struct({
          card: Stripepayment_method_details_link_funding_source_card,
          type: Schema.Literal("card").annotate({
            description:
              "The type of funding source used for this Link payment.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_details_link_funding_source",
        title: "payment_method_details_link_funding_source",
        description: "",
      }),
  );
export type Stripepayment_method_details_link_funding_source = {
  readonly card: Stripepayment_method_details_link_funding_source_card;
  readonly type: "card";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_amazon_pay: Schema.Codec<Stripepayment_method_details_amazon_pay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_amazon_pay> =>
      Schema.StructWithRest(
        Schema.Struct({
          funding: Schema.optionalKey(
            Stripeamazon_pay_underlying_payment_method_funding_details,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Amazon Pay transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_amazon_pay",
        title: "payment_method_details_amazon_pay",
        description: "",
      }),
  );
export type Stripepayment_method_details_amazon_pay = {
  readonly funding?: Stripeamazon_pay_underlying_payment_method_funding_details;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_revolut_pay: Schema.Codec<Stripepayment_method_details_revolut_pay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_revolut_pay> =>
      Schema.StructWithRest(
        Schema.Struct({
          funding: Schema.optionalKey(
            Striperevolut_pay_underlying_payment_method_funding_details,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Revolut Pay transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_revolut_pay",
        title: "payment_method_details_revolut_pay",
        description: "",
      }),
  );
export type Stripepayment_method_details_revolut_pay = {
  readonly funding?: Striperevolut_pay_underlying_payment_method_funding_details;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_klarna: Schema.Codec<Stripepayment_method_details_klarna> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_klarna> =>
      Schema.StructWithRest(
        Schema.Struct({
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          payer_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeklarna_payer_details]).annotate({
                description: "The payer details for this transaction.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_category: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Klarna payment method used for this transaction.\nCan be one of `pay_later`, `pay_now`, `pay_with_financing`, or `pay_in_installments`",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_locale: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Preferred language of the Klarna authorization page that the customer is redirected to.\nCan be one of `de-AT`, `en-AT`, `nl-BE`, `fr-BE`, `en-BE`, `de-DE`, `en-DE`, `da-DK`, `en-DK`, `es-ES`, `en-ES`, `fi-FI`, `sv-FI`, `en-FI`, `en-GB`, `en-IE`, `it-IT`, `en-IT`, `nl-NL`, `en-NL`, `nb-NO`, `en-NO`, `sv-SE`, `en-SE`, `en-US`, `es-US`, `fr-FR`, `en-FR`, `cs-CZ`, `en-CZ`, `ro-RO`, `en-RO`, `el-GR`, `en-GR`, `en-AU`, `en-NZ`, `en-CA`, `fr-CA`, `pl-PL`, `en-PL`, `pt-PT`, `en-PT`, `de-CH`, `fr-CH`, `it-CH`, or `en-CH`",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          reader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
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
        identifier: "Stripepayment_method_details_klarna",
        title: "payment_method_details_klarna",
        description: "",
      }),
  );
export type Stripepayment_method_details_klarna = {
  readonly location?: typeof Schema.String.Type;
  readonly payer_details?: Stripeklarna_payer_details | typeof Schema.Null.Type;
  readonly payment_method_category?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly preferred_locale?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly reader?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_amazon_pay: Schema.Codec<Stripepayment_method_details_payment_record_amazon_pay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_amazon_pay> =>
      Schema.StructWithRest(
        Schema.Struct({
          funding: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Amazon Pay transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_payment_record_amazon_pay",
        title: "payment_method_details_payment_record_amazon_pay",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_amazon_pay = {
  readonly funding?: Stripepayments_primitives_payment_records_resource_payment_method_amazon_pay_details_resource_funding;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_klarna: Schema.Codec<Stripepayment_method_details_payment_record_klarna> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_klarna> =>
      Schema.StructWithRest(
        Schema.Struct({
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          payer_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details,
              ]).annotate({
                description: "The payer details for this transaction.",
              }),
              Schema.Null,
            ]),
          ),
          payment_method_category: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Klarna payment method used for this transaction. Can be one of `pay_later`, `pay_now`, `pay_with_financing`, or `pay_in_installments`",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_locale: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Preferred language of the Klarna authorization page that the customer is redirected to. Can be one of `de-AT`, `en-AT`, `nl-BE`, `fr-BE`, `en-BE`, `de-DE`, `en-DE`, `da-DK`, `en-DK`, `es-ES`, `en-ES`, `fi-FI`, `sv-FI`, `en-FI`, `en-GB`, `en-IE`, `it-IT`, `en-IT`, `nl-NL`, `en-NL`, `nb-NO`, `en-NO`, `sv-SE`, `en-SE`, `en-US`, `es-US`, `fr-FR`, `en-FR`, `cs-CZ`, `en-CZ`, `ro-RO`, `en-RO`, `el-GR`, `en-GR`, `en-AU`, `en-NZ`, `en-CA`, `fr-CA`, `pl-PL`, `en-PL`, `pt-PT`, `en-PT`, `de-CH`, `fr-CH`, `it-CH`, or `en-CH`",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          reader: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.",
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
        identifier: "Stripepayment_method_details_payment_record_klarna",
        title: "payment_method_details_payment_record_klarna",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_klarna = {
  readonly location?: typeof Schema.String.Type;
  readonly payer_details?:
    | Stripepayments_primitives_payment_records_resource_payment_method_klarna_details_resource_payer_details
    | typeof Schema.Null.Type;
  readonly payment_method_category?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly preferred_locale?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly reader?: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_revolut_pay: Schema.Codec<Stripepayment_method_details_payment_record_revolut_pay> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_revolut_pay> =>
      Schema.StructWithRest(
        Schema.Struct({
          funding: Schema.optionalKey(
            Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding,
          ),
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Revolut Pay transaction ID associated with this payment.",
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
        identifier: "Stripepayment_method_details_payment_record_revolut_pay",
        title: "payment_method_details_payment_record_revolut_pay",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_revolut_pay = {
  readonly funding?: Stripepayments_primitives_payment_records_resource_payment_method_revolut_pay_details_resource_funding;
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_link: Schema.Codec<Stripepayment_method_details_link> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_link> =>
      Schema.StructWithRest(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the funding source country beneath the Link payment.\nYou could use this attribute to get a sense of international fees.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          funding_source_group: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [funding source group code](https://docs.stripe.com/payments/link/link-payment-methods) applied to this Link payment at confirmation time.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          funding_sources: Schema.optionalKey(
            Schema.Array(
              Stripepayment_method_details_link_funding_source,
            ).annotate({
              description:
                "Details about the funding sources used for this Link payment.",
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
        identifier: "Stripepayment_method_details_link",
        title: "payment_method_details_link",
        description: "",
      }),
  );
export type Stripepayment_method_details_link = {
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding_source_group?: typeof Schema.String.Type;
  readonly funding_sources?: ReadonlyArray<Stripepayment_method_details_link_funding_source>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card_wallet_link: Schema.Codec<Stripepayment_method_details_card_wallet_link> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_wallet_link> =>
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
          funding_sources: Schema.optionalKey(
            Schema.Array(
              Stripepayment_method_details_link_funding_source,
            ).annotate({
              description:
                "Details about the funding sources used for this Link payment.",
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
        identifier: "Stripepayment_method_details_card_wallet_link",
        title: "payment_method_details_card_wallet_link",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_wallet_link = {
  readonly funding_source_group?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly funding_sources?: ReadonlyArray<Stripepayment_method_details_link_funding_source>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_link: Schema.Codec<Stripepayment_method_details_payment_record_link> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_link> =>
      Schema.StructWithRest(
        Schema.Struct({
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the funding source country beneath the Link payment. You could use this attribute to get a sense of international fees.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          funding_source_group: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [funding source group code](https://docs.stripe.com/payments/link/link-payment-methods) applied to this Link payment at confirmation time.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          funding_sources: Schema.optionalKey(
            Schema.Array(
              Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources,
            ).annotate({
              description:
                "The underlying funding sources used to fund the Link payment.",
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
        identifier: "Stripepayment_method_details_payment_record_link",
        title: "payment_method_details_payment_record_link",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_link = {
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding_source_group?: typeof Schema.String.Type;
  readonly funding_sources?: ReadonlyArray<Stripepayments_primitives_payment_records_api_resource_payment_method_link_details_resource_funding_sources>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card_wallet: Schema.Codec<Stripepayment_method_details_card_wallet> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card_wallet> =>
      Schema.StructWithRest(
        Schema.Struct({
          amex_express_checkout: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_amex_express_checkout,
          ),
          apple_pay: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_apple_pay,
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
            Stripepayment_method_details_card_wallet_google_pay,
          ),
          link: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_link,
          ),
          masterpass: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_masterpass,
          ),
          samsung_pay: Schema.optionalKey(
            Stripepayment_method_details_card_wallet_samsung_pay,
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
            Stripepayment_method_details_card_wallet_visa_checkout,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_details_card_wallet",
        title: "payment_method_details_card_wallet",
        description: "",
      }),
  );
export type Stripepayment_method_details_card_wallet = {
  readonly amex_express_checkout?: Stripepayment_method_details_card_wallet_amex_express_checkout;
  readonly apple_pay?: Stripepayment_method_details_card_wallet_apple_pay;
  readonly dynamic_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly google_pay?: Stripepayment_method_details_card_wallet_google_pay;
  readonly link?: Stripepayment_method_details_card_wallet_link;
  readonly masterpass?: Stripepayment_method_details_card_wallet_masterpass;
  readonly samsung_pay?: Stripepayment_method_details_card_wallet_samsung_pay;
  readonly type:
    | "amex_express_checkout"
    | "apple_pay"
    | "google_pay"
    | "link"
    | "masterpass"
    | "samsung_pay"
    | "visa_checkout";
  readonly visa_checkout?: Stripepayment_method_details_card_wallet_visa_checkout;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_bancontact: Schema.Codec<Stripepayment_method_details_bancontact> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_bancontact> =>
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
        identifier: "Stripepayment_method_details_bancontact",
        title: "payment_method_details_bancontact",
        description: "",
      }),
  );
export type Stripepayment_method_details_bancontact = {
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
export const Stripepayment_method_details_ideal: Schema.Codec<Stripepayment_method_details_ideal> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_ideal> =>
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Unique transaction ID generated by iDEAL.",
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
        identifier: "Stripepayment_method_details_ideal",
        title: "payment_method_details_ideal",
        description: "",
      }),
  );
export type Stripepayment_method_details_ideal = {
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
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_sofort: Schema.Codec<Stripepayment_method_details_sofort> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_sofort> =>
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
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the country the bank account is located in.",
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                Schema.Literal("es"),
                Schema.Literal("fr"),
                Schema.Literal("it"),
                Schema.Literal("nl"),
                Schema.Literal("pl"),
              ]).annotate({
                description:
                  "Preferred language of the SOFORT authorization page that the customer is redirected to.\nCan be one of `de`, `en`, `es`, `fr`, `it`, `nl`, or `pl`",
              }),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by SOFORT directly\n(if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_details_sofort",
        title: "payment_method_details_sofort",
        description: "",
      }),
  );
export type Stripepayment_method_details_sofort = {
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bic?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_sepa_debit?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly iban_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_language?:
    | ("de" | "en" | "es" | "fr" | "it" | "nl" | "pl")
    | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_us_bank_account: Schema.Codec<Stripepayment_method_details_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_us_bank_account> =>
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
                description:
                  "Name of the bank associated with the bank account.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          expected_debit_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
            }).check(Schema.isMaxCodePoints(5000)),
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
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripemandate,
            ]).annotate({
              description: "ID of the mandate used to make this payment.",
            }),
          ),
          payment_reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Reference number to locate ACH payments with customer's bank.",
              }).check(Schema.isMaxCodePoints(5000)),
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
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_details_us_bank_account",
        title: "payment_method_details_us_bank_account",
        description: "",
      }),
  );
export type Stripepayment_method_details_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly expected_debit_date?: typeof Schema.String.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?: typeof Schema.String.Type | Stripemandate;
  readonly payment_reference?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_bancontact: Schema.Codec<Stripepayment_method_details_payment_record_bancontact> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_bancontact> =>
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "Preferred language of the Bancontact authorization page that the customer is redirected to. Can be one of `en`, `de`, `fr`, or `nl`",
              }),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by Bancontact directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_details_payment_record_bancontact",
        title: "payment_method_details_payment_record_bancontact",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_bancontact = {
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
export const Stripepayment_method_details_payment_record_ideal: Schema.Codec<Stripepayment_method_details_payment_record_ideal> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_ideal> =>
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
          transaction_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Unique transaction ID generated by iDEAL.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by iDEAL directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_details_payment_record_ideal",
        title: "payment_method_details_payment_record_ideal",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_ideal = {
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
  readonly transaction_id?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_sofort: Schema.Codec<Stripepayment_method_details_payment_record_sofort> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_sofort> =>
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
          country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Two-letter ISO code representing the country the bank account is located in.",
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
                  "The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                  "The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.",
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
                Schema.Literal("es"),
                Schema.Literal("fr"),
                Schema.Literal("it"),
                Schema.Literal("nl"),
                Schema.Literal("pl"),
              ]).annotate({
                description:
                  "Preferred language of the SOFORT authorization page that the customer is redirected to. Can be one of `de`, `en`, `es`, `fr`, `it`, `nl`, or `pl`",
              }),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Owner's verified full name. Values are verified or provided by SOFORT directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripepayment_method_details_payment_record_sofort",
        title: "payment_method_details_payment_record_sofort",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_sofort = {
  readonly bank_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly bic?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly generated_sepa_debit?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly generated_sepa_debit_mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly iban_last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_language?:
    | ("de" | "en" | "es" | "fr" | "it" | "nl" | "pl")
    | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_payment_record_us_bank_account: Schema.Codec<Stripepayment_method_details_payment_record_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_payment_record_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_holder_type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]).annotate({
                description:
                  "The type of entity that holds the account. This can be either 'individual' or 'company'.",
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
                  "The type of the bank account. This can be either 'checking' or 'savings'.",
              }),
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
          expected_debit_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.",
            }).check(Schema.isMaxCodePoints(5000)),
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
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripemandate,
            ]).annotate({
              description: "ID of the mandate used to make this payment.",
            }),
          ),
          payment_reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The ACH payment reference for this transaction.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          routing_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The routing number for the bank account.",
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
          "Stripepayment_method_details_payment_record_us_bank_account",
        title: "payment_method_details_payment_record_us_bank_account",
        description: "",
      }),
  );
export type Stripepayment_method_details_payment_record_us_bank_account = {
  readonly account_holder_type?:
    | ("company" | "individual")
    | typeof Schema.Null.Type;
  readonly account_type?: ("checking" | "savings") | typeof Schema.Null.Type;
  readonly bank_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly expected_debit_date?: typeof Schema.String.Type;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?: typeof Schema.String.Type | Stripemandate;
  readonly payment_reference?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly routing_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details_card: Schema.Codec<Stripepayment_method_details_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_authorized: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The authorized amount.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          authorization_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Authorization code on the charge.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          brand: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.",
              }).check(Schema.isMaxCodePoints(5000)),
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
              Schema.Union([Stripepayment_method_details_card_checks]).annotate(
                {
                  description:
                    "Check results by Card networks on Card address and CVC at time of payment.",
                },
              ),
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
          electronic_commerce_indicator: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The Electronic Commerce Indicator (ECI) returned by the card network in the authorization response. Indicates the level of authentication used. Only populated for Visa and Mastercard transactions. This is the network's final ECI and can differ from the request value. An authenticated ECI alone doesn't determine liability shift.",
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
          extended_authorization: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization,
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
          incremental_authorization: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization,
          ),
          installments: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_installments,
              ]).annotate({
                description:
                  "Installment details for this payment.\n\nFor more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).",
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
          mandate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripemandate,
              ]).annotate({
                description:
                  "ID of the mandate used to make this payment or created by it.",
              }),
              Schema.Null,
            ]),
          ),
          multicapture: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture,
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
          network_token: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_network_token,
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
          overcapture: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture,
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
          setup_credential_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("installment"),
              Schema.Literal("recurring"),
              Schema.Literal("unscheduled"),
            ]).annotate({
              description:
                "The payment_method_options.card.setup_credential_usage value that was passed when setup_future_usage was present at confirmation, one of `recurring`, `unscheduled`, or `installment`",
            }),
          ),
          stored_credential_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("installment"),
              Schema.Literal("recurring"),
              Schema.Literal("unscheduled"),
            ]).annotate({
              description:
                "The payment_method_options.card.stored_credential_usage value that was passed for an off session, merchant-initiated transaction.",
            }),
          ),
          three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripethree_d_secure_details_charge]).annotate({
                description:
                  "Populated if this transaction used 3D Secure authentication.",
              }),
              Schema.Null,
            ]),
          ),
          transaction_link_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Transaction Link ID (TLID) is a unique identifier for a transaction. This is used by some card networks, such as Mastercard, for transaction linking, in addition to Network Transaction IDs. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.",
              }).check(Schema.isMaxCodePoints(22)),
              Schema.Null,
            ]),
          ),
          wallet: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepayment_method_details_card_wallet]).annotate(
                {
                  description:
                    "If this Card is part of a card wallet, this contains the details of the card wallet.",
                },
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
        identifier: "Stripepayment_method_details_card",
        title: "payment_method_details_card",
        description: "",
      }),
  );
export type Stripepayment_method_details_card = {
  readonly amount_authorized?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly authorization_code?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly brand?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly capture_before?: typeof Schema.Number.Type;
  readonly checks?:
    | Stripepayment_method_details_card_checks
    | typeof Schema.Null.Type;
  readonly country?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly electronic_commerce_indicator?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly exp_month: typeof Schema.Number.Type;
  readonly exp_year: typeof Schema.Number.Type;
  readonly extended_authorization?: Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_extended_authorization_extended_authorization;
  readonly fingerprint?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly funding?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly incremental_authorization?: Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_incremental_authorization_incremental_authorization;
  readonly installments?:
    | Stripepayment_method_details_card_installments
    | typeof Schema.Null.Type;
  readonly last4?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly mandate?:
    | (typeof Schema.String.Type | Stripemandate)
    | typeof Schema.Null.Type;
  readonly multicapture?: Stripepayment_flows_private_payment_methods_card_details_api_resource_multicapture;
  readonly network?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly network_token?:
    | Stripepayment_method_details_card_network_token
    | typeof Schema.Null.Type;
  readonly network_transaction_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly overcapture?: Stripepayment_flows_private_payment_methods_card_details_api_resource_enterprise_features_overcapture_overcapture;
  readonly regulated_status?:
    | ("regulated" | "unregulated")
    | typeof Schema.Null.Type;
  readonly setup_credential_usage?: "installment" | "recurring" | "unscheduled";
  readonly stored_credential_usage?:
    | "installment"
    | "recurring"
    | "unscheduled";
  readonly three_d_secure?:
    | Stripethree_d_secure_details_charge
    | typeof Schema.Null.Type;
  readonly transaction_link_id?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly wallet?:
    | Stripepayment_method_details_card_wallet
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_details: Schema.Codec<Stripepayment_method_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          ach_credit_transfer: Schema.optionalKey(
            Stripepayment_method_details_ach_credit_transfer,
          ),
          ach_debit: Schema.optionalKey(Stripepayment_method_details_ach_debit),
          acss_debit: Schema.optionalKey(
            Stripepayment_method_details_acss_debit,
          ),
          affirm: Schema.optionalKey(Stripepayment_method_details_affirm),
          afterpay_clearpay: Schema.optionalKey(
            Stripepayment_method_details_afterpay_clearpay,
          ),
          alipay: Schema.optionalKey(Stripepayment_method_details_alipay),
          alma: Schema.optionalKey(Stripepayment_method_details_alma),
          amazon_pay: Schema.optionalKey(
            Stripepayment_method_details_amazon_pay,
          ),
          au_becs_debit: Schema.optionalKey(
            Stripepayment_method_details_au_becs_debit,
          ),
          bacs_debit: Schema.optionalKey(
            Stripepayment_method_details_bacs_debit,
          ),
          bancontact: Schema.optionalKey(
            Stripepayment_method_details_bancontact,
          ),
          billie: Schema.optionalKey(Stripepayment_method_details_billie),
          bizum: Schema.optionalKey(Stripepayment_method_details_bizum),
          blik: Schema.optionalKey(Stripepayment_method_details_blik),
          boleto: Schema.optionalKey(Stripepayment_method_details_boleto),
          card: Schema.optionalKey(Stripepayment_method_details_card),
          card_present: Schema.optionalKey(
            Stripepayment_method_details_card_present,
          ),
          cashapp: Schema.optionalKey(Stripepayment_method_details_cashapp),
          crypto: Schema.optionalKey(Stripepayment_method_details_crypto),
          customer_balance: Schema.optionalKey(
            Stripepayment_method_details_customer_balance,
          ),
          eps: Schema.optionalKey(Stripepayment_method_details_eps),
          fpx: Schema.optionalKey(Stripepayment_method_details_fpx),
          giropay: Schema.optionalKey(Stripepayment_method_details_giropay),
          grabpay: Schema.optionalKey(Stripepayment_method_details_grabpay),
          ideal: Schema.optionalKey(Stripepayment_method_details_ideal),
          interac_present: Schema.optionalKey(
            Stripepayment_method_details_interac_present,
          ),
          kakao_pay: Schema.optionalKey(Stripepayment_method_details_kakao_pay),
          klarna: Schema.optionalKey(Stripepayment_method_details_klarna),
          konbini: Schema.optionalKey(Stripepayment_method_details_konbini),
          kr_card: Schema.optionalKey(Stripepayment_method_details_kr_card),
          link: Schema.optionalKey(Stripepayment_method_details_link),
          mb_way: Schema.optionalKey(Stripepayment_method_details_mb_way),
          mobilepay: Schema.optionalKey(Stripepayment_method_details_mobilepay),
          multibanco: Schema.optionalKey(
            Stripepayment_method_details_multibanco,
          ),
          naver_pay: Schema.optionalKey(Stripepayment_method_details_naver_pay),
          nz_bank_account: Schema.optionalKey(
            Stripepayment_method_details_nz_bank_account,
          ),
          oxxo: Schema.optionalKey(Stripepayment_method_details_oxxo),
          p24: Schema.optionalKey(Stripepayment_method_details_p24),
          pay_by_bank: Schema.optionalKey(
            Stripepayment_method_details_pay_by_bank,
          ),
          payco: Schema.optionalKey(Stripepayment_method_details_payco),
          paynow: Schema.optionalKey(Stripepayment_method_details_paynow),
          paypal: Schema.optionalKey(Stripepayment_method_details_paypal),
          paypay: Schema.optionalKey(Stripepayment_method_details_paypay),
          payto: Schema.optionalKey(Stripepayment_method_details_payto),
          pix: Schema.optionalKey(Stripepayment_method_details_pix),
          promptpay: Schema.optionalKey(Stripepayment_method_details_promptpay),
          revolut_pay: Schema.optionalKey(
            Stripepayment_method_details_revolut_pay,
          ),
          samsung_pay: Schema.optionalKey(
            Stripepayment_method_details_samsung_pay,
          ),
          satispay: Schema.optionalKey(Stripepayment_method_details_satispay),
          scalapay: Schema.optionalKey(Stripepayment_method_details_scalapay),
          sepa_debit: Schema.optionalKey(
            Stripepayment_method_details_sepa_debit,
          ),
          sequra: Schema.optionalKey(Stripepayment_method_details_sequra),
          sofort: Schema.optionalKey(Stripepayment_method_details_sofort),
          stripe_account: Schema.optionalKey(
            Stripepayment_method_details_stripe_account,
          ),
          sunbit: Schema.optionalKey(Stripepayment_method_details_sunbit),
          swish: Schema.optionalKey(Stripepayment_method_details_swish),
          twint: Schema.optionalKey(Stripepayment_method_details_twint),
          type: Schema.String.annotate({
            description:
              "The type of transaction-specific details of the payment method used in the payment. See [PaymentMethod.type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type) for the full list of possible types.\nAn additional hash is included on `payment_method_details` with a name matching this value.\nIt contains information specific to the payment method.",
          }).check(Schema.isMaxCodePoints(5000)),
          upi: Schema.optionalKey(Stripepayment_method_details_upi),
          us_bank_account: Schema.optionalKey(
            Stripepayment_method_details_us_bank_account,
          ),
          wechat: Schema.optionalKey(Stripepayment_method_details_wechat),
          wechat_pay: Schema.optionalKey(
            Stripepayment_method_details_wechat_pay,
          ),
          wero: Schema.optionalKey(Stripepayment_method_details_wero),
          zip: Schema.optionalKey(Stripepayment_method_details_zip),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_details",
        title: "payment_method_details",
        description: "",
      }),
  );
export type Stripepayment_method_details = {
  readonly ach_credit_transfer?: Stripepayment_method_details_ach_credit_transfer;
  readonly ach_debit?: Stripepayment_method_details_ach_debit;
  readonly acss_debit?: Stripepayment_method_details_acss_debit;
  readonly affirm?: Stripepayment_method_details_affirm;
  readonly afterpay_clearpay?: Stripepayment_method_details_afterpay_clearpay;
  readonly alipay?: Stripepayment_method_details_alipay;
  readonly alma?: Stripepayment_method_details_alma;
  readonly amazon_pay?: Stripepayment_method_details_amazon_pay;
  readonly au_becs_debit?: Stripepayment_method_details_au_becs_debit;
  readonly bacs_debit?: Stripepayment_method_details_bacs_debit;
  readonly bancontact?: Stripepayment_method_details_bancontact;
  readonly billie?: Stripepayment_method_details_billie;
  readonly bizum?: Stripepayment_method_details_bizum;
  readonly blik?: Stripepayment_method_details_blik;
  readonly boleto?: Stripepayment_method_details_boleto;
  readonly card?: Stripepayment_method_details_card;
  readonly card_present?: Stripepayment_method_details_card_present;
  readonly cashapp?: Stripepayment_method_details_cashapp;
  readonly crypto?: Stripepayment_method_details_crypto;
  readonly customer_balance?: Stripepayment_method_details_customer_balance;
  readonly eps?: Stripepayment_method_details_eps;
  readonly fpx?: Stripepayment_method_details_fpx;
  readonly giropay?: Stripepayment_method_details_giropay;
  readonly grabpay?: Stripepayment_method_details_grabpay;
  readonly ideal?: Stripepayment_method_details_ideal;
  readonly interac_present?: Stripepayment_method_details_interac_present;
  readonly kakao_pay?: Stripepayment_method_details_kakao_pay;
  readonly klarna?: Stripepayment_method_details_klarna;
  readonly konbini?: Stripepayment_method_details_konbini;
  readonly kr_card?: Stripepayment_method_details_kr_card;
  readonly link?: Stripepayment_method_details_link;
  readonly mb_way?: Stripepayment_method_details_mb_way;
  readonly mobilepay?: Stripepayment_method_details_mobilepay;
  readonly multibanco?: Stripepayment_method_details_multibanco;
  readonly naver_pay?: Stripepayment_method_details_naver_pay;
  readonly nz_bank_account?: Stripepayment_method_details_nz_bank_account;
  readonly oxxo?: Stripepayment_method_details_oxxo;
  readonly p24?: Stripepayment_method_details_p24;
  readonly pay_by_bank?: Stripepayment_method_details_pay_by_bank;
  readonly payco?: Stripepayment_method_details_payco;
  readonly paynow?: Stripepayment_method_details_paynow;
  readonly paypal?: Stripepayment_method_details_paypal;
  readonly paypay?: Stripepayment_method_details_paypay;
  readonly payto?: Stripepayment_method_details_payto;
  readonly pix?: Stripepayment_method_details_pix;
  readonly promptpay?: Stripepayment_method_details_promptpay;
  readonly revolut_pay?: Stripepayment_method_details_revolut_pay;
  readonly samsung_pay?: Stripepayment_method_details_samsung_pay;
  readonly satispay?: Stripepayment_method_details_satispay;
  readonly scalapay?: Stripepayment_method_details_scalapay;
  readonly sepa_debit?: Stripepayment_method_details_sepa_debit;
  readonly sequra?: Stripepayment_method_details_sequra;
  readonly sofort?: Stripepayment_method_details_sofort;
  readonly stripe_account?: Stripepayment_method_details_stripe_account;
  readonly sunbit?: Stripepayment_method_details_sunbit;
  readonly swish?: Stripepayment_method_details_swish;
  readonly twint?: Stripepayment_method_details_twint;
  readonly type: typeof Schema.String.Type;
  readonly upi?: Stripepayment_method_details_upi;
  readonly us_bank_account?: Stripepayment_method_details_us_bank_account;
  readonly wechat?: Stripepayment_method_details_wechat;
  readonly wechat_pay?: Stripepayment_method_details_wechat_pay;
  readonly wero?: Stripepayment_method_details_wero;
  readonly zip?: Stripepayment_method_details_zip;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
