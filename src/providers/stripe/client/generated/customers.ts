// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripetax_id } from "./models/catalog.js";
import {
  Stripecash_balance,
  Stripedeleted_discount,
  Stripedeleted_payment_source,
  Stripedeleted_tax_id,
  Stripediscount,
  Stripeerror,
  Stripefunding_instructions,
} from "./models/common.js";
import {
  Stripecustomer,
  Stripecustomer_balance_transaction,
  Stripecustomer_cash_balance_transaction,
  Stripedeleted_customer,
} from "./models/customers.js";
import { Stripepayment_method } from "./models/paymentMethods.js";
import { Stripebank_account, Stripecard } from "./models/paymentSources.js";
import { Stripepayment_source } from "./models/payments.js";
import { Stripesource } from "./models/sources.js";
import { Stripesubscription } from "./models/subscriptions.js";
import { schemaPattern_12 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetCustomersInput = /* @__PURE__ */ initializeSchema(() =>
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
    email: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(512))),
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
    test_clock: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetCustomersInput = typeof GetCustomersInput.Type;
export const PostCustomersInput = /* @__PURE__ */ initializeSchema(() =>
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
        ).annotate({ title: "optional_fields_customer_address" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).",
      }),
    ),
    balance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.",
      }).check(Schema.isInt()),
    ),
    business_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(150)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's business name. This may be up to *150 characters*.",
      }),
    ),
    cash_balance: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                reconciliation_mode: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("automatic"),
                    Schema.Literal("manual"),
                    Schema.Literal("merchant_default"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "balance_settings_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "cash_balance_param",
        description:
          "Balance information and default balance settings for this customer.",
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    individual_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(150)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's full name. This may be up to *150 characters*.",
      }),
    ),
    invoice_prefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix for the customer used to generate unique invoice numbers. Must be 1\u201312 uppercase letters or numbers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isMaxCodePoints(40)),
                    value: Schema.String.check(Schema.isMaxCodePoints(140)),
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
          default_payment_method: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          footer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({ title: "customer_rendering_options_param" }),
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
        title: "customer_param",
        description: "Default invoice settings for this customer.",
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
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's full name or business name.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    next_invoice_sequence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The sequence to be used on the customer's next invoice. Defaults to 1.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000000000).annotate({
          expected: "a value less than or equal to 1000000000",
        }),
      ),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's phone number.",
      }).check(Schema.isMaxCodePoints(20)),
    ),
    preferred_locales: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description: "Customer's preferred languages, ordered by preference.",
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
            ).annotate({ title: "optional_fields_customer_address" }),
            name: Schema.String.check(Schema.isMaxCodePoints(5000)),
            phone: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "customer_shipping" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's shipping information. Appears on invoices emailed to this customer.",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          ip_address: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMinCodePoints(2)),
              Schema.Literal(""),
            ]),
          ),
          validate_location: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("deferred"),
              Schema.Literal("immediately"),
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "shared_tax_create_param",
        description: "Tax details about the customer.",
      }),
    ),
    tax_exempt: Schema.optionalKey(
      Schema.Union([
        Schema.Literal(""),
        Schema.Literal("exempt"),
        Schema.Literal("none"),
        Schema.Literal("reverse"),
      ]).annotate({
        description:
          "The customer's tax exemption. One of `none`, `exempt`, or `reverse`.",
      }),
    ),
    tax_id_data: Schema.optionalKey(
      Schema.Array(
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
              Schema.Literal("us_ein"),
              Schema.Literal("uy_ruc"),
              Schema.Literal("uz_tin"),
              Schema.Literal("uz_vat"),
              Schema.Literal("ve_rif"),
              Schema.Literal("vn_tin"),
              Schema.Literal("za_vat"),
              Schema.Literal("zm_tin"),
              Schema.Literal("zw_tin"),
            ]),
            value: Schema.String,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "data_params" }),
      )
        .annotate({ description: "The customer's tax IDs." })
        .check(Schema.isMaxLength(5)),
    ),
    test_clock: Schema.optionalKey(
      Schema.String.annotate({
        description: "ID of the test clock to attach to the customer.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type PostCustomersInput = typeof PostCustomersInput.Type;
export const GetCustomersSearchInput = /* @__PURE__ */ initializeSchema(() =>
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
    page: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    query: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetCustomersSearchInput = typeof GetCustomersSearchInput.Type;
export const GetCustomersCustomerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
  }),
);
export type GetCustomersCustomerInput = typeof GetCustomersCustomerInput.Type;
export const PostCustomersCustomerInput = /* @__PURE__ */ initializeSchema(() =>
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
        ).annotate({ title: "optional_fields_customer_address" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).",
      }),
    ),
    balance: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.",
      }).check(Schema.isInt()),
    ),
    bank_account: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            account_holder_name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            account_holder_type: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("company"),
                Schema.Literal("individual"),
              ]),
            ),
            account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
            country: Schema.String.check(Schema.isMaxCodePoints(5000)),
            currency: Schema.optionalKey(
              Schema.String.annotate({ format: "currency" }),
            ),
            object: Schema.optionalKey(Schema.Literal("bank_account")),
            routing_number: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "customer_payment_source_bank_account" }),
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ]).annotate({
        description:
          "Either a token, like the ones returned by [Stripe.js](https://stripe.com/docs/js), or a dictionary containing a user's bank account details.",
      }),
    ),
    business_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(150)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's business name. This may be up to *150 characters*.",
      }),
    ),
    card: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            address_city: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_country: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_line1: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_line2: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_state: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            address_zip: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            cvc: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            encrypted: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            exp_month: Schema.Number.check(Schema.isInt()),
            exp_year: Schema.Number.check(Schema.isInt()),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            network_token: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "source_deprecated_card_network_token" }),
            ),
            number: Schema.String.check(Schema.isMaxCodePoints(5000)),
            object: Schema.optionalKey(Schema.Literal("card")),
            swipe_data: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "customer_payment_source_card" }),
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ]).annotate({
        description:
          "A token, like the ones returned by [Stripe.js](https://stripe.com/docs/js).",
      }),
    ),
    cash_balance: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          settings: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                reconciliation_mode: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("automatic"),
                    Schema.Literal("manual"),
                    Schema.Literal("merchant_default"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "balance_settings_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "cash_balance_param",
        description:
          "Balance information and default balance settings for this customer.",
      }),
    ),
    default_alipay_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of Alipay account to make the customer's new default for invoice payments.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    default_bank_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of bank account to make the customer's new default for invoice payments.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    default_card: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of card to make the customer's new default for invoice payments.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    default_source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If you are using payment methods created via the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method) parameter.\n\nProvide the ID of a payment source already attached to this customer to make it this customer's default payment source.\n\nIf you want to add a new payment source and make it the default, see the [source](https://docs.stripe.com/api/customers/update#update_customer-source) property.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    individual_name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(150)),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's full name. This may be up to *150 characters*.",
      }),
    ),
    invoice_prefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix for the customer used to generate unique invoice numbers. Must be 1\u201312 uppercase letters or numbers.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    invoice_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isMaxCodePoints(40)),
                    value: Schema.String.check(Schema.isMaxCodePoints(140)),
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
          default_payment_method: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          footer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
              ).annotate({ title: "customer_rendering_options_param" }),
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
        title: "customer_param",
        description: "Default invoice settings for this customer.",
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
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's full name or business name.",
      }).check(Schema.isMaxCodePoints(256)),
    ),
    next_invoice_sequence: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The sequence to be used on the customer's next invoice. Defaults to 1.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000000000).annotate({
          expected: "a value less than or equal to 1000000000",
        }),
      ),
    ),
    phone: Schema.optionalKey(
      Schema.String.annotate({
        description: "The customer's phone number.",
      }).check(Schema.isMaxCodePoints(20)),
    ),
    preferred_locales: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description: "Customer's preferred languages, ordered by preference.",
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
            ).annotate({ title: "optional_fields_customer_address" }),
            name: Schema.String.check(Schema.isMaxCodePoints(5000)),
            phone: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "customer_shipping" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "The customer's shipping information. Appears on invoices emailed to this customer.",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    tax: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          ip_address: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMinCodePoints(2)),
              Schema.Literal(""),
            ]),
          ),
          validate_location: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("auto"),
              Schema.Literal("deferred"),
              Schema.Literal("immediately"),
            ]),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "shared_tax_update_param",
        description: "Tax details about the customer.",
      }),
    ),
    tax_exempt: Schema.optionalKey(
      Schema.Union([
        Schema.Literal(""),
        Schema.Literal("exempt"),
        Schema.Literal("none"),
        Schema.Literal("reverse"),
      ]).annotate({
        description:
          "The customer's tax exemption. One of `none`, `exempt`, or `reverse`.",
      }),
    ),
    customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostCustomersCustomerInput = typeof PostCustomersCustomerInput.Type;
export const DeleteCustomersCustomerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type DeleteCustomersCustomerInput =
  typeof DeleteCustomersCustomerInput.Type;
export const GetCustomersCustomerBalanceTransactionsInput =
  /* @__PURE__ */ initializeSchema(() =>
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
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      invoice: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetCustomersCustomerBalanceTransactionsInput =
  typeof GetCustomersCustomerBalanceTransactionsInput.Type;
export const PostCustomersCustomerBalanceTransactionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amount: Schema.Number.annotate({
        description:
          "The integer amount in **cents (or local equivalent)** to apply to the customer's credit balance.",
      }).check(Schema.isInt()),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Specifies the [`invoice_credit_balance`](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance) that this transaction will apply to. If the customer's `currency` is not set, it will be updated to this value.",
        format: "currency",
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(350)),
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
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerBalanceTransactionsInput =
  typeof PostCustomersCustomerBalanceTransactionsInput.Type;
export const GetCustomersCustomerBalanceTransactionsTransactionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      transaction: Schema.String,
    }),
  );
export type GetCustomersCustomerBalanceTransactionsTransactionInput =
  typeof GetCustomersCustomerBalanceTransactionsTransactionInput.Type;
export const PostCustomersCustomerBalanceTransactionsTransactionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(350)),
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
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      transaction: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerBalanceTransactionsTransactionInput =
  typeof PostCustomersCustomerBalanceTransactionsTransactionInput.Type;
export const GetCustomersCustomerBankAccountsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      ending_before: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  );
export type GetCustomersCustomerBankAccountsInput =
  typeof GetCustomersCustomerBankAccountsInput.Type;
export const PostCustomersCustomerBankAccountsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      alipay_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A token returned by [Stripe.js](https://stripe.com/docs/js) representing the user\u2019s Alipay account details.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      bank_account: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              account_holder_name: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              account_holder_type: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("company"),
                  Schema.Literal("individual"),
                ]),
              ),
              account_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
              country: Schema.String.check(Schema.isMaxCodePoints(5000)),
              currency: Schema.optionalKey(
                Schema.String.annotate({ format: "currency" }),
              ),
              object: Schema.optionalKey(Schema.Literal("bank_account")),
              routing_number: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "customer_payment_source_bank_account" }),
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ]).annotate({
          description:
            "Either a token, like the ones returned by [Stripe.js](https://stripe.com/docs/js), or a dictionary containing a user's bank account details.",
        }),
      ),
      card: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              address_city: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              address_country: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              address_line1: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              address_line2: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              address_state: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              address_zip: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              cvc: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              encrypted: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              exp_month: Schema.Number.check(Schema.isInt()),
              exp_year: Schema.Number.check(Schema.isInt()),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              network_token: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    number: Schema.optionalKey(
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "source_deprecated_card_network_token" }),
              ),
              number: Schema.String.check(Schema.isMaxCodePoints(5000)),
              object: Schema.optionalKey(Schema.Literal("card")),
              swipe_data: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "customer_payment_source_card" }),
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ]).annotate({
          description:
            "A token, like the ones returned by [Stripe.js](https://stripe.com/docs/js).",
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
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Please refer to full [documentation](https://api.stripe.com) instead.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerBankAccountsInput =
  typeof PostCustomersCustomerBankAccountsInput.Type;
export const GetCustomersCustomerBankAccountsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetCustomersCustomerBankAccountsIdInput =
  typeof GetCustomersCustomerBankAccountsIdInput.Type;
export const PostCustomersCustomerBankAccountsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_holder_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the person or business that owns the bank account.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      account_holder_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("company"),
          Schema.Literal("individual"),
        ]).annotate({
          description:
            "The type of entity that holds the account. This can be either `individual` or `company`.",
        }),
      ),
      address_city: Schema.optionalKey(
        Schema.String.annotate({
          description: "City/District/Suburb/Town/Village.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      address_country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Billing address country, if provided when creating card.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      address_line1: Schema.optionalKey(
        Schema.String.annotate({
          description: "Address line 1 (Street address/PO Box/Company name).",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      address_line2: Schema.optionalKey(
        Schema.String.annotate({
          description: "Address line 2 (Apartment/Suite/Unit/Building).",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      address_state: Schema.optionalKey(
        Schema.String.annotate({
          description: "State/County/Province/Region.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      address_zip: Schema.optionalKey(
        Schema.String.annotate({ description: "ZIP or postal code." }).check(
          Schema.isMaxCodePoints(5000),
        ),
      ),
      exp_month: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Two digit number representing the card\u2019s expiration month.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      exp_year: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Four digit number representing the card\u2019s expiration year.",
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
      name: Schema.optionalKey(
        Schema.String.annotate({ description: "Cardholder name." }).check(
          Schema.isMaxCodePoints(5000),
        ),
      ),
      owner: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            address: Schema.optionalKey(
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
              ).annotate({ title: "source_address" }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinLength(1),
                Schema.isMaxCodePoints(800),
              ),
            ),
            name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "owner" }),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerBankAccountsIdInput =
  typeof PostCustomersCustomerBankAccountsIdInput.Type;
export const DeleteCustomersCustomerBankAccountsIdInput =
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
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      id: Schema.String,
    }),
  );
export type DeleteCustomersCustomerBankAccountsIdInput =
  typeof DeleteCustomersCustomerBankAccountsIdInput.Type;
export const PostCustomersCustomerBankAccountsIdVerifyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amounts: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            "Two positive integers, in *cents*, equal to the values of the microdeposits sent to the bank account.",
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
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerBankAccountsIdVerifyInput =
  typeof PostCustomersCustomerBankAccountsIdVerifyInput.Type;
export const GetCustomersCustomerCardsInput =
  GetCustomersCustomerBankAccountsInput;
export type GetCustomersCustomerCardsInput =
  typeof GetCustomersCustomerCardsInput.Type;
export const PostCustomersCustomerCardsInput =
  PostCustomersCustomerBankAccountsInput;
export type PostCustomersCustomerCardsInput =
  typeof PostCustomersCustomerCardsInput.Type;
export const GetCustomersCustomerCardsIdInput =
  GetCustomersCustomerBankAccountsIdInput;
export type GetCustomersCustomerCardsIdInput =
  typeof GetCustomersCustomerCardsIdInput.Type;
export const PostCustomersCustomerCardsIdInput =
  PostCustomersCustomerBankAccountsIdInput;
export type PostCustomersCustomerCardsIdInput =
  typeof PostCustomersCustomerCardsIdInput.Type;
export const DeleteCustomersCustomerCardsIdInput =
  DeleteCustomersCustomerBankAccountsIdInput;
export type DeleteCustomersCustomerCardsIdInput =
  typeof DeleteCustomersCustomerCardsIdInput.Type;
export const GetCustomersCustomerCashBalanceInput = GetCustomersCustomerInput;
export type GetCustomersCustomerCashBalanceInput =
  typeof GetCustomersCustomerCashBalanceInput.Type;
export const PostCustomersCustomerCashBalanceInput =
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
      settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            reconciliation_mode: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("automatic"),
                Schema.Literal("manual"),
                Schema.Literal("merchant_default"),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "balance_settings_param",
          description: "A hash of settings for this cash balance.",
        }),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerCashBalanceInput =
  typeof PostCustomersCustomerCashBalanceInput.Type;
export const GetCustomersCustomerCashBalanceTransactionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
export type GetCustomersCustomerCashBalanceTransactionsInput =
  typeof GetCustomersCustomerCashBalanceTransactionsInput.Type;
export const GetCustomersCustomerCashBalanceTransactionsTransactionInput =
  GetCustomersCustomerBalanceTransactionsTransactionInput;
export type GetCustomersCustomerCashBalanceTransactionsTransactionInput =
  typeof GetCustomersCustomerCashBalanceTransactionsTransactionInput.Type;
export const GetCustomersCustomerDiscountInput = GetCustomersCustomerInput;
export type GetCustomersCustomerDiscountInput =
  typeof GetCustomersCustomerDiscountInput.Type;
export const DeleteCustomersCustomerDiscountInput =
  DeleteCustomersCustomerInput;
export type DeleteCustomersCustomerDiscountInput =
  typeof DeleteCustomersCustomerDiscountInput.Type;
export const PostCustomersCustomerFundingInstructionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      bank_transfer: Schema.StructWithRest(
        Schema.Struct({
          eu_bank_transfer: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                country: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "eu_bank_account_params" }),
          ),
          requested_address_types: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("iban"),
                Schema.Literal("sort_code"),
                Schema.Literal("spei"),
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
      ).annotate({
        title: "bank_transfer_params",
        description: "Additional parameters for `bank_transfer` funding types",
      }),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      funding_type: Schema.Literal("bank_transfer").annotate({
        description: "The `funding_type` to get the instructions for.",
      }),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerFundingInstructionsInput =
  typeof PostCustomersCustomerFundingInstructionsInput.Type;
export const GetCustomersCustomerPaymentMethodsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      allow_redisplay: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always"),
          Schema.Literal("limited"),
          Schema.Literal("unspecified"),
        ]),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
export type GetCustomersCustomerPaymentMethodsInput =
  typeof GetCustomersCustomerPaymentMethodsInput.Type;
export const GetCustomersCustomerPaymentMethodsPaymentMethodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      payment_method: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetCustomersCustomerPaymentMethodsPaymentMethodInput =
  typeof GetCustomersCustomerPaymentMethodsPaymentMethodInput.Type;
export const GetCustomersCustomerSourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      ending_before: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      object: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      starting_after: Schema.optionalKey(Schema.String),
    }),
  );
export type GetCustomersCustomerSourcesInput =
  typeof GetCustomersCustomerSourcesInput.Type;
export const PostCustomersCustomerSourcesInput =
  PostCustomersCustomerBankAccountsInput;
export type PostCustomersCustomerSourcesInput =
  typeof PostCustomersCustomerSourcesInput.Type;
export const GetCustomersCustomerSourcesIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(500)),
    }),
  );
export type GetCustomersCustomerSourcesIdInput =
  typeof GetCustomersCustomerSourcesIdInput.Type;
export const PostCustomersCustomerSourcesIdInput =
  PostCustomersCustomerBankAccountsIdInput;
export type PostCustomersCustomerSourcesIdInput =
  typeof PostCustomersCustomerSourcesIdInput.Type;
export const DeleteCustomersCustomerSourcesIdInput =
  DeleteCustomersCustomerBankAccountsIdInput;
export type DeleteCustomersCustomerSourcesIdInput =
  typeof DeleteCustomersCustomerSourcesIdInput.Type;
export const PostCustomersCustomerSourcesIdVerifyInput =
  PostCustomersCustomerBankAccountsIdVerifyInput;
export type PostCustomersCustomerSourcesIdVerifyInput =
  typeof PostCustomersCustomerSourcesIdVerifyInput.Type;
export const GetCustomersCustomerSubscriptionsInput =
  GetCustomersCustomerCashBalanceTransactionsInput;
export type GetCustomersCustomerSubscriptionsInput =
  typeof GetCustomersCustomerSubscriptionsInput.Type;
export const PostCustomersCustomerSubscriptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      add_invoice_items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              discountable: Schema.optionalKey(Schema.Boolean),
              discounts: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      coupon: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      discount: Schema.optionalKey(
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
                  ).annotate({ title: "discounts_data_param" }),
                ).check(Schema.isMaxLength(20)),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              period: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    end: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("min_item_period_end"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_end" }),
                    start: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("max_item_period_start"),
                          Schema.Literal("now"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_start" }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_item_period" }),
              ),
              price: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              price_data: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    currency: Schema.String.annotate({ format: "currency" }),
                    product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                ).annotate({
                  title: "one_time_price_data_with_negative_amounts",
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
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
          ).annotate({ title: "add_invoice_item_entry" }),
        )
          .annotate({
            description:
              "A list of prices and quantities that will generate invoice items appended to the next invoice for this subscription. You may pass up to 20 items.",
          })
          .check(Schema.isMaxLength(20)),
      ),
      application_fee_percent: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://docs.stripe.com/connect/subscriptions#collect-fees).",
        }),
      ),
      automatic_tax: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
          title: "automatic_tax_config",
          description: "Automatic tax settings for this subscription.",
        }),
      ),
      backdate_start_date: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A past timestamp to backdate the subscription's start date to. If set, the first invoice will contain line items for the timespan between the start date and the current time. Can be combined with trials and the billing cycle anchor.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      billing_cycle_anchor: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A future timestamp in UTC format to anchor the subscription's [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle). The anchor is the reference point that aligns future billing cycle dates. It sets the day of week for `week` intervals, the day of month for `month` and `year` intervals, and the month of year for `year` intervals.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      billing_thresholds: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              amount_gte: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(50).annotate({
                    expected: "a value greater than or equal to 50",
                  }),
                  Schema.isLessThanOrEqualTo(99999999999999).annotate({
                    expected: "a value less than or equal to 99999999999999",
                  }),
                ),
              ),
              reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "billing_thresholds_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. When updating, pass an empty string to remove previously-defined thresholds.",
        }),
      ),
      cancel_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Union([
            Schema.Literal("max_billed_until"),
            Schema.Literal("max_period_end"),
            Schema.Literal("min_period_end"),
          ]),
        ]).annotate({
          description:
            "A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.",
        }),
      ),
      cancel_at_period_end: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicate whether this subscription should cancel at the end of the current period (`current_period_end`). Defaults to `false`.",
        }),
      ),
      collection_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("charge_automatically"),
          Schema.Literal("send_invoice"),
        ]).annotate({
          description:
            "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
        }),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
      ),
      days_until_due: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Number of days a customer has to pay invoices generated by this subscription. Valid only for subscriptions where `collection_method` is set to `send_invoice`.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
      ),
      default_payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      default_source: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If `default_payment_method` is also set, `default_payment_method` will take precedence. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      default_tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription.",
        }),
      ),
      discounts: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                coupon: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                discount: Schema.optionalKey(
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
            ).annotate({ title: "discounts_data_param" }),
          ).check(Schema.isMaxLength(20)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The coupons to redeem into discounts for the subscription. If not specified or empty, inherits the discount from the subscription's customer.",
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
                      value: Schema.String.check(Schema.isMaxCodePoints(140)),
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
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "invoice_settings_param",
          description:
            "All invoices will be billed using the specified settings.",
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              billing_thresholds: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      usage_gte: Schema.Number.check(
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
                  ).annotate({ title: "item_billing_thresholds_param" }),
                  Schema.Literal(""),
                ]),
              ),
              current_trial: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    trial_offer: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "current_trial_param" }),
              ),
              discounts: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        coupon: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        discount: Schema.optionalKey(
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
                    ).annotate({ title: "discounts_data_param" }),
                  ).check(Schema.isMaxLength(20)),
                  Schema.Literal(""),
                ]),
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
                    product: Schema.String.check(Schema.isMaxCodePoints(5000)),
                    recurring: Schema.StructWithRest(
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
                ).annotate({ title: "recurring_price_data" }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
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
          ).annotate({ title: "subscription_item_create_params" }),
        )
          .annotate({
            description:
              "A list of up to 20 subscription items, each with an attached price.",
          })
          .check(Schema.isMaxLength(100)),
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
      off_session: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).",
        }),
      ),
      payment_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("allow_incomplete"),
          Schema.Literal("default_incomplete"),
          Schema.Literal("error_if_incomplete"),
          Schema.Literal("pending_if_incomplete"),
        ]).annotate({
          description:
            "Controls how Stripe handles the first invoice when payment is required and `collection_method=charge_automatically`. Subscriptions with `collection_method=send_invoice` are automatically activated regardless of the first Invoice status.",
        }),
      ),
      payment_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
                                  Schema.Union([
                                    Schema.Literal("business"),
                                    Schema.Literal("personal"),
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
                            ).annotate({ title: "mandate_options_param" }),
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
                        title: "invoice_payment_method_options_param",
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
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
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
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  ),
                                  registration_number: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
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
                              ).annotate({ title: "company_details_param" }),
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  blik: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                expires_at: Schema.optionalKey(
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
                            ).annotate({
                              title:
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  card: Schema.optionalKey(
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
                                      expected:
                                        "a value greater than or equal to 1",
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
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(200),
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
                          request_three_d_secure: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("any"),
                              Schema.Literal("automatic"),
                              Schema.Literal("challenge"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                  ).annotate({
                                    title: "eu_bank_transfer_param",
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.String),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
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
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  konbini: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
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
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                purpose: Schema.optionalKey(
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
                            ).annotate({ title: "mandate_options_param" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  pix: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          expires_after_seconds: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(60).annotate({
                                expected: "a value greater than or equal to 60",
                              }),
                              Schema.isLessThanOrEqualTo(1209600).annotate({
                                expected:
                                  "a value less than or equal to 1209600",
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
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                amount_includes_iof: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("always"),
                                    Schema.Literal("never"),
                                  ]),
                                ),
                                end_date: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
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
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  sepa_debit: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                      expected:
                                        "a value greater than or equal to 1",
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
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                end_date: Schema.optionalKey(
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
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                    title:
                                      "invoice_linked_account_options_filters_param",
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
                              title: "invoice_linked_account_options_param",
                            }),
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
                        title: "invoice_payment_method_options_param",
                      }),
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
                  Schema.Union([
                    Schema.Literal("ach_credit_transfer"),
                    Schema.Literal("ach_debit"),
                    Schema.Literal("acss_debit"),
                    Schema.Literal("affirm"),
                    Schema.Literal("alipay"),
                    Schema.Literal("amazon_pay"),
                    Schema.Literal("au_becs_debit"),
                    Schema.Literal("bacs_debit"),
                    Schema.Literal("bancontact"),
                    Schema.Literal("billie"),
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
                    Schema.Literal("jp_credit_transfer"),
                    Schema.Literal("kakao_pay"),
                    Schema.Literal("klarna"),
                    Schema.Literal("konbini"),
                    Schema.Literal("kr_card"),
                    Schema.Literal("link"),
                    Schema.Literal("mb_way"),
                    Schema.Literal("multibanco"),
                    Schema.Literal("naver_pay"),
                    Schema.Literal("nz_bank_account"),
                    Schema.Literal("p24"),
                    Schema.Literal("pay_by_bank"),
                    Schema.Literal("payco"),
                    Schema.Literal("paynow"),
                    Schema.Literal("paypal"),
                    Schema.Literal("payto"),
                    Schema.Literal("pix"),
                    Schema.Literal("promptpay"),
                    Schema.Literal("revolut_pay"),
                    Schema.Literal("satispay"),
                    Schema.Literal("sepa_credit_transfer"),
                    Schema.Literal("sepa_debit"),
                    Schema.Literal("sequra"),
                    Schema.Literal("sofort"),
                    Schema.Literal("swish"),
                    Schema.Literal("twint"),
                    Schema.Literal("upi"),
                    Schema.Literal("us_bank_account"),
                    Schema.Literal("wechat_pay"),
                  ]),
                ),
                Schema.Literal(""),
              ]),
            ),
            save_default_payment_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("off"),
                Schema.Literal("on_subscription"),
              ]),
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
            "Payment settings to pass to invoices created by the subscription.",
        }),
      ),
      pending_invoice_item_interval: Schema.optionalKey(
        Schema.Union([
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
          Schema.Literal(""),
        ]).annotate({
          description:
            "Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](/api/invoices/create) for the given subscription at the specified interval.",
        }),
      ),
      proration_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always_invoice"),
          Schema.Literal("create_prorations"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) resulting from the `billing_cycle_anchor`. If no value is passed, the default is `create_prorations`.",
        }),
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
        ).annotate({
          title: "transfer_data_specs",
          description:
            "If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges.",
        }),
      ),
      trial_end: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ]).annotate({
          description:
            "Unix timestamp representing the end of the trial period the customer will get before being charged for the first time. If set, trial_end will override the default trial period of the plan the customer is being subscribed to. The special value `now` can be provided to end the customer's trial immediately. Can be at most two years from `billing_cycle_anchor`. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
        }),
      ),
      trial_from_plan: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
        }),
      ),
      trial_period_days: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Integer representing the number of trial period days before the customer is charged for the first time. This will always overwrite any trials that might apply via a subscribed plan. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
        }).check(Schema.isInt()),
      ),
      trial_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            end_behavior: Schema.StructWithRest(
              Schema.Struct({
                billing_cycle_anchor: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("now"),
                    Schema.Literal("unchanged"),
                  ]),
                ),
                missing_payment_method: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("cancel"),
                    Schema.Literal("create_invoice"),
                    Schema.Literal("pause"),
                  ]),
                ),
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
        ).annotate({
          title: "trial_settings_config",
          description: "Settings related to subscription trials.",
        }),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerSubscriptionsInput =
  typeof PostCustomersCustomerSubscriptionsInput.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput.Type;
