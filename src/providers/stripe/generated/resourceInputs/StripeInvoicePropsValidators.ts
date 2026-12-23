// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeInvoicePropsSchemaInputResourceInputAlternatives =
  | "account"
  | "self";
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_1 =
  | "charge_automatically"
  | "send_invoice";
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_2 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripeInvoicePropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeInvoicePropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<string>;
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_3 =
  | "account"
  | "self";
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_4 =
  | { readonly [x: string]: string }
  | "";
export type StripeInvoicePropsSchemaInputResourceInputProperties = {
  readonly default_mandate?: string | "";
  readonly payment_method_options?: {
    readonly acss_debit?:
      | ({
          readonly mandate_options?: {
            readonly transaction_type?: "business" | "personal";
          } & { readonly [x: string]: Schema.Json };
          readonly verification_method?:
            | "automatic"
            | "instant"
            | "microdeposits";
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly bancontact?:
      | ({ readonly preferred_language?: "de" | "en" | "fr" | "nl" } & {
          readonly [x: string]: Schema.Json;
        })
      | "";
    readonly billie?:
      | ({
          readonly company_details?:
            | ({
                readonly registered_address?:
                  | ({
                      readonly city?: string;
                      readonly country?: string;
                      readonly line1?: string;
                      readonly line2?: string;
                      readonly postal_code?: string;
                      readonly state?: string;
                    } & { readonly [x: string]: Schema.Json })
                  | "";
                readonly registered_name?: string;
                readonly registration_number?: string;
                readonly registration_type?:
                  | ""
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
                readonly vat?: string;
              } & { readonly [x: string]: Schema.Json })
            | "";
          readonly reference?: string;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly blik?: { readonly [x: string]: Schema.Json } | "";
    readonly card?:
      | ({
          readonly installments?: {
            readonly enabled?: boolean;
            readonly plan?:
              | ({
                  readonly count?: number;
                  readonly interval?: "month";
                  readonly type: "bonus" | "fixed_count" | "revolving";
                } & { readonly [x: string]: Schema.Json })
              | "";
          } & { readonly [x: string]: Schema.Json };
          readonly request_three_d_secure?: "any" | "automatic" | "challenge";
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly customer_balance?:
      | ({
          readonly bank_transfer?: {
            readonly eu_bank_transfer?: { readonly country: string } & {
              readonly [x: string]: Schema.Json;
            };
            readonly type?: string;
          } & { readonly [x: string]: Schema.Json };
          readonly funding_type?: string;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly konbini?: { readonly [x: string]: Schema.Json } | "";
    readonly payto?:
      | ({
          readonly mandate_options?: {
            readonly amount?: number;
            readonly purpose?:
              | "dependant_support"
              | "government"
              | "loan"
              | "mortgage"
              | "other"
              | "pension"
              | "personal"
              | "retail"
              | "salary"
              | "tax"
              | "utility";
          } & { readonly [x: string]: Schema.Json };
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly pix?:
      | ({
          readonly amount_includes_iof?: "always" | "never";
          readonly expires_after_seconds?: number;
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly sepa_debit?: { readonly [x: string]: Schema.Json } | "";
    readonly upi?:
      | ({
          readonly mandate_options?: {
            readonly amount?: number;
            readonly amount_type?: "fixed" | "maximum";
            readonly description?: string;
            readonly end_date?: number;
          } & { readonly [x: string]: Schema.Json };
        } & { readonly [x: string]: Schema.Json })
      | "";
    readonly us_bank_account?:
      | ({
          readonly financial_connections?: {
            readonly filters?: {
              readonly account_subcategories?: globalThis.ReadonlyArray<
                "checking" | "savings"
              >;
            } & { readonly [x: string]: Schema.Json };
            readonly permissions?: globalThis.ReadonlyArray<
              "balances" | "ownership" | "payment_method" | "transactions"
            >;
            readonly prefetch?: globalThis.ReadonlyArray<
              "balances" | "ownership" | "transactions"
            >;
          } & { readonly [x: string]: Schema.Json };
          readonly verification_method?:
            | "automatic"
            | "instant"
            | "microdeposits";
        } & { readonly [x: string]: Schema.Json })
      | "";
  } & { readonly [x: string]: Schema.Json };
  readonly payment_method_types?:
    | globalThis.ReadonlyArray<
        | "ach_credit_transfer"
        | "ach_debit"
        | "acss_debit"
        | "affirm"
        | "alipay"
        | "amazon_pay"
        | "au_becs_debit"
        | "bacs_debit"
        | "bancontact"
        | "billie"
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
        | "jp_credit_transfer"
        | "kakao_pay"
        | "klarna"
        | "konbini"
        | "kr_card"
        | "link"
        | "mb_way"
        | "multibanco"
        | "naver_pay"
        | "nz_bank_account"
        | "p24"
        | "pay_by_bank"
        | "payco"
        | "paynow"
        | "paypal"
        | "payto"
        | "pix"
        | "promptpay"
        | "revolut_pay"
        | "satispay"
        | "sepa_credit_transfer"
        | "sepa_debit"
        | "sequra"
        | "sofort"
        | "swish"
        | "twint"
        | "upi"
        | "us_bank_account"
        | "wechat_pay"
      >
    | "";
} & { readonly [x: string]: Schema.Json };
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_5 =
  | "exclude"
  | "include";
export type StripeInvoicePropsSchemaInputResourceInputProperties_1 = {
  readonly amount_tax_display?: "" | "exclude_tax" | "include_inclusive_tax";
  readonly pdf?: { readonly page_size?: "a4" | "auto" | "letter" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly template?: string;
  readonly template_version?: number | "";
} & { readonly [x: string]: Schema.Json };
export type StripeInvoicePropsSchemaInputResourceInputProperties_2 = {
  readonly delivery_estimate?: {
    readonly maximum?: {
      readonly unit: "business_day" | "day" | "hour" | "month" | "week";
      readonly value: number;
    } & { readonly [x: string]: Schema.Json };
    readonly minimum?: {
      readonly unit: "business_day" | "day" | "hour" | "month" | "week";
      readonly value: number;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
  readonly display_name: string;
  readonly fixed_amount?: {
    readonly amount: number;
    readonly currency: string;
    readonly currency_options?: {
      readonly [x: string]: {
        readonly amount: number;
        readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
      } & { readonly [x: string]: Schema.Json };
    };
  } & { readonly [x: string]: Schema.Json };
  readonly metadata?: { readonly [x: string]: string };
  readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
  readonly tax_code?: string;
  readonly type?: "fixed_amount";
} & { readonly [x: string]: Schema.Json };
export type StripeInvoicePropsSchemaInputResourceInputProperties_3 = {
  readonly address: {
    readonly city?: string;
    readonly country?: string;
    readonly line1?: string;
    readonly line2?: string;
    readonly postal_code?: string;
    readonly state?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly name: string;
  readonly phone?: string | "";
} & { readonly [x: string]: Schema.Json };
export type StripeInvoicePropsSchemaInputResourceInputProperties_4 = {
  readonly amount?: number;
  readonly destination: string;
} & { readonly [x: string]: Schema.Json };
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_6 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeInvoicePropsSchemaInputResourceInputProperties_5 = {
  readonly account?: StripeInvoicePropsSchemaInputResourceInputAlternatives_6;
  readonly type: StripeInvoicePropsSchemaInputResourceInputAlternatives;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeInvoicePropsSchemaInputResourceInputAlternatives_6;
};
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_7 =
  | ResourceEntity<{
      readonly provider: "stripe";
      readonly service: "billing";
      readonly resource: "promotion-code";
    }>
  | ResourceEntity<{
      readonly provider: "stripe";
      readonly service: "billing";
      readonly resource: "promotion-code";
    }>;
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_8 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "invoice";
  }>;
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_9 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripeInvoicePropsSchemaInputResourceInputAlternatives_10 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "shipping-rate";
  }>;

export const StripeInvoicePropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["account", "self"]);
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["charge_automatically", "send_invoice"]).annotate({
    description:
      "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions. Defaults to `charge_automatically`.",
  });
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isMaxCodePoints(40).annotate({
              expected: "a string with at most 40 code points",
            }),
          ),
          value: Schema.String.check(
            Schema.isMaxCodePoints(140).annotate({
              expected: "a string with at most 140 code points",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "custom_field_params" }),
    ).check(
      Schema.isMaxLength(4).annotate({
        expected: "a value with a length of at most 4",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "A list of up to 4 custom fields to be displayed on the invoice.",
  });
export const StripeInvoicePropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description:
    "The tax rates that will apply to any line item that does not have `tax_rates` set.",
});
export const StripeInvoicePropsSchemaInputResourceInputItems_1 = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_3 =
  Schema.Literals(["account", "self"]);
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
  });
export const StripeInvoicePropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      default_mandate: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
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
                          transaction_type: Schema.optionalKey(
                            Schema.Literals(["business", "personal"]),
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
                    verification_method: Schema.optionalKey(
                      Schema.Literals([
                        "automatic",
                        "instant",
                        "microdeposits",
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            bancontact: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    preferred_language: Schema.optionalKey(
                      Schema.Literals(["de", "en", "fr", "nl"]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            billie: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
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
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
                                        }),
                                      ),
                                    ),
                                    country: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
                                        }),
                                      ),
                                    ),
                                    line1: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
                                        }),
                                      ),
                                    ),
                                    line2: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
                                        }),
                                      ),
                                    ),
                                    postal_code: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
                                        }),
                                      ),
                                    ),
                                    state: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000).annotate({
                                          expected:
                                            "a string with at most 5000 code points",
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
                                  title: "registered_address_param",
                                }),
                                Schema.Literal(""),
                              ]),
                            ),
                            registered_name: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            registration_number: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
                                }),
                              ),
                            ),
                            registration_type: Schema.optionalKey(
                              Schema.Literals([
                                "",
                                "ch_ein",
                                "de_hrb",
                                "dk_cvr",
                                "es_cif",
                                "fi_tunnus",
                                "fr_siren",
                                "fr_siret",
                                "it_rea",
                                "nl_kvk",
                                "no_org_number",
                                "no_pno",
                                "se_org_number",
                                "se_pno",
                                "uk_crn",
                              ]),
                            ),
                            vat: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isMaxCodePoints(5000).annotate({
                                  expected:
                                    "a string with at most 5000 code points",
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
                        ).annotate({ title: "company_details_param" }),
                        Schema.Literal(""),
                      ]),
                    ),
                    reference: Schema.optionalKey(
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
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            blik: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            card: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    installments: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          enabled: Schema.optionalKey(Schema.Boolean),
                          plan: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({
                                  count: Schema.optionalKey(
                                    Schema.Int.check(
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
                                  type: Schema.Literals([
                                    "bonus",
                                    "fixed_count",
                                    "revolving",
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
                    request_three_d_secure: Schema.optionalKey(
                      Schema.Literals(["any", "automatic", "challenge"]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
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
                                  Schema.isMaxCodePoints(5000).annotate({
                                    expected:
                                      "a string with at most 5000 code points",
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
                            ).annotate({ title: "eu_bank_transfer_param" }),
                          ),
                          type: Schema.optionalKey(Schema.String),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "bank_transfer_param" }),
                    ),
                    funding_type: Schema.optionalKey(Schema.String),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            konbini: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "invoice_payment_method_options_param" }),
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
                            Schema.Int.check(
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                          ),
                          purpose: Schema.optionalKey(
                            Schema.Literals([
                              "dependant_support",
                              "government",
                              "loan",
                              "mortgage",
                              "other",
                              "pension",
                              "personal",
                              "retail",
                              "salary",
                              "tax",
                              "utility",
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
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            pix: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    amount_includes_iof: Schema.optionalKey(
                      Schema.Literals(["always", "never"]),
                    ),
                    expires_after_seconds: Schema.optionalKey(
                      Schema.Int.check(
                        Schema.isGreaterThanOrEqualTo(60).annotate({
                          expected: "a value greater than or equal to 60",
                        }),
                      ).check(
                        Schema.isLessThanOrEqualTo(1209600).annotate({
                          expected: "a value less than or equal to 1209600",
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
                ).annotate({ title: "invoice_payment_method_options_param" }),
                Schema.Literal(""),
              ]),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.Union([
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ).annotate({ title: "invoice_payment_method_options_param" }),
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
                                expected:
                                  "a string with at most 20 code points",
                              }),
                            ),
                          ),
                          end_date: Schema.optionalKey(
                            Schema.Number.annotate({ format: "unix-time" })
                              .check(
                                Schema.isInt().annotate({
                                  expected: "an integer",
                                }),
                              )
                              .check(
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
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title:
                          "invoice_payment_method_options_mandate_options_param",
                      }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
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
                                    Schema.Literals(["checking", "savings"]),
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
                                "invoice_linked_account_options_filters_param",
                            }),
                          ),
                          permissions: Schema.optionalKey(
                            Schema.Array(
                              Schema.Literals([
                                "balances",
                                "ownership",
                                "payment_method",
                                "transactions",
                              ]),
                            ),
                          ),
                          prefetch: Schema.optionalKey(
                            Schema.Array(
                              Schema.Literals([
                                "balances",
                                "ownership",
                                "transactions",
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
                        title: "invoice_linked_account_options_param",
                      }),
                    ),
                    verification_method: Schema.optionalKey(
                      Schema.Literals([
                        "automatic",
                        "instant",
                        "microdeposits",
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_payment_method_options_param" }),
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
        ).annotate({ title: "payment_method_options" }),
      ),
      payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Literals([
              "ach_credit_transfer",
              "ach_debit",
              "acss_debit",
              "affirm",
              "alipay",
              "amazon_pay",
              "au_becs_debit",
              "bacs_debit",
              "bancontact",
              "billie",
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
              "jp_credit_transfer",
              "kakao_pay",
              "klarna",
              "konbini",
              "kr_card",
              "link",
              "mb_way",
              "multibanco",
              "naver_pay",
              "nz_bank_account",
              "p24",
              "pay_by_bank",
              "payco",
              "paynow",
              "paypal",
              "payto",
              "pix",
              "promptpay",
              "revolut_pay",
              "satispay",
              "sepa_credit_transfer",
              "sepa_debit",
              "sequra",
              "sofort",
              "swish",
              "twint",
              "upi",
              "us_bank_account",
              "wechat_pay",
            ]),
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
  ).annotate({
    title: "payment_settings",
    description:
      "Configuration settings for the PaymentIntent that is generated when the invoice is finalized.",
  });
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_5 =
  Schema.Literals(["exclude", "include"]).annotate({
    description:
      "How to handle pending invoice items on invoice creation. Defaults to `exclude` if the parameter is omitted.",
  });
export const StripeInvoicePropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      amount_tax_display: Schema.optionalKey(
        Schema.Literals(["", "exclude_tax", "include_inclusive_tax"]),
      ),
      pdf: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            page_size: Schema.optionalKey(
              Schema.Literals(["a4", "auto", "letter"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "rendering_pdf_param" }),
      ),
      template: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      template_version: Schema.optionalKey(
        Schema.Union([
          Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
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
  ).annotate({
    title: "rendering_param",
    description:
      "The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.",
  });
export const StripeInvoicePropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      delivery_estimate: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            maximum: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  unit: Schema.Literals([
                    "business_day",
                    "day",
                    "hour",
                    "month",
                    "week",
                  ]),
                  value: Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(2400).annotate({
                      expected: "a value less than or equal to 2400",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "delivery_estimate_bound" }),
            ),
            minimum: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  unit: Schema.Literals([
                    "business_day",
                    "day",
                    "hour",
                    "month",
                    "week",
                  ]),
                  value: Schema.Int.check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ).check(
                    Schema.isLessThanOrEqualTo(2400).annotate({
                      expected: "a value less than or equal to 2400",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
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
        Schema.isMaxCodePoints(100).annotate({
          expected: "a string with at most 100 code points",
        }),
      ),
      fixed_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
            currency: Schema.String.annotate({ format: "currency" }),
            currency_options: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    amount: Schema.Int.check(
                      Schema.isGreaterThanOrEqualTo(0).annotate({
                        expected: "a value greater than or equal to 0",
                      }),
                    ),
                    tax_behavior: Schema.optionalKey(
                      Schema.Literals([
                        "exclusive",
                        "inclusive",
                        "unspecified",
                      ]),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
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
          Schema.String.check(
            Schema.isMaxCodePoints(500).annotate({
              expected: "a string with at most 500 code points",
            }),
          ),
        ),
      ),
      tax_behavior: Schema.optionalKey(
        Schema.Literals(["exclusive", "inclusive", "unspecified"]),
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
  ).annotate({ title: "create_params" });
export const StripeInvoicePropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({
      address: Schema.StructWithRest(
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
      ).annotate({ title: "optional_fields_address" }),
      name: Schema.String.check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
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
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "recipient_shipping_with_optional_fields_address",
    description:
      "Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.",
  });
export const StripeInvoicePropsSchemaInputResourceInputProperties_4 =
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(999999999999).annotate({
            expected: "a value less than or equal to 999999999999",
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
    title: "transfer_data_specs",
    description:
      "If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.",
  });
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeInvoicePropsSchemaInputResourceInputProperties_5 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripeInvoicePropsSchemaInputResourceInputAlternatives_6,
      ),
      type: StripeInvoicePropsSchemaInputResourceInputAlternatives,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeInvoicePropsSchemaInputResourceInputAlternatives_6,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_7 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("promotion-code"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PromotionCodeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("invoice"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InvoiceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_9 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("v1-account"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["V1AccountId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeInvoicePropsSchemaInputResourceInputAlternatives_10 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("shipping-rate"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ShippingRateId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