export const PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      add_invoice_items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              discountable: Schema.optionalKey(Schema.Boolean),
              discounts: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      coupon: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      discount: Schema.optionalKey(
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
                  ).annotate({ title: "discounts_data_param" }),
                ).check(Schema.isMaxLength(20)),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.check(Schema.isMaxCodePoints(500)),
                ),
              ),
              period: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    end: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("min_item_period_end"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_end" }),
                    start: Schema.StructWithRest(
                      Schema.Struct({
                        timestamp: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        type: Schema.Union([
                          Schema.Literal("max_item_period_start"),
                          Schema.Literal("now"),
                          Schema.Literal("timestamp"),
                        ]),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "invoice_item_period_start" }),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "invoice_item_period" }),
              ),
              price: Schema.optionalKey(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ),
              price_data: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    currency: Schema.String.annotate({ format: "currency" }),
                    product: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                ).annotate({
                  title: "one_time_price_data_with_negative_amounts",
                }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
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
          ).annotate({ title: "add_invoice_item_entry" }),
        )
          .annotate({
            description:
              "A list of prices and quantities that will generate invoice items appended to the next invoice for this subscription. You may pass up to 20 items.",
          })
          .check(Schema.isMaxLength(20)),
      ),
      application_fee_percent: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://docs.stripe.com/connect/subscriptions#collect-fees).",
        }),
      ),
      automatic_tax: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
          title: "automatic_tax_config",
          description:
            "Automatic tax settings for this subscription. We recommend you only include this parameter when the existing value is being changed.",
        }),
      ),
      billing_cycle_anchor: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Literal("unchanged"),
        ]).annotate({
          description:
            "Either `now` or `unchanged`. Setting the value to `now` resets the subscription's billing cycle anchor to the current time. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).",
        }),
      ),
      billing_thresholds: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              amount_gte: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(50).annotate({
                    expected: "a value greater than or equal to 50",
                  }),
                  Schema.isLessThanOrEqualTo(99999999999999).annotate({
                    expected: "a value less than or equal to 99999999999999",
                  }),
                ),
              ),
              reset_billing_cycle_anchor: Schema.optionalKey(Schema.Boolean),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "billing_thresholds_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. When updating, pass an empty string to remove previously-defined thresholds.",
        }),
      ),
      cancel_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Literal(""),
          Schema.Union([
            Schema.Literal("max_billed_until"),
            Schema.Literal("max_period_end"),
            Schema.Literal("min_period_end"),
          ]),
        ]).annotate({
          description:
            "A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.",
        }),
      ),
      cancel_at_period_end: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicate whether this subscription should cancel at the end of the current period (`current_period_end`).",
        }),
      ),
      cancellation_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            comment: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
            ),
            feedback: Schema.optionalKey(
              Schema.Union([
                Schema.Literal(""),
                Schema.Literal("customer_service"),
                Schema.Literal("low_quality"),
                Schema.Literal("missing_features"),
                Schema.Literal("other"),
                Schema.Literal("switched_service"),
                Schema.Literal("too_complex"),
                Schema.Literal("too_expensive"),
                Schema.Literal("unused"),
              ]),
            ),
            feedback_option: Schema.optionalKey(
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
          title: "cancellation_details_param",
          description: "Details about why this subscription was cancelled",
        }),
      ),
      collection_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("charge_automatically"),
          Schema.Literal("send_invoice"),
        ]).annotate({
          description:
            "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this subscription at the end of the cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically`.",
        }),
      ),
      days_until_due: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Number of days a customer has to pay invoices generated by this subscription. Valid only for subscriptions where `collection_method` is set to `send_invoice`.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1826).annotate({
            expected: "a value less than or equal to 1826",
          }),
        ),
      ),
      default_payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the default payment method for the subscription. It must belong to the customer associated with the subscription. This takes precedence over `default_source`. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source). For subscriptions created by Checkout Sessions with Managed Payments enabled, you can't update this field directly through the API. Customers can update it through the Customer Portal.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      default_source: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "ID of the default payment source for the subscription. It must belong to the customer associated with the subscription and be in a chargeable state. If `default_payment_method` is also set, `default_payment_method` will take precedence. If neither are set, invoices will use the customer's [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) or [default_source](https://docs.stripe.com/api/customers/object#customer_object-default_source).",
        }),
      ),
      default_tax_rates: Schema.optionalKey(
        Schema.Union([
          Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The tax rates that will apply to any subscription item that does not have `tax_rates` set. Invoices created will have their `default_tax_rates` populated from the subscription. Pass an empty string to remove previously-defined tax rates.",
        }),
      ),
      discounts: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                coupon: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                discount: Schema.optionalKey(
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
            ).annotate({ title: "discounts_data_param" }),
          ).check(Schema.isMaxLength(20)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The coupons to redeem into discounts for the subscription. A populated array overwrites the existing discounts on the subscription. If not specified or empty array, it leaves the subscription's discounts unchanged. If empty string, it clears the subscription's discounts.",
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
                      value: Schema.String.check(Schema.isMaxCodePoints(140)),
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
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(1500)),
                Schema.Literal(""),
              ]),
            ),
            footer: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.Literal(""),
              ]),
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
        ).annotate({
          title: "invoice_settings_update_param",
          description:
            "All invoices will be billed using the specified settings.",
        }),
      ),
      items: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              billing_thresholds: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      usage_gte: Schema.Number.check(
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
                  ).annotate({ title: "item_billing_thresholds_param" }),
                  Schema.Literal(""),
                ]),
              ),
              clear_usage: Schema.optionalKey(Schema.Boolean),
              current_trial: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    trial_offer: Schema.String.check(
                      Schema.isMaxCodePoints(5000),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "current_trial_param" }),
              ),
              deleted: Schema.optionalKey(Schema.Boolean),
              discounts: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        coupon: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        discount: Schema.optionalKey(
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
                    ).annotate({ title: "discounts_data_param" }),
                  ).check(Schema.isMaxLength(20)),
                  Schema.Literal(""),
                ]),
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
                    product: Schema.String.check(Schema.isMaxCodePoints(5000)),
                    recurring: Schema.StructWithRest(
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
                ).annotate({ title: "recurring_price_data" }),
              ),
              quantity: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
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
          ).annotate({ title: "subscription_item_update_params" }),
        )
          .annotate({
            description:
              "A list of up to 20 subscription items, each with an attached price.",
          })
          .check(Schema.isMaxLength(100)),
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
      off_session: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `false` (on-session).",
        }),
      ),
      pause_collection: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              behavior: Schema.Union([
                Schema.Literal("keep_as_draft"),
                Schema.Literal("mark_uncollectible"),
                Schema.Literal("void"),
              ]),
              resumes_at: Schema.optionalKey(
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
          ).annotate({ title: "pause_collection_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).",
        }),
      ),
      payment_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("allow_incomplete"),
          Schema.Literal("default_incomplete"),
          Schema.Literal("error_if_incomplete"),
          Schema.Literal("pending_if_incomplete"),
        ]).annotate({
          description:
            "Controls how Stripe handles payment when a subscription update requires payment and `collection_method=charge_automatically`.",
        }),
      ),
      payment_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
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
                                  Schema.Union([
                                    Schema.Literal("business"),
                                    Schema.Literal("personal"),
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
                            ).annotate({ title: "mandate_options_param" }),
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
                        title: "invoice_payment_method_options_param",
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
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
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
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                  ),
                                  registration_number: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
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
                              ).annotate({ title: "company_details_param" }),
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  blik: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          mandate_options: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                expires_at: Schema.optionalKey(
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
                            ).annotate({
                              title:
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  card: Schema.optionalKey(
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
                                      expected:
                                        "a value greater than or equal to 1",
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
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(200),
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
                          request_three_d_secure: Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("any"),
                              Schema.Literal("automatic"),
                              Schema.Literal("challenge"),
                            ]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                  ).annotate({
                                    title: "eu_bank_transfer_param",
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.String),
                              }),
                              [
                                Schema.Record(
                                  Schema.String,
                                  Schema.Json.annotate({
                                    expected: "JSON value",
                                  }),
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
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  konbini: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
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
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1).annotate({
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                purpose: Schema.optionalKey(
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
                            ).annotate({ title: "mandate_options_param" }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({
                        title: "invoice_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  pix: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          expires_after_seconds: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(60).annotate({
                                expected: "a value greater than or equal to 60",
                              }),
                              Schema.isLessThanOrEqualTo(1209600).annotate({
                                expected:
                                  "a value less than or equal to 1209600",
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
                                      expected:
                                        "a value greater than or equal to 1",
                                    }),
                                  ),
                                ),
                                amount_includes_iof: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("always"),
                                    Schema.Literal("never"),
                                  ]),
                                ),
                                end_date: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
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
                                "subscription_payment_method_options_mandate_options_param",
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
                        title: "subscription_payment_method_options_param",
                      }),
                      Schema.Literal(""),
                    ]),
                  ),
                  sepa_debit: Schema.optionalKey(
                    Schema.Union([
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                      expected:
                                        "a value greater than or equal to 1",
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
                                  Schema.String.check(
                                    Schema.isMaxCodePoints(20),
                                  ),
                                ),
                                end_date: Schema.optionalKey(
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
                      ).annotate({
                        title: "subscription_payment_method_options_param",
                      }),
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
                                    title:
                                      "invoice_linked_account_options_filters_param",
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
                              title: "invoice_linked_account_options_param",
                            }),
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
                        title: "invoice_payment_method_options_param",
                      }),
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
                  Schema.Union([
                    Schema.Literal("ach_credit_transfer"),
                    Schema.Literal("ach_debit"),
                    Schema.Literal("acss_debit"),
                    Schema.Literal("affirm"),
                    Schema.Literal("alipay"),
                    Schema.Literal("amazon_pay"),
                    Schema.Literal("au_becs_debit"),
                    Schema.Literal("bacs_debit"),
                    Schema.Literal("bancontact"),
                    Schema.Literal("billie"),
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
                    Schema.Literal("jp_credit_transfer"),
                    Schema.Literal("kakao_pay"),
                    Schema.Literal("klarna"),
                    Schema.Literal("konbini"),
                    Schema.Literal("kr_card"),
                    Schema.Literal("link"),
                    Schema.Literal("mb_way"),
                    Schema.Literal("multibanco"),
                    Schema.Literal("naver_pay"),
                    Schema.Literal("nz_bank_account"),
                    Schema.Literal("p24"),
                    Schema.Literal("pay_by_bank"),
                    Schema.Literal("payco"),
                    Schema.Literal("paynow"),
                    Schema.Literal("paypal"),
                    Schema.Literal("payto"),
                    Schema.Literal("pix"),
                    Schema.Literal("promptpay"),
                    Schema.Literal("revolut_pay"),
                    Schema.Literal("satispay"),
                    Schema.Literal("sepa_credit_transfer"),
                    Schema.Literal("sepa_debit"),
                    Schema.Literal("sequra"),
                    Schema.Literal("sofort"),
                    Schema.Literal("swish"),
                    Schema.Literal("twint"),
                    Schema.Literal("upi"),
                    Schema.Literal("us_bank_account"),
                    Schema.Literal("wechat_pay"),
                  ]),
                ),
                Schema.Literal(""),
              ]),
            ),
            save_default_payment_method: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("off"),
                Schema.Literal("on_subscription"),
              ]),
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
            "Payment settings to pass to invoices created by the subscription.",
        }),
      ),
      pending_invoice_item_interval: Schema.optionalKey(
        Schema.Union([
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
          Schema.Literal(""),
        ]).annotate({
          description:
            "Specifies an interval for how often to bill for any pending invoice items. It is analogous to calling [Create an invoice](/api/invoices/create) for the given subscription at the specified interval.",
        }),
      ),
      proration_behavior: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("always_invoice"),
          Schema.Literal("create_prorations"),
          Schema.Literal("none"),
        ]).annotate({
          description:
            "Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.",
        }),
      ),
      proration_date: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "If set, prorations will be calculated as though the subscription was updated at the given time. This can be used to apply exactly the same prorations that were previewed with the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint. `proration_date` can also be used to implement custom proration logic, such as prorating by day instead of by second, by providing the time that you wish to use for proration calculations.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      transfer_data: Schema.optionalKey(
        Schema.Union([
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
          Schema.Literal(""),
        ]).annotate({
          description:
            "If specified, the funds from the subscription's invoices will be transferred to the destination and the ID of the resulting transfers will be found on the resulting charges. This will be unset if you POST an empty value.",
        }),
      ),
      trial_end: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("now"),
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ]).annotate({
          description:
            "Unix timestamp representing the end of the trial period the customer will get before being charged for the first time. This will always overwrite any trials that might apply via a subscribed plan. If set, trial_end will override the default trial period of the plan the customer is being subscribed to. The special value `now` can be provided to end the customer's trial immediately. Can be at most two years from `billing_cycle_anchor`.",
        }),
      ),
      trial_from_plan: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Indicates if a plan's `trial_period_days` should be applied to the subscription. Setting `trial_end` per subscription is preferred, and this defaults to `false`. Setting this flag to `true` together with `trial_end` is not allowed. See [Using trial periods on subscriptions](https://docs.stripe.com/billing/subscriptions/trials/free-trials) to learn more.",
        }),
      ),
      trial_settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            end_behavior: Schema.StructWithRest(
              Schema.Struct({
                billing_cycle_anchor: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("now"),
                    Schema.Literal("unchanged"),
                  ]),
                ),
                missing_payment_method: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("cancel"),
                    Schema.Literal("create_invoice"),
                    Schema.Literal("pause"),
                  ]),
                ),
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
        ).annotate({
          title: "trial_settings_config",
          description: "Settings related to subscription trials.",
        }),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
  typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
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
      invoice_now: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Can be set to `true` if `at_period_end` is not set to `true`. Will generate a final invoice that invoices for any un-invoiced metered usage and new/pending proration invoice items.",
        }),
      ),
      prorate: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Can be set to `true` if `at_period_end` is not set to `true`. Will generate a proration invoice item that credits remaining unused time until the subscription period end.",
        }),
      ),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput =
  GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput;
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      subscription_exposed_id: Schema.String.check(
        Schema.isMaxCodePoints(5000),
      ),
    }),
  );
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput.Type;
export const GetCustomersCustomerTaxIdsInput =
  GetCustomersCustomerCashBalanceTransactionsInput;
export type GetCustomersCustomerTaxIdsInput =
  typeof GetCustomersCustomerTaxIdsInput.Type;
export const PostCustomersCustomerTaxIdsInput =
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
          "Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`, `gb_vat`, `ge_vat`, `gh_tin`, `gi_tin`, `gn_nif`, `hk_br`, `hr_oib`, `hu_tin`, `ic_nif`, `id_npwp`, `il_vat`, `in_gst`, `is_kt`, `is_vat`, `it_cf`, `jp_cn`, `jp_rn`, `jp_trn`, `ke_pin`, `kg_tin`, `kh_tin`, `kr_brn`, `kz_bin`, `la_tin`, `li_uid`, `li_vat`, `lk_vat`, `ma_vat`, `md_cf`, `md_vat`, `me_pib`, `mk_vat`, `mr_nif`, `mu_vat`, `mx_rfc`, `my_frp`, `my_itn`, `my_sst`, `mz_nuit`, `ng_tin`, `no_vat`, `no_voec`, `np_pan`, `nz_bn`, `nz_gst`, `om_vat`, `pe_ruc`, `ph_tin`, `pl_nip`, `pt_nif`, `py_ruc`, `ro_tin`, `rs_pib`, `ru_inn`, `ru_kpp`, `sa_vat`, `sg_gst`, `sg_uen`, `si_tin`, `sm_coe`, `sn_ninea`, `sr_fin`, `sv_nit`, `th_vat`, `tj_tin`, `tr_tin`, `tt_bir`, `tt_vat`, `tw_vat`, `tz_vat`, `ua_vat`, `ug_tin`, `us_ein`, `uy_ruc`, `uz_tin`, `uz_vat`, `ve_rif`, `vn_tin`, `za_vat`, `zm_tin`, or `zw_tin`",
      }),
      value: Schema.String.annotate({ description: "Value of the tax ID." }),
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostCustomersCustomerTaxIdsInput =
  typeof PostCustomersCustomerTaxIdsInput.Type;
export const GetCustomersCustomerTaxIdsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String,
    }),
  );
export type GetCustomersCustomerTaxIdsIdInput =
  typeof GetCustomersCustomerTaxIdsIdInput.Type;
export const DeleteCustomersCustomerTaxIdsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      id: Schema.String,
    }),
  );
export type DeleteCustomersCustomerTaxIdsIdInput =
  typeof DeleteCustomersCustomerTaxIdsIdInput.Type;
export const DeleteCustomersCustomerOutput = /* @__PURE__ */ initializeSchema(
  () => Stripedeleted_customer,
);
export type DeleteCustomersCustomerOutput =
  typeof DeleteCustomersCustomerOutput.Type;
export const DeleteCustomersCustomerTaxIdsIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_tax_id);
export type DeleteCustomersCustomerTaxIdsIdOutput =
  typeof DeleteCustomersCustomerTaxIdsIdOutput.Type;
export const GetCustomersCustomerCashBalanceOutput =
  /* @__PURE__ */ initializeSchema(() => Stripecash_balance);
export type GetCustomersCustomerCashBalanceOutput =
  typeof GetCustomersCustomerCashBalanceOutput.Type;
export const PostCustomersCustomerCashBalanceOutput =
  GetCustomersCustomerCashBalanceOutput;
export type PostCustomersCustomerCashBalanceOutput =
  typeof PostCustomersCustomerCashBalanceOutput.Type;
export const GetCustomersCustomerTaxIdsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetax_id).annotate({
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
    ).annotate({ title: "TaxIDsList", description: "" }),
  );
export type GetCustomersCustomerTaxIdsOutput =
  typeof GetCustomersCustomerTaxIdsOutput.Type;
export const PostCustomersCustomerTaxIdsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripetax_id);
export type PostCustomersCustomerTaxIdsOutput =
  typeof PostCustomersCustomerTaxIdsOutput.Type;
export const GetCustomersCustomerTaxIdsIdOutput =
  PostCustomersCustomerTaxIdsOutput;
export type GetCustomersCustomerTaxIdsIdOutput =
  typeof GetCustomersCustomerTaxIdsIdOutput.Type;
export const GetCustomersCustomerCardsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripecard),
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
    ).annotate({ title: "CardList", description: "" }),
);
export type GetCustomersCustomerCardsOutput =
  typeof GetCustomersCustomerCardsOutput.Type;
export const GetCustomersCustomerCardsIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripecard);
export type GetCustomersCustomerCardsIdOutput =
  typeof GetCustomersCustomerCardsIdOutput.Type;
export const PostCustomersCustomerFundingInstructionsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripefunding_instructions);
export type PostCustomersCustomerFundingInstructionsOutput =
  typeof PostCustomersCustomerFundingInstructionsOutput.Type;
export const GetCustomersCustomerDiscountOutput =
  /* @__PURE__ */ initializeSchema(() => Stripediscount);
export type GetCustomersCustomerDiscountOutput =
  typeof GetCustomersCustomerDiscountOutput.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
  GetCustomersCustomerDiscountOutput;
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput.Type;
export const DeleteCustomersCustomerDiscountOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_discount);
export type DeleteCustomersCustomerDiscountOutput =
  typeof DeleteCustomersCustomerDiscountOutput.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
  DeleteCustomersCustomerDiscountOutput;
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput.Type;
export const GetCustomersCustomerCashBalanceTransactionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripecustomer_cash_balance_transaction).annotate({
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
      title: "Cash Balance Transaction List",
      description:
        "Customers with certain payments enabled have a cash balance, representing funds that were paid\nby the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions\nrepresent when funds are moved into or out of this balance. This includes funding by the customer, allocation\nto payments, and refunds to the customer.",
    }),
  );
export type GetCustomersCustomerCashBalanceTransactionsOutput =
  typeof GetCustomersCustomerCashBalanceTransactionsOutput.Type;
export const GetCustomersCustomerCashBalanceTransactionsTransactionOutput =
  /* @__PURE__ */ initializeSchema(
    () => Stripecustomer_cash_balance_transaction,
  );
export type GetCustomersCustomerCashBalanceTransactionsTransactionOutput =
  typeof GetCustomersCustomerCashBalanceTransactionsTransactionOutput.Type;
export const GetCustomersError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetCustomersError = typeof GetCustomersError.Type;
export const PostCustomersError = GetCustomersError;
export type PostCustomersError = typeof PostCustomersError.Type;
export const GetCustomersSearchError = GetCustomersError;
export type GetCustomersSearchError = typeof GetCustomersSearchError.Type;
export const GetCustomersCustomerError = GetCustomersError;
export type GetCustomersCustomerError = typeof GetCustomersCustomerError.Type;
export const PostCustomersCustomerError = GetCustomersError;
export type PostCustomersCustomerError = typeof PostCustomersCustomerError.Type;
export const DeleteCustomersCustomerError = GetCustomersError;
export type DeleteCustomersCustomerError =
  typeof DeleteCustomersCustomerError.Type;
export const GetCustomersCustomerBalanceTransactionsError = GetCustomersError;
export type GetCustomersCustomerBalanceTransactionsError =
  typeof GetCustomersCustomerBalanceTransactionsError.Type;
export const PostCustomersCustomerBalanceTransactionsError = GetCustomersError;
export type PostCustomersCustomerBalanceTransactionsError =
  typeof PostCustomersCustomerBalanceTransactionsError.Type;
export const GetCustomersCustomerBalanceTransactionsTransactionError =
  GetCustomersError;
export type GetCustomersCustomerBalanceTransactionsTransactionError =
  typeof GetCustomersCustomerBalanceTransactionsTransactionError.Type;
export const PostCustomersCustomerBalanceTransactionsTransactionError =
  GetCustomersError;
export type PostCustomersCustomerBalanceTransactionsTransactionError =
  typeof PostCustomersCustomerBalanceTransactionsTransactionError.Type;
export const GetCustomersCustomerBankAccountsError = GetCustomersError;
export type GetCustomersCustomerBankAccountsError =
  typeof GetCustomersCustomerBankAccountsError.Type;
export const PostCustomersCustomerBankAccountsError = GetCustomersError;
export type PostCustomersCustomerBankAccountsError =
  typeof PostCustomersCustomerBankAccountsError.Type;
export const GetCustomersCustomerBankAccountsIdError = GetCustomersError;
export type GetCustomersCustomerBankAccountsIdError =
  typeof GetCustomersCustomerBankAccountsIdError.Type;
export const PostCustomersCustomerBankAccountsIdError = GetCustomersError;
export type PostCustomersCustomerBankAccountsIdError =
  typeof PostCustomersCustomerBankAccountsIdError.Type;
export const DeleteCustomersCustomerBankAccountsIdError = GetCustomersError;
export type DeleteCustomersCustomerBankAccountsIdError =
  typeof DeleteCustomersCustomerBankAccountsIdError.Type;
export const PostCustomersCustomerBankAccountsIdVerifyError = GetCustomersError;
export type PostCustomersCustomerBankAccountsIdVerifyError =
  typeof PostCustomersCustomerBankAccountsIdVerifyError.Type;
export const GetCustomersCustomerCardsError = GetCustomersError;
export type GetCustomersCustomerCardsError =
  typeof GetCustomersCustomerCardsError.Type;
export const PostCustomersCustomerCardsError = GetCustomersError;
export type PostCustomersCustomerCardsError =
  typeof PostCustomersCustomerCardsError.Type;
export const GetCustomersCustomerCardsIdError = GetCustomersError;
export type GetCustomersCustomerCardsIdError =
  typeof GetCustomersCustomerCardsIdError.Type;
export const PostCustomersCustomerCardsIdError = GetCustomersError;
export type PostCustomersCustomerCardsIdError =
  typeof PostCustomersCustomerCardsIdError.Type;
export const DeleteCustomersCustomerCardsIdError = GetCustomersError;
export type DeleteCustomersCustomerCardsIdError =
  typeof DeleteCustomersCustomerCardsIdError.Type;
export const GetCustomersCustomerCashBalanceError = GetCustomersError;
export type GetCustomersCustomerCashBalanceError =
  typeof GetCustomersCustomerCashBalanceError.Type;
export const PostCustomersCustomerCashBalanceError = GetCustomersError;
export type PostCustomersCustomerCashBalanceError =
  typeof PostCustomersCustomerCashBalanceError.Type;
export const GetCustomersCustomerCashBalanceTransactionsError =
  GetCustomersError;
export type GetCustomersCustomerCashBalanceTransactionsError =
  typeof GetCustomersCustomerCashBalanceTransactionsError.Type;
export const GetCustomersCustomerCashBalanceTransactionsTransactionError =
  GetCustomersError;
export type GetCustomersCustomerCashBalanceTransactionsTransactionError =
  typeof GetCustomersCustomerCashBalanceTransactionsTransactionError.Type;
export const GetCustomersCustomerDiscountError = GetCustomersError;
export type GetCustomersCustomerDiscountError =
  typeof GetCustomersCustomerDiscountError.Type;
export const DeleteCustomersCustomerDiscountError = GetCustomersError;
export type DeleteCustomersCustomerDiscountError =
  typeof DeleteCustomersCustomerDiscountError.Type;
export const PostCustomersCustomerFundingInstructionsError = GetCustomersError;
export type PostCustomersCustomerFundingInstructionsError =
  typeof PostCustomersCustomerFundingInstructionsError.Type;
export const GetCustomersCustomerPaymentMethodsError = GetCustomersError;
export type GetCustomersCustomerPaymentMethodsError =
  typeof GetCustomersCustomerPaymentMethodsError.Type;
export const GetCustomersCustomerPaymentMethodsPaymentMethodError =
  GetCustomersError;
export type GetCustomersCustomerPaymentMethodsPaymentMethodError =
  typeof GetCustomersCustomerPaymentMethodsPaymentMethodError.Type;
export const GetCustomersCustomerSourcesError = GetCustomersError;
export type GetCustomersCustomerSourcesError =
  typeof GetCustomersCustomerSourcesError.Type;
export const PostCustomersCustomerSourcesError = GetCustomersError;
export type PostCustomersCustomerSourcesError =
  typeof PostCustomersCustomerSourcesError.Type;
export const GetCustomersCustomerSourcesIdError = GetCustomersError;
export type GetCustomersCustomerSourcesIdError =
  typeof GetCustomersCustomerSourcesIdError.Type;
export const PostCustomersCustomerSourcesIdError = GetCustomersError;
export type PostCustomersCustomerSourcesIdError =
  typeof PostCustomersCustomerSourcesIdError.Type;
export const DeleteCustomersCustomerSourcesIdError = GetCustomersError;
export type DeleteCustomersCustomerSourcesIdError =
  typeof DeleteCustomersCustomerSourcesIdError.Type;
export const PostCustomersCustomerSourcesIdVerifyError = GetCustomersError;
export type PostCustomersCustomerSourcesIdVerifyError =
  typeof PostCustomersCustomerSourcesIdVerifyError.Type;
export const GetCustomersCustomerSubscriptionsError = GetCustomersError;
export type GetCustomersCustomerSubscriptionsError =
  typeof GetCustomersCustomerSubscriptionsError.Type;
export const PostCustomersCustomerSubscriptionsError = GetCustomersError;
export type PostCustomersCustomerSubscriptionsError =
  typeof PostCustomersCustomerSubscriptionsError.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  GetCustomersError;
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdError.Type;
export const PostCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  GetCustomersError;
export type PostCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdError.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  GetCustomersError;
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdError =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdError.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError =
  GetCustomersError;
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError =
  GetCustomersError;
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError.Type;
export const GetCustomersCustomerTaxIdsError = GetCustomersError;
export type GetCustomersCustomerTaxIdsError =
  typeof GetCustomersCustomerTaxIdsError.Type;
export const PostCustomersCustomerTaxIdsError = GetCustomersError;
export type PostCustomersCustomerTaxIdsError =
  typeof PostCustomersCustomerTaxIdsError.Type;
export const GetCustomersCustomerTaxIdsIdError = GetCustomersError;
export type GetCustomersCustomerTaxIdsIdError =
  typeof GetCustomersCustomerTaxIdsIdError.Type;
export const DeleteCustomersCustomerTaxIdsIdError = GetCustomersError;
export type DeleteCustomersCustomerTaxIdsIdError =
  typeof DeleteCustomersCustomerTaxIdsIdError.Type;
export const GetCustomersCustomerPaymentMethodsOutput =
  /* @__PURE__ */ initializeSchema(() =>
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
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "CustomerPaymentMethodResourceList", description: "" }),
  );
export type GetCustomersCustomerPaymentMethodsOutput =
  typeof GetCustomersCustomerPaymentMethodsOutput.Type;
export const GetCustomersCustomerPaymentMethodsPaymentMethodOutput =
  /* @__PURE__ */ initializeSchema(() => Stripepayment_method);
export type GetCustomersCustomerPaymentMethodsPaymentMethodOutput =
  typeof GetCustomersCustomerPaymentMethodsPaymentMethodOutput.Type;
export const GetCustomersCustomerSubscriptionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripesubscription).annotate({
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
    ).annotate({ title: "SubscriptionList", description: "" }),
  );
export type GetCustomersCustomerSubscriptionsOutput =
  typeof GetCustomersCustomerSubscriptionsOutput.Type;
export const PostCustomersCustomerSubscriptionsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripesubscription);
export type PostCustomersCustomerSubscriptionsOutput =
  typeof PostCustomersCustomerSubscriptionsOutput.Type;
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  PostCustomersCustomerSubscriptionsOutput;
export type GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput.Type;
export const PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  PostCustomersCustomerSubscriptionsOutput;
export type PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput.Type;
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  PostCustomersCustomerSubscriptionsOutput;
export type DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
  typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput.Type;
export const GetCustomersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecustomer),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_12),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "CustomerResourceCustomerList", description: "" }),
);
export type GetCustomersOutput = typeof GetCustomersOutput.Type;
export const PostCustomersOutput = /* @__PURE__ */ initializeSchema(
  () => Stripecustomer,
);
export type PostCustomersOutput = typeof PostCustomersOutput.Type;
export const GetCustomersSearchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecustomer),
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
export type GetCustomersSearchOutput = typeof GetCustomersSearchOutput.Type;
export const GetCustomersCustomerOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Stripecustomer, Stripedeleted_customer]),
);
export type GetCustomersCustomerOutput = typeof GetCustomersCustomerOutput.Type;
export const PostCustomersCustomerOutput = PostCustomersOutput;
export type PostCustomersCustomerOutput =
  typeof PostCustomersCustomerOutput.Type;
export const GetCustomersCustomerBankAccountsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripebank_account).annotate({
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
    ).annotate({ title: "BankAccountList", description: "" }),
  );
export type GetCustomersCustomerBankAccountsOutput =
  typeof GetCustomersCustomerBankAccountsOutput.Type;
export const GetCustomersCustomerBankAccountsIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripebank_account);
export type GetCustomersCustomerBankAccountsIdOutput =
  typeof GetCustomersCustomerBankAccountsIdOutput.Type;
export const PostCustomersCustomerBankAccountsIdOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripecard, Stripebank_account, Stripesource]),
  );
export type PostCustomersCustomerBankAccountsIdOutput =
  typeof PostCustomersCustomerBankAccountsIdOutput.Type;
export const PostCustomersCustomerBankAccountsIdVerifyOutput =
  GetCustomersCustomerBankAccountsIdOutput;
export type PostCustomersCustomerBankAccountsIdVerifyOutput =
  typeof PostCustomersCustomerBankAccountsIdVerifyOutput.Type;
export const PostCustomersCustomerCardsIdOutput =
  PostCustomersCustomerBankAccountsIdOutput;
export type PostCustomersCustomerCardsIdOutput =
  typeof PostCustomersCustomerCardsIdOutput.Type;
export const GetCustomersCustomerSourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.Union([Stripebank_account, Stripecard, Stripesource]).annotate(
            { title: "Polymorphic" },
          ),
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
    ).annotate({ title: "ApmsSourcesSourceList", description: "" }),
  );
export type GetCustomersCustomerSourcesOutput =
  typeof GetCustomersCustomerSourcesOutput.Type;
export const PostCustomersCustomerSourcesIdOutput =
  PostCustomersCustomerBankAccountsIdOutput;
export type PostCustomersCustomerSourcesIdOutput =
  typeof PostCustomersCustomerSourcesIdOutput.Type;
export const PostCustomersCustomerSourcesIdVerifyOutput =
  GetCustomersCustomerBankAccountsIdOutput;
export type PostCustomersCustomerSourcesIdVerifyOutput =
  typeof PostCustomersCustomerSourcesIdVerifyOutput.Type;
export const PostCustomersCustomerBankAccountsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripepayment_source);
export type PostCustomersCustomerBankAccountsOutput =
  typeof PostCustomersCustomerBankAccountsOutput.Type;
export const DeleteCustomersCustomerBankAccountsIdOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripepayment_source, Stripedeleted_payment_source]),
  );
export type DeleteCustomersCustomerBankAccountsIdOutput =
  typeof DeleteCustomersCustomerBankAccountsIdOutput.Type;
export const PostCustomersCustomerCardsOutput =
  PostCustomersCustomerBankAccountsOutput;
export type PostCustomersCustomerCardsOutput =
  typeof PostCustomersCustomerCardsOutput.Type;
export const DeleteCustomersCustomerCardsIdOutput =
  DeleteCustomersCustomerBankAccountsIdOutput;
export type DeleteCustomersCustomerCardsIdOutput =
  typeof DeleteCustomersCustomerCardsIdOutput.Type;
export const PostCustomersCustomerSourcesOutput =
  PostCustomersCustomerBankAccountsOutput;
export type PostCustomersCustomerSourcesOutput =
  typeof PostCustomersCustomerSourcesOutput.Type;
export const GetCustomersCustomerSourcesIdOutput =
  PostCustomersCustomerBankAccountsOutput;
export type GetCustomersCustomerSourcesIdOutput =
  typeof GetCustomersCustomerSourcesIdOutput.Type;
export const DeleteCustomersCustomerSourcesIdOutput =
  DeleteCustomersCustomerBankAccountsIdOutput;
export type DeleteCustomersCustomerSourcesIdOutput =
  typeof DeleteCustomersCustomerSourcesIdOutput.Type;
export const GetCustomersCustomerBalanceTransactionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripecustomer_balance_transaction).annotate({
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
    ).annotate({ title: "CustomerBalanceTransactionList", description: "" }),
  );
export type GetCustomersCustomerBalanceTransactionsOutput =
  typeof GetCustomersCustomerBalanceTransactionsOutput.Type;
export const PostCustomersCustomerBalanceTransactionsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripecustomer_balance_transaction);
export type PostCustomersCustomerBalanceTransactionsOutput =
  typeof PostCustomersCustomerBalanceTransactionsOutput.Type;
export const GetCustomersCustomerBalanceTransactionsTransactionOutput =
  PostCustomersCustomerBalanceTransactionsOutput;
export type GetCustomersCustomerBalanceTransactionsTransactionOutput =
  typeof GetCustomersCustomerBalanceTransactionsTransactionOutput.Type;
export const PostCustomersCustomerBalanceTransactionsTransactionOutput =
  PostCustomersCustomerBalanceTransactionsOutput;
export type PostCustomersCustomerBalanceTransactionsTransactionOutput =
  typeof PostCustomersCustomerBalanceTransactionsTransactionOutput.Type;

/**
 * The GetCustomersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersOperation: StripeOperation & {
  readonly input: typeof GetCustomersInput;
  readonly output: typeof GetCustomersOutput;
  readonly error: typeof GetCustomersError;
} = {
  name: "GetCustomers",
  method: "GET",
  path: "/v1/customers",
  pathParameters: [],
  queryParameters: [
    "created",
    "email",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "test_clock",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersInput,
  output: GetCustomersOutput,
  error: GetCustomersError,
};
/**
 * The PostCustomersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersOperation: StripeOperation & {
  readonly input: typeof PostCustomersInput;
  readonly output: typeof PostCustomersOutput;
  readonly error: typeof PostCustomersError;
} = {
  name: "PostCustomers",
  method: "POST",
  path: "/v1/customers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersInput,
  output: PostCustomersOutput,
  error: PostCustomersError,
};
/**
 * The GetCustomersSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersSearchOperation: StripeOperation & {
  readonly input: typeof GetCustomersSearchInput;
  readonly output: typeof GetCustomersSearchOutput;
  readonly error: typeof GetCustomersSearchError;
} = {
  name: "GetCustomersSearch",
  method: "GET",
  path: "/v1/customers/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersSearchInput,
  output: GetCustomersSearchOutput,
  error: GetCustomersSearchError,
};
/**
 * The GetCustomersCustomerOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerInput;
  readonly output: typeof GetCustomersCustomerOutput;
  readonly error: typeof GetCustomersCustomerError;
} = {
  name: "GetCustomersCustomer",
  method: "GET",
  path: "/v1/customers/{customer}",
  pathParameters: ["customer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerInput,
  output: GetCustomersCustomerOutput,
  error: GetCustomersCustomerError,
};
/**
 * The PostCustomersCustomerOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerInput;
  readonly output: typeof PostCustomersCustomerOutput;
  readonly error: typeof PostCustomersCustomerError;
} = {
  name: "PostCustomersCustomer",
  method: "POST",
  path: "/v1/customers/{customer}",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerInput,
  output: PostCustomersCustomerOutput,
  error: PostCustomersCustomerError,
};
/**
 * The DeleteCustomersCustomerOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerInput;
  readonly output: typeof DeleteCustomersCustomerOutput;
  readonly error: typeof DeleteCustomersCustomerError;
} = {
  name: "DeleteCustomersCustomer",
  method: "DELETE",
  path: "/v1/customers/{customer}",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerInput,
  output: DeleteCustomersCustomerOutput,
  error: DeleteCustomersCustomerError,
};
/**
 * The GetCustomersCustomerBalanceTransactionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerBalanceTransactionsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerBalanceTransactionsInput;
  readonly output: typeof GetCustomersCustomerBalanceTransactionsOutput;
  readonly error: typeof GetCustomersCustomerBalanceTransactionsError;
} = {
  name: "GetCustomersCustomerBalanceTransactions",
  method: "GET",
  path: "/v1/customers/{customer}/balance_transactions",
  pathParameters: ["customer"],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "invoice",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerBalanceTransactionsInput,
  output: GetCustomersCustomerBalanceTransactionsOutput,
  error: GetCustomersCustomerBalanceTransactionsError,
};
/**
 * The PostCustomersCustomerBalanceTransactionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerBalanceTransactionsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerBalanceTransactionsInput;
  readonly output: typeof PostCustomersCustomerBalanceTransactionsOutput;
  readonly error: typeof PostCustomersCustomerBalanceTransactionsError;
} = {
  name: "PostCustomersCustomerBalanceTransactions",
  method: "POST",
  path: "/v1/customers/{customer}/balance_transactions",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerBalanceTransactionsInput,
  output: PostCustomersCustomerBalanceTransactionsOutput,
  error: PostCustomersCustomerBalanceTransactionsError,
};
/**
 * The GetCustomersCustomerBalanceTransactionsTransactionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerBalanceTransactionsTransactionOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerBalanceTransactionsTransactionInput;
  readonly output: typeof GetCustomersCustomerBalanceTransactionsTransactionOutput;
  readonly error: typeof GetCustomersCustomerBalanceTransactionsTransactionError;
} = {
  name: "GetCustomersCustomerBalanceTransactionsTransaction",
  method: "GET",
  path: "/v1/customers/{customer}/balance_transactions/{transaction}",
  pathParameters: ["customer", "transaction"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerBalanceTransactionsTransactionInput,
  output: GetCustomersCustomerBalanceTransactionsTransactionOutput,
  error: GetCustomersCustomerBalanceTransactionsTransactionError,
};
/**
 * The PostCustomersCustomerBalanceTransactionsTransactionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerBalanceTransactionsTransactionOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerBalanceTransactionsTransactionInput;
  readonly output: typeof PostCustomersCustomerBalanceTransactionsTransactionOutput;
  readonly error: typeof PostCustomersCustomerBalanceTransactionsTransactionError;
} = {
  name: "PostCustomersCustomerBalanceTransactionsTransaction",
  method: "POST",
  path: "/v1/customers/{customer}/balance_transactions/{transaction}",
  pathParameters: ["customer", "transaction"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerBalanceTransactionsTransactionInput,
  output: PostCustomersCustomerBalanceTransactionsTransactionOutput,
  error: PostCustomersCustomerBalanceTransactionsTransactionError,
};
/**
 * The GetCustomersCustomerBankAccountsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerBankAccountsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerBankAccountsInput;
  readonly output: typeof GetCustomersCustomerBankAccountsOutput;
  readonly error: typeof GetCustomersCustomerBankAccountsError;
} = {
  name: "GetCustomersCustomerBankAccounts",
  method: "GET",
  path: "/v1/customers/{customer}/bank_accounts",
  pathParameters: ["customer"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerBankAccountsInput,
  output: GetCustomersCustomerBankAccountsOutput,
  error: GetCustomersCustomerBankAccountsError,
};
/**
 * The PostCustomersCustomerBankAccountsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerBankAccountsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerBankAccountsInput;
  readonly output: typeof PostCustomersCustomerBankAccountsOutput;
  readonly error: typeof PostCustomersCustomerBankAccountsError;
} = {
  name: "PostCustomersCustomerBankAccounts",
  method: "POST",
  path: "/v1/customers/{customer}/bank_accounts",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerBankAccountsInput,
  output: PostCustomersCustomerBankAccountsOutput,
  error: PostCustomersCustomerBankAccountsError,
};
/**
 * The GetCustomersCustomerBankAccountsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerBankAccountsIdOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerBankAccountsIdInput;
  readonly output: typeof GetCustomersCustomerBankAccountsIdOutput;
  readonly error: typeof GetCustomersCustomerBankAccountsIdError;
} = {
  name: "GetCustomersCustomerBankAccountsId",
  method: "GET",
  path: "/v1/customers/{customer}/bank_accounts/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerBankAccountsIdInput,
  output: GetCustomersCustomerBankAccountsIdOutput,
  error: GetCustomersCustomerBankAccountsIdError,
};
/**
 * The PostCustomersCustomerBankAccountsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerBankAccountsIdOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerBankAccountsIdInput;
  readonly output: typeof PostCustomersCustomerBankAccountsIdOutput;
  readonly error: typeof PostCustomersCustomerBankAccountsIdError;
} = {
  name: "PostCustomersCustomerBankAccountsId",
  method: "POST",
  path: "/v1/customers/{customer}/bank_accounts/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerBankAccountsIdInput,
  output: PostCustomersCustomerBankAccountsIdOutput,
  error: PostCustomersCustomerBankAccountsIdError,
};
/**
 * The DeleteCustomersCustomerBankAccountsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerBankAccountsIdOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerBankAccountsIdInput;
  readonly output: typeof DeleteCustomersCustomerBankAccountsIdOutput;
  readonly error: typeof DeleteCustomersCustomerBankAccountsIdError;
} = {
  name: "DeleteCustomersCustomerBankAccountsId",
  method: "DELETE",
  path: "/v1/customers/{customer}/bank_accounts/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerBankAccountsIdInput,
  output: DeleteCustomersCustomerBankAccountsIdOutput,
  error: DeleteCustomersCustomerBankAccountsIdError,
};
/**
 * The PostCustomersCustomerBankAccountsIdVerifyOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerBankAccountsIdVerifyOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerBankAccountsIdVerifyInput;
  readonly output: typeof PostCustomersCustomerBankAccountsIdVerifyOutput;
  readonly error: typeof PostCustomersCustomerBankAccountsIdVerifyError;
} = {
  name: "PostCustomersCustomerBankAccountsIdVerify",
  method: "POST",
  path: "/v1/customers/{customer}/bank_accounts/{id}/verify",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerBankAccountsIdVerifyInput,
  output: PostCustomersCustomerBankAccountsIdVerifyOutput,
  error: PostCustomersCustomerBankAccountsIdVerifyError,
};
/**
 * The GetCustomersCustomerCardsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerCardsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerCardsInput;
  readonly output: typeof GetCustomersCustomerCardsOutput;
  readonly error: typeof GetCustomersCustomerCardsError;
} = {
  name: "GetCustomersCustomerCards",
  method: "GET",
  path: "/v1/customers/{customer}/cards",
  pathParameters: ["customer"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerCardsInput,
  output: GetCustomersCustomerCardsOutput,
  error: GetCustomersCustomerCardsError,
};
/**
 * The PostCustomersCustomerCardsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerCardsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerCardsInput;
  readonly output: typeof PostCustomersCustomerCardsOutput;
  readonly error: typeof PostCustomersCustomerCardsError;
} = {
  name: "PostCustomersCustomerCards",
  method: "POST",
  path: "/v1/customers/{customer}/cards",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerCardsInput,
  output: PostCustomersCustomerCardsOutput,
  error: PostCustomersCustomerCardsError,
};
/**
 * The GetCustomersCustomerCardsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerCardsIdOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerCardsIdInput;
  readonly output: typeof GetCustomersCustomerCardsIdOutput;
  readonly error: typeof GetCustomersCustomerCardsIdError;
} = {
  name: "GetCustomersCustomerCardsId",
  method: "GET",
  path: "/v1/customers/{customer}/cards/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerCardsIdInput,
  output: GetCustomersCustomerCardsIdOutput,
  error: GetCustomersCustomerCardsIdError,
};
/**
 * The PostCustomersCustomerCardsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerCardsIdOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerCardsIdInput;
  readonly output: typeof PostCustomersCustomerCardsIdOutput;
  readonly error: typeof PostCustomersCustomerCardsIdError;
} = {
  name: "PostCustomersCustomerCardsId",
  method: "POST",
  path: "/v1/customers/{customer}/cards/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerCardsIdInput,
  output: PostCustomersCustomerCardsIdOutput,
  error: PostCustomersCustomerCardsIdError,
};
/**
 * The DeleteCustomersCustomerCardsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerCardsIdOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerCardsIdInput;
  readonly output: typeof DeleteCustomersCustomerCardsIdOutput;
  readonly error: typeof DeleteCustomersCustomerCardsIdError;
} = {
  name: "DeleteCustomersCustomerCardsId",
  method: "DELETE",
  path: "/v1/customers/{customer}/cards/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerCardsIdInput,
  output: DeleteCustomersCustomerCardsIdOutput,
  error: DeleteCustomersCustomerCardsIdError,
};
/**
 * The GetCustomersCustomerCashBalanceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerCashBalanceOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerCashBalanceInput;
  readonly output: typeof GetCustomersCustomerCashBalanceOutput;
  readonly error: typeof GetCustomersCustomerCashBalanceError;
} = {
  name: "GetCustomersCustomerCashBalance",
  method: "GET",
  path: "/v1/customers/{customer}/cash_balance",
  pathParameters: ["customer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerCashBalanceInput,
  output: GetCustomersCustomerCashBalanceOutput,
  error: GetCustomersCustomerCashBalanceError,
};
/**
 * The PostCustomersCustomerCashBalanceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerCashBalanceOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerCashBalanceInput;
  readonly output: typeof PostCustomersCustomerCashBalanceOutput;
  readonly error: typeof PostCustomersCustomerCashBalanceError;
} = {
  name: "PostCustomersCustomerCashBalance",
  method: "POST",
  path: "/v1/customers/{customer}/cash_balance",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerCashBalanceInput,
  output: PostCustomersCustomerCashBalanceOutput,
  error: PostCustomersCustomerCashBalanceError,
};
/**
 * The GetCustomersCustomerCashBalanceTransactionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerCashBalanceTransactionsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerCashBalanceTransactionsInput;
  readonly output: typeof GetCustomersCustomerCashBalanceTransactionsOutput;
  readonly error: typeof GetCustomersCustomerCashBalanceTransactionsError;
} = {
  name: "GetCustomersCustomerCashBalanceTransactions",
  method: "GET",
  path: "/v1/customers/{customer}/cash_balance_transactions",
  pathParameters: ["customer"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerCashBalanceTransactionsInput,
  output: GetCustomersCustomerCashBalanceTransactionsOutput,
  error: GetCustomersCustomerCashBalanceTransactionsError,
};
/**
 * The GetCustomersCustomerCashBalanceTransactionsTransactionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerCashBalanceTransactionsTransactionOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerCashBalanceTransactionsTransactionInput;
  readonly output: typeof GetCustomersCustomerCashBalanceTransactionsTransactionOutput;
  readonly error: typeof GetCustomersCustomerCashBalanceTransactionsTransactionError;
} = {
  name: "GetCustomersCustomerCashBalanceTransactionsTransaction",
  method: "GET",
  path: "/v1/customers/{customer}/cash_balance_transactions/{transaction}",
  pathParameters: ["customer", "transaction"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerCashBalanceTransactionsTransactionInput,
  output: GetCustomersCustomerCashBalanceTransactionsTransactionOutput,
  error: GetCustomersCustomerCashBalanceTransactionsTransactionError,
};
/**
 * The GetCustomersCustomerDiscountOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerDiscountOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerDiscountInput;
  readonly output: typeof GetCustomersCustomerDiscountOutput;
  readonly error: typeof GetCustomersCustomerDiscountError;
} = {
  name: "GetCustomersCustomerDiscount",
  method: "GET",
  path: "/v1/customers/{customer}/discount",
  pathParameters: ["customer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerDiscountInput,
  output: GetCustomersCustomerDiscountOutput,
  error: GetCustomersCustomerDiscountError,
};
/**
 * The DeleteCustomersCustomerDiscountOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerDiscountOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerDiscountInput;
  readonly output: typeof DeleteCustomersCustomerDiscountOutput;
  readonly error: typeof DeleteCustomersCustomerDiscountError;
} = {
  name: "DeleteCustomersCustomerDiscount",
  method: "DELETE",
  path: "/v1/customers/{customer}/discount",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerDiscountInput,
  output: DeleteCustomersCustomerDiscountOutput,
  error: DeleteCustomersCustomerDiscountError,
};
/**
 * The PostCustomersCustomerFundingInstructionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerFundingInstructionsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerFundingInstructionsInput;
  readonly output: typeof PostCustomersCustomerFundingInstructionsOutput;
  readonly error: typeof PostCustomersCustomerFundingInstructionsError;
} = {
  name: "PostCustomersCustomerFundingInstructions",
  method: "POST",
  path: "/v1/customers/{customer}/funding_instructions",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerFundingInstructionsInput,
  output: PostCustomersCustomerFundingInstructionsOutput,
  error: PostCustomersCustomerFundingInstructionsError,
};
/**
 * The GetCustomersCustomerPaymentMethodsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerPaymentMethodsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerPaymentMethodsInput;
  readonly output: typeof GetCustomersCustomerPaymentMethodsOutput;
  readonly error: typeof GetCustomersCustomerPaymentMethodsError;
} = {
  name: "GetCustomersCustomerPaymentMethods",
  method: "GET",
  path: "/v1/customers/{customer}/payment_methods",
  pathParameters: ["customer"],
  queryParameters: [
    "allow_redisplay",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "type",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerPaymentMethodsInput,
  output: GetCustomersCustomerPaymentMethodsOutput,
  error: GetCustomersCustomerPaymentMethodsError,
};
/**
 * The GetCustomersCustomerPaymentMethodsPaymentMethodOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerPaymentMethodsPaymentMethodOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerPaymentMethodsPaymentMethodInput;
  readonly output: typeof GetCustomersCustomerPaymentMethodsPaymentMethodOutput;
  readonly error: typeof GetCustomersCustomerPaymentMethodsPaymentMethodError;
} = {
  name: "GetCustomersCustomerPaymentMethodsPaymentMethod",
  method: "GET",
  path: "/v1/customers/{customer}/payment_methods/{payment_method}",
  pathParameters: ["customer", "payment_method"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerPaymentMethodsPaymentMethodInput,
  output: GetCustomersCustomerPaymentMethodsPaymentMethodOutput,
  error: GetCustomersCustomerPaymentMethodsPaymentMethodError,
};
/**
 * The GetCustomersCustomerSourcesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerSourcesOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerSourcesInput;
  readonly output: typeof GetCustomersCustomerSourcesOutput;
  readonly error: typeof GetCustomersCustomerSourcesError;
} = {
  name: "GetCustomersCustomerSources",
  method: "GET",
  path: "/v1/customers/{customer}/sources",
  pathParameters: ["customer"],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "object",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerSourcesInput,
  output: GetCustomersCustomerSourcesOutput,
  error: GetCustomersCustomerSourcesError,
};
/**
 * The PostCustomersCustomerSourcesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerSourcesOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerSourcesInput;
  readonly output: typeof PostCustomersCustomerSourcesOutput;
  readonly error: typeof PostCustomersCustomerSourcesError;
} = {
  name: "PostCustomersCustomerSources",
  method: "POST",
  path: "/v1/customers/{customer}/sources",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerSourcesInput,
  output: PostCustomersCustomerSourcesOutput,
  error: PostCustomersCustomerSourcesError,
};
/**
 * The GetCustomersCustomerSourcesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerSourcesIdOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerSourcesIdInput;
  readonly output: typeof GetCustomersCustomerSourcesIdOutput;
  readonly error: typeof GetCustomersCustomerSourcesIdError;
} = {
  name: "GetCustomersCustomerSourcesId",
  method: "GET",
  path: "/v1/customers/{customer}/sources/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerSourcesIdInput,
  output: GetCustomersCustomerSourcesIdOutput,
  error: GetCustomersCustomerSourcesIdError,
};
/**
 * The PostCustomersCustomerSourcesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerSourcesIdOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerSourcesIdInput;
  readonly output: typeof PostCustomersCustomerSourcesIdOutput;
  readonly error: typeof PostCustomersCustomerSourcesIdError;
} = {
  name: "PostCustomersCustomerSourcesId",
  method: "POST",
  path: "/v1/customers/{customer}/sources/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerSourcesIdInput,
  output: PostCustomersCustomerSourcesIdOutput,
  error: PostCustomersCustomerSourcesIdError,
};
/**
 * The DeleteCustomersCustomerSourcesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerSourcesIdOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerSourcesIdInput;
  readonly output: typeof DeleteCustomersCustomerSourcesIdOutput;
  readonly error: typeof DeleteCustomersCustomerSourcesIdError;
} = {
  name: "DeleteCustomersCustomerSourcesId",
  method: "DELETE",
  path: "/v1/customers/{customer}/sources/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerSourcesIdInput,
  output: DeleteCustomersCustomerSourcesIdOutput,
  error: DeleteCustomersCustomerSourcesIdError,
};
/**
 * The PostCustomersCustomerSourcesIdVerifyOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerSourcesIdVerifyOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerSourcesIdVerifyInput;
  readonly output: typeof PostCustomersCustomerSourcesIdVerifyOutput;
  readonly error: typeof PostCustomersCustomerSourcesIdVerifyError;
} = {
  name: "PostCustomersCustomerSourcesIdVerify",
  method: "POST",
  path: "/v1/customers/{customer}/sources/{id}/verify",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerSourcesIdVerifyInput,
  output: PostCustomersCustomerSourcesIdVerifyOutput,
  error: PostCustomersCustomerSourcesIdVerifyError,
};
/**
 * The GetCustomersCustomerSubscriptionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerSubscriptionsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerSubscriptionsInput;
  readonly output: typeof GetCustomersCustomerSubscriptionsOutput;
  readonly error: typeof GetCustomersCustomerSubscriptionsError;
} = {
  name: "GetCustomersCustomerSubscriptions",
  method: "GET",
  path: "/v1/customers/{customer}/subscriptions",
  pathParameters: ["customer"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerSubscriptionsInput,
  output: GetCustomersCustomerSubscriptionsOutput,
  error: GetCustomersCustomerSubscriptionsError,
};
/**
 * The PostCustomersCustomerSubscriptionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerSubscriptionsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerSubscriptionsInput;
  readonly output: typeof PostCustomersCustomerSubscriptionsOutput;
  readonly error: typeof PostCustomersCustomerSubscriptionsError;
} = {
  name: "PostCustomersCustomerSubscriptions",
  method: "POST",
  path: "/v1/customers/{customer}/subscriptions",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerSubscriptionsInput,
  output: PostCustomersCustomerSubscriptionsOutput,
  error: PostCustomersCustomerSubscriptionsError,
};
/**
 * The GetCustomersCustomerSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdError;
} = {
  name: "GetCustomersCustomerSubscriptionsSubscriptionExposedId",
  method: "GET",
  path: "/v1/customers/{customer}/subscriptions/{subscription_exposed_id}",
  pathParameters: ["customer", "subscription_exposed_id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  output: GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput,
  error: GetCustomersCustomerSubscriptionsSubscriptionExposedIdError,
};
/**
 * The PostCustomersCustomerSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof PostCustomersCustomerSubscriptionsSubscriptionExposedIdError;
} = {
  name: "PostCustomersCustomerSubscriptionsSubscriptionExposedId",
  method: "POST",
  path: "/v1/customers/{customer}/subscriptions/{subscription_exposed_id}",
  pathParameters: ["customer", "subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  output: PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput,
  error: PostCustomersCustomerSubscriptionsSubscriptionExposedIdError,
};
/**
 * The DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput;
  readonly output: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput;
  readonly error: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdError;
} = {
  name: "DeleteCustomersCustomerSubscriptionsSubscriptionExposedId",
  method: "DELETE",
  path: "/v1/customers/{customer}/subscriptions/{subscription_exposed_id}",
  pathParameters: ["customer", "subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  output: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput,
  error: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdError,
};
/**
 * The GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput;
  readonly output: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput;
  readonly error: typeof GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError;
} = {
  name: "GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount",
  method: "GET",
  path: "/v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount",
  pathParameters: ["customer", "subscription_exposed_id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput,
  output: GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput,
  error: GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError,
};
/**
 * The DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput;
  readonly output: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput;
  readonly error: typeof DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError;
} = {
  name: "DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount",
  method: "DELETE",
  path: "/v1/customers/{customer}/subscriptions/{subscription_exposed_id}/discount",
  pathParameters: ["customer", "subscription_exposed_id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput,
  output:
    DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput,
  error: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountError,
};
/**
 * The GetCustomersCustomerTaxIdsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerTaxIdsOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerTaxIdsInput;
  readonly output: typeof GetCustomersCustomerTaxIdsOutput;
  readonly error: typeof GetCustomersCustomerTaxIdsError;
} = {
  name: "GetCustomersCustomerTaxIds",
  method: "GET",
  path: "/v1/customers/{customer}/tax_ids",
  pathParameters: ["customer"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerTaxIdsInput,
  output: GetCustomersCustomerTaxIdsOutput,
  error: GetCustomersCustomerTaxIdsError,
};
/**
 * The PostCustomersCustomerTaxIdsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostCustomersCustomerTaxIdsOperation: StripeOperation & {
  readonly input: typeof PostCustomersCustomerTaxIdsInput;
  readonly output: typeof PostCustomersCustomerTaxIdsOutput;
  readonly error: typeof PostCustomersCustomerTaxIdsError;
} = {
  name: "PostCustomersCustomerTaxIds",
  method: "POST",
  path: "/v1/customers/{customer}/tax_ids",
  pathParameters: ["customer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostCustomersCustomerTaxIdsInput,
  output: PostCustomersCustomerTaxIdsOutput,
  error: PostCustomersCustomerTaxIdsError,
};
/**
 * The GetCustomersCustomerTaxIdsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetCustomersCustomerTaxIdsIdOperation: StripeOperation & {
  readonly input: typeof GetCustomersCustomerTaxIdsIdInput;
  readonly output: typeof GetCustomersCustomerTaxIdsIdOutput;
  readonly error: typeof GetCustomersCustomerTaxIdsIdError;
} = {
  name: "GetCustomersCustomerTaxIdsId",
  method: "GET",
  path: "/v1/customers/{customer}/tax_ids/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetCustomersCustomerTaxIdsIdInput,
  output: GetCustomersCustomerTaxIdsIdOutput,
  error: GetCustomersCustomerTaxIdsIdError,
};
/**
 * The DeleteCustomersCustomerTaxIdsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteCustomersCustomerTaxIdsIdOperation: StripeOperation & {
  readonly input: typeof DeleteCustomersCustomerTaxIdsIdInput;
  readonly output: typeof DeleteCustomersCustomerTaxIdsIdOutput;
  readonly error: typeof DeleteCustomersCustomerTaxIdsIdError;
} = {
  name: "DeleteCustomersCustomerTaxIdsId",
  method: "DELETE",
  path: "/v1/customers/{customer}/tax_ids/{id}",
  pathParameters: ["customer", "id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteCustomersCustomerTaxIdsIdInput,
  output: DeleteCustomersCustomerTaxIdsIdOutput,
  error: DeleteCustomersCustomerTaxIdsIdError,
};
/**
 * The makeCustomersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCustomersClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetCustomers function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomers = Effect.fn("customers.GetCustomers")(function* (
    input: GetCustomersInput,
  ) {
    const response: GetCustomersOutput = yield* client.invoke(
      GetCustomersOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomers function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomers = Effect.fn("customers.PostCustomers")(function* (
    input: PostCustomersInput,
  ) {
    const response: PostCustomersOutput = yield* client.invoke(
      PostCustomersOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersSearch = Effect.fn("customers.GetCustomersSearch")(
    function* (input: GetCustomersSearchInput) {
      const response: GetCustomersSearchOutput = yield* client.invoke(
        GetCustomersSearchOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetCustomersCustomer function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomer = Effect.fn("customers.GetCustomersCustomer")(
    function* (input: GetCustomersCustomerInput) {
      const response: GetCustomersCustomerOutput = yield* client.invoke(
        GetCustomersCustomerOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostCustomersCustomer function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomer = Effect.fn("customers.PostCustomersCustomer")(
    function* (input: PostCustomersCustomerInput) {
      const response: PostCustomersCustomerOutput = yield* client.invoke(
        PostCustomersCustomerOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The DeleteCustomersCustomer function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomer = Effect.fn(
    "customers.DeleteCustomersCustomer",
  )(function* (input: DeleteCustomersCustomerInput) {
    const response: DeleteCustomersCustomerOutput = yield* client.invoke(
      DeleteCustomersCustomerOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersCustomerBalanceTransactions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerBalanceTransactions = Effect.fn(
    "customers.GetCustomersCustomerBalanceTransactions",
  )(function* (input: GetCustomersCustomerBalanceTransactionsInput) {
    const response: GetCustomersCustomerBalanceTransactionsOutput =
      yield* client.invoke(
        GetCustomersCustomerBalanceTransactionsOperation,
        input,
      );
    return response;
  });
  /**
   * The PostCustomersCustomerBalanceTransactions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerBalanceTransactions = Effect.fn(
    "customers.PostCustomersCustomerBalanceTransactions",
  )(function* (input: PostCustomersCustomerBalanceTransactionsInput) {
    const response: PostCustomersCustomerBalanceTransactionsOutput =
      yield* client.invoke(
        PostCustomersCustomerBalanceTransactionsOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerBalanceTransactionsTransaction function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerBalanceTransactionsTransaction = Effect.fn(
    "customers.GetCustomersCustomerBalanceTransactionsTransaction",
  )(function* (input: GetCustomersCustomerBalanceTransactionsTransactionInput) {
    const response: GetCustomersCustomerBalanceTransactionsTransactionOutput =
      yield* client.invoke(
        GetCustomersCustomerBalanceTransactionsTransactionOperation,
        input,
      );
    return response;
  });
  /**
   * The PostCustomersCustomerBalanceTransactionsTransaction function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerBalanceTransactionsTransaction = Effect.fn(
    "customers.PostCustomersCustomerBalanceTransactionsTransaction",
  )(function* (
    input: PostCustomersCustomerBalanceTransactionsTransactionInput,
  ) {
    const response: PostCustomersCustomerBalanceTransactionsTransactionOutput =
      yield* client.invoke(
        PostCustomersCustomerBalanceTransactionsTransactionOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerBankAccounts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerBankAccounts = Effect.fn(
    "customers.GetCustomersCustomerBankAccounts",
  )(function* (input: GetCustomersCustomerBankAccountsInput) {
    const response: GetCustomersCustomerBankAccountsOutput =
      yield* client.invoke(GetCustomersCustomerBankAccountsOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerBankAccounts function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerBankAccounts = Effect.fn(
    "customers.PostCustomersCustomerBankAccounts",
  )(function* (input: PostCustomersCustomerBankAccountsInput) {
    const response: PostCustomersCustomerBankAccountsOutput =
      yield* client.invoke(PostCustomersCustomerBankAccountsOperation, input);
    return response;
  });
  /**
   * The GetCustomersCustomerBankAccountsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerBankAccountsId = Effect.fn(
    "customers.GetCustomersCustomerBankAccountsId",
  )(function* (input: GetCustomersCustomerBankAccountsIdInput) {
    const response: GetCustomersCustomerBankAccountsIdOutput =
      yield* client.invoke(GetCustomersCustomerBankAccountsIdOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerBankAccountsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerBankAccountsId = Effect.fn(
    "customers.PostCustomersCustomerBankAccountsId",
  )(function* (input: PostCustomersCustomerBankAccountsIdInput) {
    const response: PostCustomersCustomerBankAccountsIdOutput =
      yield* client.invoke(PostCustomersCustomerBankAccountsIdOperation, input);
    return response;
  });
  /**
   * The DeleteCustomersCustomerBankAccountsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerBankAccountsId = Effect.fn(
    "customers.DeleteCustomersCustomerBankAccountsId",
  )(function* (input: DeleteCustomersCustomerBankAccountsIdInput) {
    const response: DeleteCustomersCustomerBankAccountsIdOutput =
      yield* client.invoke(
        DeleteCustomersCustomerBankAccountsIdOperation,
        input,
      );
    return response;
  });
  /**
   * The PostCustomersCustomerBankAccountsIdVerify function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerBankAccountsIdVerify = Effect.fn(
    "customers.PostCustomersCustomerBankAccountsIdVerify",
  )(function* (input: PostCustomersCustomerBankAccountsIdVerifyInput) {
    const response: PostCustomersCustomerBankAccountsIdVerifyOutput =
      yield* client.invoke(
        PostCustomersCustomerBankAccountsIdVerifyOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerCards function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerCards = Effect.fn(
    "customers.GetCustomersCustomerCards",
  )(function* (input: GetCustomersCustomerCardsInput) {
    const response: GetCustomersCustomerCardsOutput = yield* client.invoke(
      GetCustomersCustomerCardsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomersCustomerCards function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerCards = Effect.fn(
    "customers.PostCustomersCustomerCards",
  )(function* (input: PostCustomersCustomerCardsInput) {
    const response: PostCustomersCustomerCardsOutput = yield* client.invoke(
      PostCustomersCustomerCardsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersCustomerCardsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerCardsId = Effect.fn(
    "customers.GetCustomersCustomerCardsId",
  )(function* (input: GetCustomersCustomerCardsIdInput) {
    const response: GetCustomersCustomerCardsIdOutput = yield* client.invoke(
      GetCustomersCustomerCardsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomersCustomerCardsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerCardsId = Effect.fn(
    "customers.PostCustomersCustomerCardsId",
  )(function* (input: PostCustomersCustomerCardsIdInput) {
    const response: PostCustomersCustomerCardsIdOutput = yield* client.invoke(
      PostCustomersCustomerCardsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteCustomersCustomerCardsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerCardsId = Effect.fn(
    "customers.DeleteCustomersCustomerCardsId",
  )(function* (input: DeleteCustomersCustomerCardsIdInput) {
    const response: DeleteCustomersCustomerCardsIdOutput = yield* client.invoke(
      DeleteCustomersCustomerCardsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersCustomerCashBalance function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerCashBalance = Effect.fn(
    "customers.GetCustomersCustomerCashBalance",
  )(function* (input: GetCustomersCustomerCashBalanceInput) {
    const response: GetCustomersCustomerCashBalanceOutput =
      yield* client.invoke(GetCustomersCustomerCashBalanceOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerCashBalance function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerCashBalance = Effect.fn(
    "customers.PostCustomersCustomerCashBalance",
  )(function* (input: PostCustomersCustomerCashBalanceInput) {
    const response: PostCustomersCustomerCashBalanceOutput =
      yield* client.invoke(PostCustomersCustomerCashBalanceOperation, input);
    return response;
  });
  /**
   * The GetCustomersCustomerCashBalanceTransactions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerCashBalanceTransactions = Effect.fn(
    "customers.GetCustomersCustomerCashBalanceTransactions",
  )(function* (input: GetCustomersCustomerCashBalanceTransactionsInput) {
    const response: GetCustomersCustomerCashBalanceTransactionsOutput =
      yield* client.invoke(
        GetCustomersCustomerCashBalanceTransactionsOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerCashBalanceTransactionsTransaction function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerCashBalanceTransactionsTransaction = Effect.fn(
    "customers.GetCustomersCustomerCashBalanceTransactionsTransaction",
  )(function* (
    input: GetCustomersCustomerCashBalanceTransactionsTransactionInput,
  ) {
    const response: GetCustomersCustomerCashBalanceTransactionsTransactionOutput =
      yield* client.invoke(
        GetCustomersCustomerCashBalanceTransactionsTransactionOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerDiscount function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerDiscount = Effect.fn(
    "customers.GetCustomersCustomerDiscount",
  )(function* (input: GetCustomersCustomerDiscountInput) {
    const response: GetCustomersCustomerDiscountOutput = yield* client.invoke(
      GetCustomersCustomerDiscountOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteCustomersCustomerDiscount function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerDiscount = Effect.fn(
    "customers.DeleteCustomersCustomerDiscount",
  )(function* (input: DeleteCustomersCustomerDiscountInput) {
    const response: DeleteCustomersCustomerDiscountOutput =
      yield* client.invoke(DeleteCustomersCustomerDiscountOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerFundingInstructions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerFundingInstructions = Effect.fn(
    "customers.PostCustomersCustomerFundingInstructions",
  )(function* (input: PostCustomersCustomerFundingInstructionsInput) {
    const response: PostCustomersCustomerFundingInstructionsOutput =
      yield* client.invoke(
        PostCustomersCustomerFundingInstructionsOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerPaymentMethods function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerPaymentMethods = Effect.fn(
    "customers.GetCustomersCustomerPaymentMethods",
  )(function* (input: GetCustomersCustomerPaymentMethodsInput) {
    const response: GetCustomersCustomerPaymentMethodsOutput =
      yield* client.invoke(GetCustomersCustomerPaymentMethodsOperation, input);
    return response;
  });
  /**
   * The GetCustomersCustomerPaymentMethodsPaymentMethod function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerPaymentMethodsPaymentMethod = Effect.fn(
    "customers.GetCustomersCustomerPaymentMethodsPaymentMethod",
  )(function* (input: GetCustomersCustomerPaymentMethodsPaymentMethodInput) {
    const response: GetCustomersCustomerPaymentMethodsPaymentMethodOutput =
      yield* client.invoke(
        GetCustomersCustomerPaymentMethodsPaymentMethodOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerSources function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerSources = Effect.fn(
    "customers.GetCustomersCustomerSources",
  )(function* (input: GetCustomersCustomerSourcesInput) {
    const response: GetCustomersCustomerSourcesOutput = yield* client.invoke(
      GetCustomersCustomerSourcesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomersCustomerSources function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerSources = Effect.fn(
    "customers.PostCustomersCustomerSources",
  )(function* (input: PostCustomersCustomerSourcesInput) {
    const response: PostCustomersCustomerSourcesOutput = yield* client.invoke(
      PostCustomersCustomerSourcesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersCustomerSourcesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerSourcesId = Effect.fn(
    "customers.GetCustomersCustomerSourcesId",
  )(function* (input: GetCustomersCustomerSourcesIdInput) {
    const response: GetCustomersCustomerSourcesIdOutput = yield* client.invoke(
      GetCustomersCustomerSourcesIdOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomersCustomerSourcesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerSourcesId = Effect.fn(
    "customers.PostCustomersCustomerSourcesId",
  )(function* (input: PostCustomersCustomerSourcesIdInput) {
    const response: PostCustomersCustomerSourcesIdOutput = yield* client.invoke(
      PostCustomersCustomerSourcesIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteCustomersCustomerSourcesId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerSourcesId = Effect.fn(
    "customers.DeleteCustomersCustomerSourcesId",
  )(function* (input: DeleteCustomersCustomerSourcesIdInput) {
    const response: DeleteCustomersCustomerSourcesIdOutput =
      yield* client.invoke(DeleteCustomersCustomerSourcesIdOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerSourcesIdVerify function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerSourcesIdVerify = Effect.fn(
    "customers.PostCustomersCustomerSourcesIdVerify",
  )(function* (input: PostCustomersCustomerSourcesIdVerifyInput) {
    const response: PostCustomersCustomerSourcesIdVerifyOutput =
      yield* client.invoke(
        PostCustomersCustomerSourcesIdVerifyOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerSubscriptions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerSubscriptions = Effect.fn(
    "customers.GetCustomersCustomerSubscriptions",
  )(function* (input: GetCustomersCustomerSubscriptionsInput) {
    const response: GetCustomersCustomerSubscriptionsOutput =
      yield* client.invoke(GetCustomersCustomerSubscriptionsOperation, input);
    return response;
  });
  /**
   * The PostCustomersCustomerSubscriptions function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerSubscriptions = Effect.fn(
    "customers.PostCustomersCustomerSubscriptions",
  )(function* (input: PostCustomersCustomerSubscriptionsInput) {
    const response: PostCustomersCustomerSubscriptionsOutput =
      yield* client.invoke(PostCustomersCustomerSubscriptionsOperation, input);
    return response;
  });
  /**
   * The GetCustomersCustomerSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerSubscriptionsSubscriptionExposedId = Effect.fn(
    "customers.GetCustomersCustomerSubscriptionsSubscriptionExposedId",
  )(function* (
    input: GetCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  ) {
    const response: GetCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        GetCustomersCustomerSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The PostCustomersCustomerSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerSubscriptionsSubscriptionExposedId = Effect.fn(
    "customers.PostCustomersCustomerSubscriptionsSubscriptionExposedId",
  )(function* (
    input: PostCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  ) {
    const response: PostCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        PostCustomersCustomerSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The DeleteCustomersCustomerSubscriptionsSubscriptionExposedId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerSubscriptionsSubscriptionExposedId = Effect.fn(
    "customers.DeleteCustomersCustomerSubscriptionsSubscriptionExposedId",
  )(function* (
    input: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdInput,
  ) {
    const response: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOutput =
      yield* client.invoke(
        DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdOperation,
        input,
      );
    return response;
  });
  /**
   * The GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount =
    Effect.fn(
      "customers.GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount",
    )(function* (
      input: GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput,
    ) {
      const response: GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
        yield* client.invoke(
          GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation,
          input,
        );
      return response;
    });
  /**
   * The DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount =
    Effect.fn(
      "customers.DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount",
    )(function* (
      input: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountInput,
    ) {
      const response: DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOutput =
        yield* client.invoke(
          DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscountOperation,
          input,
        );
      return response;
    });
  /**
   * The GetCustomersCustomerTaxIds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerTaxIds = Effect.fn(
    "customers.GetCustomersCustomerTaxIds",
  )(function* (input: GetCustomersCustomerTaxIdsInput) {
    const response: GetCustomersCustomerTaxIdsOutput = yield* client.invoke(
      GetCustomersCustomerTaxIdsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCustomersCustomerTaxIds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCustomersCustomerTaxIds = Effect.fn(
    "customers.PostCustomersCustomerTaxIds",
  )(function* (input: PostCustomersCustomerTaxIdsInput) {
    const response: PostCustomersCustomerTaxIdsOutput = yield* client.invoke(
      PostCustomersCustomerTaxIdsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetCustomersCustomerTaxIdsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCustomersCustomerTaxIdsId = Effect.fn(
    "customers.GetCustomersCustomerTaxIdsId",
  )(function* (input: GetCustomersCustomerTaxIdsIdInput) {
    const response: GetCustomersCustomerTaxIdsIdOutput = yield* client.invoke(
      GetCustomersCustomerTaxIdsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteCustomersCustomerTaxIdsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteCustomersCustomerTaxIdsId = Effect.fn(
    "customers.DeleteCustomersCustomerTaxIdsId",
  )(function* (input: DeleteCustomersCustomerTaxIdsIdInput) {
    const response: DeleteCustomersCustomerTaxIdsIdOutput =
      yield* client.invoke(DeleteCustomersCustomerTaxIdsIdOperation, input);
    return response;
  });
  return {
    GetCustomers,
    PostCustomers,
    GetCustomersSearch,
    GetCustomersCustomer,
    PostCustomersCustomer,
    DeleteCustomersCustomer,
    GetCustomersCustomerBalanceTransactions,
    PostCustomersCustomerBalanceTransactions,
    GetCustomersCustomerBalanceTransactionsTransaction,
    PostCustomersCustomerBalanceTransactionsTransaction,
    GetCustomersCustomerBankAccounts,
    PostCustomersCustomerBankAccounts,
    GetCustomersCustomerBankAccountsId,
    PostCustomersCustomerBankAccountsId,
    DeleteCustomersCustomerBankAccountsId,
    PostCustomersCustomerBankAccountsIdVerify,
    GetCustomersCustomerCards,
    PostCustomersCustomerCards,
    GetCustomersCustomerCardsId,
    PostCustomersCustomerCardsId,
    DeleteCustomersCustomerCardsId,
    GetCustomersCustomerCashBalance,
    PostCustomersCustomerCashBalance,
    GetCustomersCustomerCashBalanceTransactions,
    GetCustomersCustomerCashBalanceTransactionsTransaction,
    GetCustomersCustomerDiscount,
    DeleteCustomersCustomerDiscount,
    PostCustomersCustomerFundingInstructions,
    GetCustomersCustomerPaymentMethods,
    GetCustomersCustomerPaymentMethodsPaymentMethod,
    GetCustomersCustomerSources,
    PostCustomersCustomerSources,
    GetCustomersCustomerSourcesId,
    PostCustomersCustomerSourcesId,
    DeleteCustomersCustomerSourcesId,
    PostCustomersCustomerSourcesIdVerify,
    GetCustomersCustomerSubscriptions,
    PostCustomersCustomerSubscriptions,
    GetCustomersCustomerSubscriptionsSubscriptionExposedId,
    PostCustomersCustomerSubscriptionsSubscriptionExposedId,
    DeleteCustomersCustomerSubscriptionsSubscriptionExposedId,
    GetCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount,
    DeleteCustomersCustomerSubscriptionsSubscriptionExposedIdDiscount,
    GetCustomersCustomerTaxIds,
    PostCustomersCustomerTaxIds,
    GetCustomersCustomerTaxIdsId,
    DeleteCustomersCustomerTaxIdsId,
  };
});
