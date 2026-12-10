// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaccount } from "./accounts.js";
import {
  Stripebilling_bill_resource_invoice_item_parents_invoice_item_parent,
  Stripebilling_bill_resource_invoicing_parents_invoice_parent,
  Stripebilling_bill_resource_invoicing_pricing_pricing,
  Stripebilling_bill_resource_invoicing_taxes_tax,
  Stripebilling_credit_balance_transaction,
} from "./billing.js";
import { Stripetax_id, Stripetax_rate } from "./catalog.js";
import { Stripecharge } from "./charges.js";
import {
  Stripeaddress,
  Stripeapi_errors,
  Stripeapplication,
  Stripeautomatic_tax,
  Stripeconnect_account_reference,
  Stripecredited_items_invoice_line_items,
  Stripedeleted_application,
  Stripedeleted_discount,
  Stripedeleted_invoice,
  Stripedeleted_tax_id,
  Stripediscount,
  Stripediscounts_resource_discount_amount,
  Stripeinvoicing_rule,
  Stripeline_item,
  Stripeline_items_tax_amount,
  Stripeproration_details,
  Stripeshipping,
  Stripeshipping_rate,
  Stripetest_helpers_test_clock,
} from "./common.js";
import { Stripecustomer, Stripedeleted_customer } from "./customers.js";
import { Stripepayment_intent } from "./paymentIntents.js";
import { Stripepayment_method } from "./paymentMethods.js";
import { Stripebank_account, Stripecard } from "./paymentSources.js";
import { Stripepayment_record } from "./payments.js";
import { Stripesource } from "./sources.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripeinvoice_line_item_period = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        end: Schema.Number.annotate({
          description:
            "The end of the period, which must be greater than or equal to the start. This value is inclusive.",
          format: "unix-time",
        }).check(Schema.isInt()),
        start: Schema.Number.annotate({
          description: "The start of the period. This value is inclusive.",
          format: "unix-time",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoice_line_item_period",
      title: "InvoiceLineItemPeriod",
      description: "",
    }),
);
export type Stripeinvoice_line_item_period =
  typeof Stripeinvoice_line_item_period.Type;
export const Stripeinvoices_resource_confirmation_secret =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        client_secret: Schema.String.annotate({
          description:
            "The client_secret of the payment that Stripe creates for the invoice after finalization.",
        }).check(Schema.isMaxCodePoints(5000)),
        type: Schema.String.annotate({
          description:
            "The type of client_secret. Currently this is always payment_intent, referencing the default payment_intent that Stripe creates during invoice finalization",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoices_resource_confirmation_secret",
      title: "InvoicesResourceConfirmationSecret",
      description: "",
    }),
  );
export type Stripeinvoices_resource_confirmation_secret =
  typeof Stripeinvoices_resource_confirmation_secret.Type;
export const Stripeinvoice_setting_custom_field =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({
          description: "The name of the custom field.",
        }).check(Schema.isMaxCodePoints(5000)),
        value: Schema.String.annotate({
          description: "The value of the custom field.",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoice_setting_custom_field",
      title: "InvoiceSettingCustomField",
      description: "",
    }),
  );
export type Stripeinvoice_setting_custom_field =
  typeof Stripeinvoice_setting_custom_field.Type;
export const Stripeinvoices_resource_invoice_tax_id =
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
      identifier: "Stripeinvoices_resource_invoice_tax_id",
      title: "InvoicesResourceInvoiceTaxID",
      description: "",
    }),
  );
export type Stripeinvoices_resource_invoice_tax_id =
  typeof Stripeinvoices_resource_invoice_tax_id.Type;
export const Stripeinvoices_resource_from_invoice =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        action: Schema.String.annotate({
          description:
            "The relation between this invoice and the cloned invoice",
        }).check(Schema.isMaxCodePoints(5000)),
        invoice: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend((): Schema.Codec<Stripeinvoice> => Stripeinvoice),
        ]).annotate({ description: "The invoice that was cloned." }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoices_resource_from_invoice",
      title: "InvoicesResourceFromInvoice",
      description: "",
    }),
  );
export type Stripeinvoices_resource_from_invoice = {
  readonly action: typeof Schema.String.Type;
  readonly invoice: typeof Schema.String.Type | Stripeinvoice;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_resource_status_transitions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        finalized_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The time that the invoice draft was finalized.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        marked_uncollectible_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The time that the invoice was marked uncollectible.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        paid_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The time that the invoice was paid.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        voided_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The time that the invoice was voided.",
              format: "unix-time",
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
      identifier: "Stripeinvoices_resource_status_transitions",
      title: "InvoicesResourceStatusTransitions",
      description: "",
    }),
  );
export type Stripeinvoices_resource_status_transitions =
  typeof Stripeinvoices_resource_status_transitions.Type;
export const Stripeinvoice_setting_customer_rendering_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_tax_display: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        template: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "ID of the invoice rendering template to be used for this customer's invoices. If set, the template will be used on all invoices for this customer unless a template is set directly on the invoice.",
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
      identifier: "Stripeinvoice_setting_customer_rendering_options",
      title: "InvoiceSettingCustomerRenderingOptions",
      description: "",
    }),
  );
export type Stripeinvoice_setting_customer_rendering_options =
  typeof Stripeinvoice_setting_customer_rendering_options.Type;
export const Stripeinvoices_payments_invoice_payment_status_transitions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        canceled_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The time that the payment was canceled.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        paid_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "The time that the payment succeeded.",
              format: "unix-time",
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
      identifier: "Stripeinvoices_payments_invoice_payment_status_transitions",
      title: "InvoicesPaymentsInvoicePaymentStatusTransitions",
      description: "",
    }),
  );
export type Stripeinvoices_payments_invoice_payment_status_transitions =
  typeof Stripeinvoices_payments_invoice_payment_status_transitions.Type;
export const Stripeinvoice_rendering_pdf = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        page_size: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("a4"),
              Schema.Literal("auto"),
              Schema.Literal("letter"),
            ]).annotate({
              description:
                "Page size of invoice pdf. Options include a4, letter, and auto. If set to auto, page size will be switched to a4 or letter based on customer locale.",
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
      identifier: "Stripeinvoice_rendering_pdf",
      title: "Invoice Rendering Pdf Resource",
      description: "",
    }),
);
export type Stripeinvoice_rendering_pdf =
  typeof Stripeinvoice_rendering_pdf.Type;
export const Stripeinvoices_resource_uncollectible_status_details =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reason: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("max_payment_attempts"),
              Schema.Literal("payment_not_received"),
              Schema.Literal("subscription_canceled"),
              Schema.Literal("subscription_paused"),
              Schema.Literal("user_forgiven"),
            ]).annotate({
              description: "The reason why the invoice is uncollectible.",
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
      identifier: "Stripeinvoices_resource_uncollectible_status_details",
      title: "InvoicesResourceUncollectibleStatusDetails",
      description: "",
    }),
  );
export type Stripeinvoices_resource_uncollectible_status_details =
  typeof Stripeinvoices_resource_uncollectible_status_details.Type;
export const Stripeinvoice_item_threshold_reason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        line_item_ids: Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "The IDs of the line items that triggered the threshold invoice.",
        }),
        usage_gte: Schema.Number.annotate({
          description:
            "The quantity threshold boundary that applied to the given line item.",
        }).check(Schema.isInt()),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoice_item_threshold_reason",
      title: "InvoiceItemThresholdReason",
      description: "",
    }),
  );
export type Stripeinvoice_item_threshold_reason =
  typeof Stripeinvoice_item_threshold_reason.Type;
export const Stripeinvoice_setting_checkout_rendering_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_tax_display: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        template: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "ID of the invoice rendering template to be used for the generated invoice.",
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
      identifier: "Stripeinvoice_setting_checkout_rendering_options",
      title: "invoice_setting_checkout_rendering_options",
      description: "",
    }),
  );
export type Stripeinvoice_setting_checkout_rendering_options =
  typeof Stripeinvoice_setting_checkout_rendering_options.Type;
export const Stripeinvoice_payment_method_options_bancontact =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        preferred_language: Schema.Union([
          Schema.Literal("de"),
          Schema.Literal("en"),
          Schema.Literal("fr"),
          Schema.Literal("nl"),
        ]).annotate({
          description:
            "Preferred language of the Bancontact authorization page that the customer is redirected to.",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoice_payment_method_options_bancontact",
      title: "invoice_payment_method_options_bancontact",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_bancontact =
  typeof Stripeinvoice_payment_method_options_bancontact.Type;
export const Stripeinvoice_payment_method_options_konbini =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripeinvoice_payment_method_options_konbini",
      title: "invoice_payment_method_options_konbini",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_konbini =
  typeof Stripeinvoice_payment_method_options_konbini.Type;
export const Stripeinvoice_payment_method_options_blik =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripeinvoice_payment_method_options_blik",
      title: "invoice_payment_method_options_blik",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_blik =
  typeof Stripeinvoice_payment_method_options_blik.Type;
export const Stripeinvoice_payment_method_options_pix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount_includes_iof: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("never"),
            ]).annotate({
              description: "Determines if the amount includes the IOF tax.",
            }),
            Schema.Null,
          ]),
        ),
        expires_after_seconds: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).",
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
      identifier: "Stripeinvoice_payment_method_options_pix",
      title: "invoice_payment_method_options_pix",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_pix =
  typeof Stripeinvoice_payment_method_options_pix.Type;
export const Stripeinvoice_payment_method_options_sepa_debit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripeinvoice_payment_method_options_sepa_debit",
      title: "invoice_payment_method_options_sepa_debit",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_sepa_debit =
  typeof Stripeinvoice_payment_method_options_sepa_debit.Type;
export const Stripeinvoice_payment_method_options_acss_debit_mandate_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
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
        "Stripeinvoice_payment_method_options_acss_debit_mandate_options",
      title: "invoice_payment_method_options_acss_debit_mandate_options",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_acss_debit_mandate_options =
  typeof Stripeinvoice_payment_method_options_acss_debit_mandate_options.Type;
export const Stripeinvoice_mandate_options_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "Amount to be charged for future payments, specified in the presentment currency.",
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
                "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
            }),
            Schema.Null,
          ]),
        ),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A description of the mandate or subscription that is meant to be displayed to the customer.",
            }).check(Schema.isMaxCodePoints(200)),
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
      identifier: "Stripeinvoice_mandate_options_card",
      title: "invoice_mandate_options_card",
      description: "",
    }),
  );
export type Stripeinvoice_mandate_options_card =
  typeof Stripeinvoice_mandate_options_card.Type;
export const Stripeinvoice_mandate_options_payto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        amount_type: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("fixed"),
              Schema.Literal("maximum"),
            ]).annotate({ description: "Only `maximum` is supported." }),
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
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripeinvoice_mandate_options_payto",
      title: "invoice_mandate_options_payto",
      description: "",
    }),
  );
export type Stripeinvoice_mandate_options_payto =
  typeof Stripeinvoice_mandate_options_payto.Type;
export const Stripeinvoice_payment_method_options_mandate_options_upi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "Amount to be charged for future payments.",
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
                "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
            }),
            Schema.Null,
          ]),
        ),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A description of the mandate or subscription that is meant to be displayed to the customer.",
            }).check(Schema.isMaxCodePoints(20)),
            Schema.Null,
          ]),
        ),
        end_date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description: "End date of the mandate or subscription.",
              format: "unix-time",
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
      identifier: "Stripeinvoice_payment_method_options_mandate_options_upi",
      title: "invoice_payment_method_options_mandate_options_upi",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_mandate_options_upi =
  typeof Stripeinvoice_payment_method_options_mandate_options_upi.Type;
export const Stripeinvoice_installments_card = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        enabled: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description: "Whether Installments are enabled for this Invoice.",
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
      identifier: "Stripeinvoice_installments_card",
      title: "invoice_installments_card",
      description: "",
    }),
);
export type Stripeinvoice_installments_card =
  typeof Stripeinvoice_installments_card.Type;
export const Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        country: Schema.Union([
          Schema.Literal("BE"),
          Schema.Literal("DE"),
          Schema.Literal("ES"),
          Schema.Literal("FR"),
          Schema.Literal("IE"),
          Schema.Literal("NL"),
        ]).annotate({
          description:
            "The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.",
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
        "Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer",
      title:
        "invoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer =
  typeof Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer.Type;
export const Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters =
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
        "Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters",
      title:
        "invoice_payment_method_options_us_bank_account_linked_account_options_filters",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters =
  typeof Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters.Type;
export const Stripeinvoice_payment_method_options_billie_company_details_registered_address =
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
                "Address line 1 (for example, street, PO Box, or company name).",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Address line 2 (for example, apartment, suite, unit, or building).",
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
        "Stripeinvoice_payment_method_options_billie_company_details_registered_address",
      title:
        "invoice_payment_method_options_billie_company_details_registered_address",
      description: "",
    }),
  );
export type Stripeinvoice_payment_method_options_billie_company_details_registered_address =
  typeof Stripeinvoice_payment_method_options_billie_company_details_registered_address.Type;
export const Stripeinvoice_setting_quote_setting: Schema.Codec<Stripeinvoice_setting_quote_setting> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_setting_quote_setting> =>
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description:
                  "A list of up to 4 custom fields to be displayed on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          days_until_due: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Number of days within which a customer must pay invoices generated by this quote. This value will be `null` for quotes where `collection_method=charge_automatically`.",
              }).check(Schema.isInt()),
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
        identifier: "Stripeinvoice_setting_quote_setting",
        title: "InvoiceSettingQuoteSetting",
        description: "",
      }),
  );
export type Stripeinvoice_setting_quote_setting = {
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly days_until_due?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer: Stripeconnect_account_reference;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_resource_invoice_rendering: Schema.Codec<Stripeinvoices_resource_invoice_rendering> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_resource_invoice_rendering> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_tax_display: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          pdf: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoice_rendering_pdf]).annotate({
                description: "Invoice pdf rendering options",
              }),
              Schema.Null,
            ]),
          ),
          template: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the rendering template that the invoice is formatted by.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          template_version: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Version of the rendering template that the invoice is using.",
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
        identifier: "Stripeinvoices_resource_invoice_rendering",
        title: "InvoicesResourceInvoiceRendering",
        description: "",
      }),
  );
export type Stripeinvoices_resource_invoice_rendering = {
  readonly amount_tax_display?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly pdf?: Stripeinvoice_rendering_pdf | typeof Schema.Null.Type;
  readonly template?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly template_version?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_resource_status_details: Schema.Codec<Stripeinvoices_resource_status_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_resource_status_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          uncollectible: Schema.optionalKey(
            Stripeinvoices_resource_uncollectible_status_details,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoices_resource_status_details",
        title: "InvoicesResourceStatusDetails",
        description: "",
      }),
  );
export type Stripeinvoices_resource_status_details = {
  readonly uncollectible?: Stripeinvoices_resource_uncollectible_status_details;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_threshold_reason: Schema.Codec<Stripeinvoice_threshold_reason> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_threshold_reason> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_gte: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The total invoice amount threshold boundary if it triggered the threshold invoice.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          item_reasons: Schema.Array(
            Stripeinvoice_item_threshold_reason,
          ).annotate({
            description:
              "Indicates which line items triggered a threshold invoice.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_threshold_reason",
        title: "InvoiceThresholdReason",
        description: "",
      }),
  );
export type Stripeinvoice_threshold_reason = {
  readonly amount_gte?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly item_reasons: ReadonlyArray<Stripeinvoice_item_threshold_reason>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_item_proration_credited_items: Schema.Codec<Stripeinvoice_item_proration_credited_items> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_item_proration_credited_items> =>
      Schema.StructWithRest(
        Schema.Struct({
          invoice_item: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When `type` is `invoice_item`, the invoice item id for the debited invoice item corresponding to this credit proration.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          invoice_line_item_details: Schema.optionalKey(
            Stripecredited_items_invoice_line_items,
          ),
          type: Schema.Union([
            Schema.Literal("invoice_item"),
            Schema.Literal("invoice_line_items"),
          ]).annotate({
            description:
              "Whether the credit references a pending invoice item or one or more invoice line items on an invoice.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_item_proration_credited_items",
        title: "InvoiceItemProrationCreditedItems",
        description: "",
      }),
  );
export type Stripeinvoice_item_proration_credited_items = {
  readonly invoice_item?: typeof Schema.String.Type;
  readonly invoice_line_item_details?: Stripecredited_items_invoice_line_items;
  readonly type: "invoice_item" | "invoice_line_items";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_acss_debit: Schema.Codec<Stripeinvoice_payment_method_options_acss_debit> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_acss_debit> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripeinvoice_payment_method_options_acss_debit_mandate_options,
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
        identifier: "Stripeinvoice_payment_method_options_acss_debit",
        title: "invoice_payment_method_options_acss_debit",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_acss_debit = {
  readonly mandate_options?: Stripeinvoice_payment_method_options_acss_debit_mandate_options;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_payto: Schema.Codec<Stripeinvoice_payment_method_options_payto> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_payto> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripeinvoice_mandate_options_payto,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_payment_method_options_payto",
        title: "invoice_payment_method_options_payto",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_payto = {
  readonly mandate_options?: Stripeinvoice_mandate_options_payto;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_upi: Schema.Codec<Stripeinvoice_payment_method_options_upi> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_upi> =>
      Schema.StructWithRest(
        Schema.Struct({
          mandate_options: Schema.optionalKey(
            Stripeinvoice_payment_method_options_mandate_options_upi,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_payment_method_options_upi",
        title: "invoice_payment_method_options_upi",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_upi = {
  readonly mandate_options?: Stripeinvoice_payment_method_options_mandate_options_upi;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_card: Schema.Codec<Stripeinvoice_payment_method_options_card> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_card> =>
      Schema.StructWithRest(
        Schema.Struct({
          installments: Schema.optionalKey(Stripeinvoice_installments_card),
          request_three_d_secure: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("any"),
                Schema.Literal("automatic"),
                Schema.Literal("challenge"),
              ]).annotate({
                description:
                  "We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.",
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
        identifier: "Stripeinvoice_payment_method_options_card",
        title: "invoice_payment_method_options_card",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_card = {
  readonly installments?: Stripeinvoice_installments_card;
  readonly request_three_d_secure?:
    | ("any" | "automatic" | "challenge")
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_customer_balance_bank_transfer: Schema.Codec<Stripeinvoice_payment_method_options_customer_balance_bank_transfer> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_customer_balance_bank_transfer> =>
      Schema.StructWithRest(
        Schema.Struct({
          eu_bank_transfer: Schema.optionalKey(
            Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer,
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.",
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
          "Stripeinvoice_payment_method_options_customer_balance_bank_transfer",
        title: "invoice_payment_method_options_customer_balance_bank_transfer",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_customer_balance_bank_transfer =
  {
    readonly eu_bank_transfer?: Stripeinvoice_payment_method_options_customer_balance_bank_transfer_eu_bank_transfer;
    readonly type?: typeof Schema.String.Type | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_us_bank_account_linked_account_options: Schema.Codec<Stripeinvoice_payment_method_options_us_bank_account_linked_account_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_us_bank_account_linked_account_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          filters: Schema.optionalKey(
            Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters,
          ),
          permissions: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("balances"),
                Schema.Literal("ownership"),
                Schema.Literal("payment_method"),
                Schema.Literal("transactions"),
              ]),
            ).annotate({
              description:
                "The list of permissions to request. The `payment_method` permission must be included.",
            }),
          ),
          prefetch: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.Literal("balances"),
                  Schema.Literal("ownership"),
                  Schema.Literal("transactions"),
                ]),
              ).annotate({
                description:
                  "Data features requested to be retrieved upon account creation.",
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
          "Stripeinvoice_payment_method_options_us_bank_account_linked_account_options",
        title:
          "invoice_payment_method_options_us_bank_account_linked_account_options",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_us_bank_account_linked_account_options =
  {
    readonly filters?: Stripeinvoice_payment_method_options_us_bank_account_linked_account_options_filters;
    readonly permissions?: ReadonlyArray<
      "balances" | "ownership" | "payment_method" | "transactions"
    >;
    readonly prefetch?:
      | ReadonlyArray<"balances" | "ownership" | "transactions">
      | typeof Schema.Null.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_billie_company_details: Schema.Codec<Stripeinvoice_payment_method_options_billie_company_details> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_billie_company_details> =>
      Schema.StructWithRest(
        Schema.Struct({
          registered_address: Schema.optionalKey(
            Stripeinvoice_payment_method_options_billie_company_details_registered_address,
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
              Schema.String.annotate({ description: "VAT ID number." }).check(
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
          "Stripeinvoice_payment_method_options_billie_company_details",
        title: "invoice_payment_method_options_billie_company_details",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_billie_company_details = {
  readonly registered_address?: Stripeinvoice_payment_method_options_billie_company_details_registered_address;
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
export const Stripeinvoice_payment_method_options_customer_balance: Schema.Codec<Stripeinvoice_payment_method_options_customer_balance> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_customer_balance> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_transfer: Schema.optionalKey(
            Stripeinvoice_payment_method_options_customer_balance_bank_transfer,
          ),
          funding_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("bank_transfer").annotate({
                description:
                  "The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.",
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
        identifier: "Stripeinvoice_payment_method_options_customer_balance",
        title: "invoice_payment_method_options_customer_balance",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_customer_balance = {
  readonly bank_transfer?: Stripeinvoice_payment_method_options_customer_balance_bank_transfer;
  readonly funding_type?: "bank_transfer" | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_us_bank_account: Schema.Codec<Stripeinvoice_payment_method_options_us_bank_account> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_us_bank_account> =>
      Schema.StructWithRest(
        Schema.Struct({
          financial_connections: Schema.optionalKey(
            Stripeinvoice_payment_method_options_us_bank_account_linked_account_options,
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
        identifier: "Stripeinvoice_payment_method_options_us_bank_account",
        title: "invoice_payment_method_options_us_bank_account",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_us_bank_account = {
  readonly financial_connections?: Stripeinvoice_payment_method_options_us_bank_account_linked_account_options;
  readonly verification_method?: "automatic" | "instant" | "microdeposits";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment_method_options_billie: Schema.Codec<Stripeinvoice_payment_method_options_billie> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment_method_options_billie> =>
      Schema.StructWithRest(
        Schema.Struct({
          company_details: Schema.optionalKey(
            Stripeinvoice_payment_method_options_billie_company_details,
          ),
          reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An identifier or reference that this payment corresponds to.",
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
        identifier: "Stripeinvoice_payment_method_options_billie",
        title: "invoice_payment_method_options_billie",
        description: "",
      }),
  );
export type Stripeinvoice_payment_method_options_billie = {
  readonly company_details?: Stripeinvoice_payment_method_options_billie_company_details;
  readonly reference?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_setting_subscription_schedule_setting: Schema.Codec<Stripeinvoice_setting_subscription_schedule_setting> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_setting_subscription_schedule_setting> =>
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
                  "The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.",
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
          days_until_due: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.",
              }).check(Schema.isInt()),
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
        identifier: "Stripeinvoice_setting_subscription_schedule_setting",
        title: "InvoiceSettingSubscriptionScheduleSetting",
        description: "",
      }),
  );
export type Stripeinvoice_setting_subscription_schedule_setting = {
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly days_until_due?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer: Stripeconnect_account_reference;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_setting_subscription_schedule_phase_setting: Schema.Codec<Stripeinvoice_setting_subscription_schedule_phase_setting> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_setting_subscription_schedule_phase_setting> =>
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
                  "The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.",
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
          days_until_due: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.",
              }).check(Schema.isInt()),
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
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_setting_subscription_schedule_phase_setting",
        title: "InvoiceSettingSubscriptionSchedulePhaseSetting",
        description: "",
      }),
  );
export type Stripeinvoice_setting_subscription_schedule_phase_setting = {
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly days_until_due?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer?: Stripeconnect_account_reference | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_resource_shipping_cost: Schema.Codec<Stripeinvoices_resource_shipping_cost> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_resource_shipping_cost> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_subtotal: Schema.Number.annotate({
            description: "Total shipping cost before any taxes are applied.",
          }).check(Schema.isInt()),
          amount_tax: Schema.Number.annotate({
            description:
              "Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.",
          }).check(Schema.isInt()),
          amount_total: Schema.Number.annotate({
            description: "Total shipping cost after taxes are applied.",
          }).check(Schema.isInt()),
          shipping_rate: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeshipping_rate,
              ]).annotate({
                description: "The ID of the ShippingRate for this invoice.",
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
        identifier: "Stripeinvoices_resource_shipping_cost",
        title: "InvoicesResourceShippingCost",
        description: "",
      }),
  );
export type Stripeinvoices_resource_shipping_cost = {
  readonly amount_subtotal: typeof Schema.Number.Type;
  readonly amount_tax: typeof Schema.Number.Type;
  readonly amount_total: typeof Schema.Number.Type;
  readonly shipping_rate?:
    | (typeof Schema.String.Type | Stripeshipping_rate)
    | typeof Schema.Null.Type;
  readonly taxes?: ReadonlyArray<Stripeline_items_tax_amount>;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_payment_method_options: Schema.Codec<Stripeinvoices_payment_method_options> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_payment_method_options> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_acss_debit,
              ]).annotate({
                description:
                  "If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          bancontact: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_bancontact,
              ]).annotate({
                description:
                  "If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          billie: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_billie,
              ]).annotate({
                description:
                  "If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          blik: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_blik,
              ]).annotate({
                description:
                  "If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          card: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_card,
              ]).annotate({
                description:
                  "If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          customer_balance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_customer_balance,
              ]).annotate({
                description:
                  "If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          konbini: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_konbini,
              ]).annotate({
                description:
                  "If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          payto: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_payto,
              ]).annotate({
                description:
                  "If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          pix: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoice_payment_method_options_pix]).annotate(
                {
                  description:
                    "If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice\u2019s PaymentIntent.",
                },
              ),
              Schema.Null,
            ]),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_sepa_debit,
              ]).annotate({
                description:
                  "If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          upi: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoice_payment_method_options_upi]).annotate(
                {
                  description:
                    "If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice\u2019s PaymentIntent.",
                },
              ),
              Schema.Null,
            ]),
          ),
          us_bank_account: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_payment_method_options_us_bank_account,
              ]).annotate({
                description:
                  "If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice\u2019s PaymentIntent.",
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
        identifier: "Stripeinvoices_payment_method_options",
        title: "InvoicesPaymentMethodOptions",
        description: "",
      }),
  );
export type Stripeinvoices_payment_method_options = {
  readonly acss_debit?:
    | Stripeinvoice_payment_method_options_acss_debit
    | typeof Schema.Null.Type;
  readonly bancontact?:
    | Stripeinvoice_payment_method_options_bancontact
    | typeof Schema.Null.Type;
  readonly billie?:
    | Stripeinvoice_payment_method_options_billie
    | typeof Schema.Null.Type;
  readonly blik?:
    | Stripeinvoice_payment_method_options_blik
    | typeof Schema.Null.Type;
  readonly card?:
    | Stripeinvoice_payment_method_options_card
    | typeof Schema.Null.Type;
  readonly customer_balance?:
    | Stripeinvoice_payment_method_options_customer_balance
    | typeof Schema.Null.Type;
  readonly konbini?:
    | Stripeinvoice_payment_method_options_konbini
    | typeof Schema.Null.Type;
  readonly payto?:
    | Stripeinvoice_payment_method_options_payto
    | typeof Schema.Null.Type;
  readonly pix?:
    | Stripeinvoice_payment_method_options_pix
    | typeof Schema.Null.Type;
  readonly sepa_debit?:
    | Stripeinvoice_payment_method_options_sepa_debit
    | typeof Schema.Null.Type;
  readonly upi?:
    | Stripeinvoice_payment_method_options_upi
    | typeof Schema.Null.Type;
  readonly us_bank_account?:
    | Stripeinvoice_payment_method_options_us_bank_account
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_payment_settings: Schema.Codec<Stripeinvoices_payment_settings> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_payment_settings> =>
      Schema.StructWithRest(
        Schema.Struct({
          default_mandate: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          payment_method_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoices_payment_method_options]).annotate({
                description:
                  "Payment-method-specific configuration to provide to the invoice\u2019s PaymentIntent.",
              }),
              Schema.Null,
            ]),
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
              ).annotate({
                description:
                  "The list of payment method types (e.g. card) to provide to the invoice\u2019s PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice\u2019s default payment method, the subscription\u2019s default payment method, the customer\u2019s default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).",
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
        identifier: "Stripeinvoices_payment_settings",
        title: "InvoicesPaymentSettings",
        description: "",
      }),
  );
export type Stripeinvoices_payment_settings = {
  readonly default_mandate?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly payment_method_options?:
    | Stripeinvoices_payment_method_options
    | typeof Schema.Null.Type;
  readonly payment_method_types?:
    | ReadonlyArray<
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
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_resource_pretax_credit_amount: Schema.Codec<Stripeinvoices_resource_pretax_credit_amount> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_resource_pretax_credit_amount> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The amount, in cents (or local equivalent), of the pretax credit amount.",
          }).check(Schema.isInt()),
          credit_balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripebilling_credit_balance_transaction,
              ]).annotate({
                description:
                  "The credit balance transaction that was applied to get this pretax credit amount.",
              }),
              Schema.Null,
            ]),
          ),
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripediscount,
              Stripedeleted_discount,
            ]).annotate({
              description:
                "The discount that was applied to get this pretax credit amount.",
            }),
          ),
          type: Schema.Union([
            Schema.Literal("credit_balance_transaction"),
            Schema.Literal("discount"),
          ]).annotate({
            description: "Type of the pretax credit amount referenced.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoices_resource_pretax_credit_amount",
        title: "InvoicesResourcePretaxCreditAmount",
        description: "",
      }),
  );
export type Stripeinvoices_resource_pretax_credit_amount = {
  readonly amount: typeof Schema.Number.Type;
  readonly credit_balance_transaction?:
    | (typeof Schema.String.Type | Stripebilling_credit_balance_transaction)
    | typeof Schema.Null.Type;
  readonly discount?:
    | typeof Schema.String.Type
    | Stripediscount
    | Stripedeleted_discount;
  readonly type: "credit_balance_transaction" | "discount";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoices_payments_invoice_payment_associated_payment: Schema.Codec<Stripeinvoices_payments_invoice_payment_associated_payment> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoices_payments_invoice_payment_associated_payment> =>
      Schema.StructWithRest(
        Schema.Struct({
          charge: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripecharge,
            ]).annotate({
              description:
                "ID of the successful charge for this payment when `type` is `charge`. Note: charge is only surfaced if the charge object is not associated with a payment intent. If the charge object does have a payment intent, the Invoice Payment surfaces the payment intent instead.",
            }),
          ),
          payment_intent: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripepayment_intent,
            ]).annotate({
              description:
                "ID of the PaymentIntent associated with this payment when `type` is `payment_intent`. Note: This property is only populated for invoices finalized on or after March 15th, 2019.",
            }),
          ),
          payment_record: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripepayment_record,
            ]).annotate({
              description:
                "ID of the PaymentRecord associated with this payment when `type` is `payment_record`.",
            }),
          ),
          type: Schema.Union([
            Schema.Literal("charge"),
            Schema.Literal("payment_intent"),
            Schema.Literal("payment_record"),
          ]).annotate({
            description:
              "Type of payment object associated with this invoice payment.",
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
          "Stripeinvoices_payments_invoice_payment_associated_payment",
        title: "InvoicesPaymentsInvoicePaymentAssociatedPayment",
        description: "",
      }),
  );
export type Stripeinvoices_payments_invoice_payment_associated_payment = {
  readonly charge?: typeof Schema.String.Type | Stripecharge;
  readonly payment_intent?: typeof Schema.String.Type | Stripepayment_intent;
  readonly payment_record?: typeof Schema.String.Type | Stripepayment_record;
  readonly type: "charge" | "payment_intent" | "payment_record";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_payment: Schema.Codec<Stripeinvoice_payment> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_payment> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_paid: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Amount that was actually paid for this invoice, in cents (or local equivalent). This field is null until the payment is `paid`. This amount can be less than the `amount_requested` if the PaymentIntent\u2019s `amount_received` is not sufficient to pay all of the invoices that it is attached to.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          amount_requested: Schema.Number.annotate({
            description:
              "Amount intended to be paid toward this invoice, in cents (or local equivalent)",
          }).check(Schema.isInt()),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          }).check(Schema.isMaxCodePoints(5000)),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripeinvoice> => Stripeinvoice),
            Stripedeleted_invoice,
          ]).annotate({ description: "The invoice that was paid." }),
          is_default: Schema.Boolean.annotate({
            description:
              "Stripe automatically creates a default InvoicePayment when the invoice is finalized, and keeps it synchronized with the invoice\u2019s `amount_remaining`. The PaymentIntent associated with the default payment can\u2019t be edited or canceled directly.",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
          object: Schema.Literal("invoice_payment").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          payment: Stripeinvoices_payments_invoice_payment_associated_payment,
          status: Schema.String.annotate({
            description:
              "The status of the payment, one of `open`, `paid`, or `canceled`.",
          }).check(Schema.isMaxCodePoints(5000)),
          status_transitions:
            Stripeinvoices_payments_invoice_payment_status_transitions,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripeinvoice_payment",
        title: "Invoice Payment",
        description:
          "Invoice Payments represent payments made against invoices. Invoice Payments can\nbe accessed in two ways:\n1. By expanding the `payments` field on the [Invoice](https://docs.stripe.com/api#invoice) resource.\n2. By using the Invoice Payment retrieve and list endpoints.\n\nInvoice Payments include the mapping between payment objects, such as Payment Intent, and Invoices.\nThis resource and its endpoints allows you to easily track if a payment is associated with a specific invoice and\nmonitor the allocation details of the payments.",
      }),
  );
export type Stripeinvoice_payment = {
  readonly amount_paid?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly amount_requested: typeof Schema.Number.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice:
    | typeof Schema.String.Type
    | Stripeinvoice
    | Stripedeleted_invoice;
  readonly is_default: typeof Schema.Boolean.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "invoice_payment";
  readonly payment: Stripeinvoices_payments_invoice_payment_associated_payment;
  readonly status: typeof Schema.String.Type;
  readonly status_transitions: Stripeinvoices_payments_invoice_payment_status_transitions;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice: Schema.Codec<Stripeinvoice> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice> =>
      Schema.StructWithRest(
        Schema.Struct({
          account_country: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The country of the business associated with this invoice, most often the business creating the invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          account_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The public name of the business associated with this invoice, most often the business creating the invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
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
                  "The account tax IDs associated with the invoice. Only editable when the invoice is a draft.",
              }),
              Schema.Null,
            ]),
          ),
          amount_due: Schema.Number.annotate({
            description:
              "Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, for example, or if there is account credit that can be applied to the invoice, the `amount_due` may be 0. If there is a positive `starting_balance` for the invoice (the customer owes money), the `amount_due` will also take that into account. The charge that gets generated for the invoice will be for the amount specified in `amount_due`.",
          }).check(Schema.isInt()),
          amount_overpaid: Schema.Number.annotate({
            description:
              "Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.",
          }).check(Schema.isInt()),
          amount_paid: Schema.Number.annotate({
            description:
              "The amount, in cents (or local equivalent), that was paid.",
          }).check(Schema.isInt()),
          amount_paid_off_stripe: Schema.Number.annotate({
            description:
              "Amount, in cents (or local equivalent), that was paid on the invoice outside of Stripe.",
          }).check(Schema.isInt()),
          amount_remaining: Schema.Number.annotate({
            description:
              "The difference between amount_due and amount_paid, in cents (or local equivalent).",
          }).check(Schema.isInt()),
          amount_shipping: Schema.Number.annotate({
            description: "This is the sum of all the shipping amounts.",
          }).check(Schema.isInt()),
          application: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeapplication,
                Stripedeleted_application,
              ]).annotate({
                description:
                  "ID of the Connect Application that created the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          attempt_count: Schema.Number.annotate({
            description:
              "Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count. In other words, manual payment attempts after the first attempt do not affect the retry schedule. If a failure is returned with a non-retryable return code, the invoice can no longer be retried unless a new payment method is obtained. Retries will continue to be scheduled, and attempt_count will continue to increment, but retries will only be executed if a new payment method is obtained.",
          }).check(Schema.isInt()),
          attempted: Schema.Boolean.annotate({
            description:
              "Whether an attempt has been made to pay the invoice. An invoice is not attempted until 1 hour after the `invoice.created` webhook, for example, so you might not want to display that invoice as unpaid to your users.",
          }),
          auto_advance: Schema.Boolean.annotate({
            description:
              "Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.",
          }),
          automatic_tax: Stripeautomatic_tax,
          automatically_finalizes_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The time when this invoice is currently scheduled to be automatically finalized. The field will be `null` if the invoice is not scheduled to finalize in the future. If the invoice is not in the draft state, this field will always be `null` - see `finalized_at` for the time when an already-finalized invoice was finalized.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          billing_reason: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("automatic_pending_invoice_item_invoice"),
                Schema.Literal("manual"),
                Schema.Literal("quote_accept"),
                Schema.Literal("subscription"),
                Schema.Literal("subscription_create"),
                Schema.Literal("subscription_cycle"),
                Schema.Literal("subscription_threshold"),
                Schema.Literal("subscription_update"),
                Schema.Literal("upcoming"),
              ]).annotate({
                description:
                  "Indicates the reason why the invoice was created.\n\n* `manual`: Unrelated to a subscription, for example, created via the invoice editor.\n* `subscription`: No longer in use. Applies to subscriptions from before May 2018 where no distinction was made between updates, cycles, and thresholds.\n* `subscription_create`: A new subscription was created.\n* `subscription_cycle`: A subscription advanced into a new period.\n* `subscription_threshold`: A subscription reached a billing threshold.\n* `subscription_update`: A subscription was updated.\n* `upcoming`: Reserved for upcoming invoices created through the Create Preview Invoice API or when an `invoice.upcoming` event is generated for an upcoming invoice on a subscription.",
              }),
              Schema.Null,
            ]),
          ),
          collection_method: Schema.Union([
            Schema.Literal("charge_automatically"),
            Schema.Literal("send_invoice"),
          ]).annotate({
            description:
              "Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions.",
          }),
          confirmation_secret: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoices_resource_confirmation_secret,
              ]).annotate({
                description:
                  "The confirmation secret associated with this invoice. Currently, this contains the client_secret of the PaymentIntent that Stripe creates during invoice finalization.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description: "Custom fields displayed on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          customer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripecustomer> => Stripecustomer),
            Stripedeleted_customer,
          ]).annotate({ description: "The ID of the customer to bill." }),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the account representing the customer to bill.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "The customer's address. Until the invoice is finalized, this field will equal `customer.address`. Once the invoice is finalized, this field will no longer be updated.",
              }),
              Schema.Null,
            ]),
          ),
          customer_email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's email. Until the invoice is finalized, this field will equal `customer.email`. Once the invoice is finalized, this field will no longer be updated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's name. Until the invoice is finalized, this field will equal `customer.name`. Once the invoice is finalized, this field will no longer be updated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The customer's phone number. Until the invoice is finalized, this field will equal `customer.phone`. Once the invoice is finalized, this field will no longer be updated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_shipping: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeshipping]).annotate({
                description:
                  "The customer's shipping information. Until the invoice is finalized, this field will equal `customer.shipping`. Once the invoice is finalized, this field will no longer be updated.",
              }),
              Schema.Null,
            ]),
          ),
          customer_tax_exempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("exempt"),
                Schema.Literal("none"),
                Schema.Literal("reverse"),
              ]).annotate({
                description:
                  "The customer's tax exempt status. Until the invoice is finalized, this field will equal `customer.tax_exempt`. Once the invoice is finalized, this field will no longer be updated.",
              }),
              Schema.Null,
            ]),
          ),
          customer_tax_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoices_resource_invoice_tax_id).annotate({
                description:
                  "The customer's tax IDs. Until the invoice is finalized, this field will contain the same tax IDs as `customer.tax_ids`. Once the invoice is finalized, this field will no longer be updated.",
              }),
              Schema.Null,
            ]),
          ),
          default_payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepayment_method,
              ]).annotate({
                description:
                  "ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.",
              }),
              Schema.Null,
            ]),
          ),
          default_source: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebank_account> => Stripebank_account,
                ),
                Stripecard,
                Stripesource,
              ]).annotate({
                description:
                  "ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.",
              }),
              Schema.Null,
            ]),
          ),
          default_tax_rates: Schema.Array(Stripetax_rate).annotate({
            description: "The tax rates applied to this invoice, if any.",
          }),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discounts: Schema.Array(
            Schema.Union([
              Schema.String.check(Schema.isMaxCodePoints(5000)),
              Stripediscount,
              Stripedeleted_discount,
            ]),
          ).annotate({
            description:
              "The discounts applied to the invoice. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.",
          }),
          due_date: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The date on which payment for this invoice is due. This value will be `null` for invoices where `collection_method=charge_automatically`.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          effective_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          ending_balance: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Ending customer balance after the invoice is finalized. Invoices are finalized approximately an hour after successful webhook delivery or when payment collection is attempted for the invoice. If the invoice has not been finalized yet, this will be null.",
              }).check(Schema.isInt()),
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
          from_invoice: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoices_resource_from_invoice]).annotate({
                description:
                  "Details of the invoice that was cloned. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.",
              }),
              Schema.Null,
            ]),
          ),
          hosted_invoice_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The URL for the hosted invoice page, which allows customers to view and pay an invoice. If the invoice has not been finalized yet, this will be null.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description:
              "Unique identifier for the object. For preview invoices created using the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint, this id will be prefixed with `upcoming_in`.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice_pdf: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The link to download the PDF for the invoice. If the invoice has not been finalized yet, this will be null.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          issuer: Stripeconnect_account_reference,
          last_finalization_error: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeapi_errors]).annotate({
                description:
                  "The error encountered during the previous attempt to finalize the invoice. This field is cleared when the invoice is successfully finalized.",
              }),
              Schema.Null,
            ]),
          ),
          latest_revision: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripeinvoice> => Stripeinvoice,
                ),
              ]).annotate({
                description:
                  "The ID of the most recent non-draft revision of this invoice",
              }),
              Schema.Null,
            ]),
          ),
          lines: Schema.StructWithRest(
            Schema.Struct({
              data: Schema.Array(Stripeline_item).annotate({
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
            title: "InvoiceLinesList",
            description:
              "The individual line items that make up the invoice. `lines` is sorted as follows: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.",
          }),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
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
          next_payment_attempt: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The time at which payment will next be attempted. This value will be `null` for invoices where `collection_method=send_invoice`.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A unique, identifying string that appears on emails sent to the customer for this invoice. This starts with the customer's unique invoice_prefix if it is specified.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          object: Schema.Literal("invoice").annotate({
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
                  "The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.",
              }),
              Schema.Null,
            ]),
          ),
          parent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebilling_bill_resource_invoicing_parents_invoice_parent,
              ]).annotate({
                description: "The parent that generated this invoice",
              }),
              Schema.Null,
            ]),
          ),
          payment_settings: Stripeinvoices_payment_settings,
          payments: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(Stripeinvoice_payment).annotate({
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
              title: "InvoicesPaymentsListInvoicePayments",
              description:
                "Payments for this invoice. Use [invoice payment](/api/invoice-payment) to get more details.",
            }),
          ),
          period_end: Schema.Number.annotate({
            description:
              "The latest timestamp at which invoice items can be associated with this invoice. Use the [line item period](/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.",
            format: "unix-time",
          }).check(Schema.isInt()),
          period_start: Schema.Number.annotate({
            description:
              "The earliest timestamp at which invoice items can be associated with this invoice. Use the [line item period](/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.",
            format: "unix-time",
          }).check(Schema.isInt()),
          post_payment_credit_notes_amount: Schema.Number.annotate({
            description:
              "Total amount of all post-payment credit notes issued for this invoice.",
          }).check(Schema.isInt()),
          pre_payment_credit_notes_amount: Schema.Number.annotate({
            description:
              "Total amount of all pre-payment credit notes issued for this invoice.",
          }).check(Schema.isInt()),
          receipt_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "This is the transaction number that appears on email receipts sent for this invoice.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          rendering: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoices_resource_invoice_rendering,
              ]).annotate({
                description:
                  "The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_cost: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeinvoices_resource_shipping_cost]).annotate({
                description:
                  "The details of the cost of shipping, including the ShippingRate applied on the invoice.",
              }),
              Schema.Null,
            ]),
          ),
          shipping_details: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeshipping]).annotate({
                description:
                  "Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.",
              }),
              Schema.Null,
            ]),
          ),
          starting_balance: Schema.Number.annotate({
            description:
              "Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this will be the current customer balance. For revision invoices, this also includes any customer balance that was applied to the original invoice.",
          }).check(Schema.isInt()),
          statement_descriptor: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Extra information about an invoice for the customer's credit card statement.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("draft"),
                Schema.Literal("open"),
                Schema.Literal("paid"),
                Schema.Literal("uncollectible"),
                Schema.Literal("void"),
              ]).annotate({
                description:
                  "The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://docs.stripe.com/billing/invoices/workflow#workflow-overview)",
              }),
              Schema.Null,
            ]),
          ),
          status_details: Schema.optionalKey(
            Stripeinvoices_resource_status_details,
          ),
          status_transitions: Stripeinvoices_resource_status_transitions,
          subtotal: Schema.Number.annotate({
            description:
              "Total of all subscriptions, invoice items, and prorations on the invoice before any invoice level discount or exclusive tax is applied. Item discounts are already incorporated",
          }).check(Schema.isInt()),
          subtotal_excluding_tax: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The integer amount in cents (or local equivalent) representing the subtotal of the invoice before any invoice level discount or tax is applied. Item discounts are already incorporated",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          test_clock: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetest_helpers_test_clock,
              ]).annotate({
                description: "ID of the test clock this invoice belongs to.",
              }),
              Schema.Null,
            ]),
          ),
          threshold_reason: Schema.optionalKey(Stripeinvoice_threshold_reason),
          total: Schema.Number.annotate({
            description: "Total after discounts and taxes.",
          }).check(Schema.isInt()),
          total_discount_amounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripediscounts_resource_discount_amount).annotate({
                description:
                  "The aggregate amounts calculated per discount across all line items.",
              }),
              Schema.Null,
            ]),
          ),
          total_excluding_tax: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The integer amount in cents (or local equivalent) representing the total amount of the invoice including all discounts but excluding all tax.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          total_pretax_credit_amounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripeinvoices_resource_pretax_credit_amount,
              ).annotate({
                description:
                  "Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this invoice. This is a combined list of total_pretax_credit_amounts across all invoice line items.",
              }),
              Schema.Null,
            ]),
          ),
          total_taxes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripebilling_bill_resource_invoicing_taxes_tax,
              ).annotate({
                description: "The aggregate tax information of all line items.",
              }),
              Schema.Null,
            ]),
          ),
          webhooks_delivered_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "Invoices are automatically paid or sent 1 hour after webhooks are delivered, or until all webhook delivery attempts have [been exhausted](https://docs.stripe.com/billing/webhooks#understand). This field tracks the time when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this will be set while the invoice is being created.",
                format: "unix-time",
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
        identifier: "Stripeinvoice",
        title: "Invoice",
        description:
          "Invoices are statements of amounts owed by a customer, and are either\ngenerated one-off, or generated periodically from a subscription.\n\nThey contain [invoice items](https://docs.stripe.com/api#invoiceitems), and proration adjustments\nthat may be caused by subscription upgrades/downgrades (if necessary).\n\nIf your invoice is configured to be billed through automatic charges,\nStripe automatically finalizes your invoice and attempts payment. Note\nthat finalizing the invoice,\n[when automatic](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection), does\nnot happen immediately as the invoice is created. Stripe waits\nuntil one hour after the last webhook was successfully sent (or the last\nwebhook timed out after failing). If you (and the platforms you may have\nconnected to) have no webhooks configured, Stripe waits one hour after\ncreation to finalize the invoice.\n\nIf your invoice is configured to be billed by sending an email, then based on your\n[email settings](https://dashboard.stripe.com/account/billing/automatic),\nStripe will email the invoice to your customer and await payment. These\nemails can contain a link to a hosted page to pay the invoice.\n\nStripe applies any customer credit on the account before determining the\namount due for the invoice (i.e., the amount that will be actually\ncharged). If the amount due for the invoice is less than Stripe's [minimum allowed charge\nper currency](/docs/currencies#minimum-and-maximum-charge-amounts), the\ninvoice is automatically marked paid, and we add the amount due to the\ncustomer's credit balance which is applied to the next invoice.\n\nMore details on the customer's credit balance are\n[here](https://docs.stripe.com/billing/customer/balance).\n\nRelated guide: [Send invoices to customers](https://docs.stripe.com/billing/invoices/sending)",
      }),
  );
export type Stripeinvoice = {
  readonly account_country?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly account_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly account_tax_ids?:
    | ReadonlyArray<
        typeof Schema.String.Type | Stripetax_id | Stripedeleted_tax_id
      >
    | typeof Schema.Null.Type;
  readonly amount_due: typeof Schema.Number.Type;
  readonly amount_overpaid: typeof Schema.Number.Type;
  readonly amount_paid: typeof Schema.Number.Type;
  readonly amount_paid_off_stripe: typeof Schema.Number.Type;
  readonly amount_remaining: typeof Schema.Number.Type;
  readonly amount_shipping: typeof Schema.Number.Type;
  readonly application?:
    | (
        | typeof Schema.String.Type
        | Stripeapplication
        | Stripedeleted_application
      )
    | typeof Schema.Null.Type;
  readonly attempt_count: typeof Schema.Number.Type;
  readonly attempted: typeof Schema.Boolean.Type;
  readonly auto_advance: typeof Schema.Boolean.Type;
  readonly automatic_tax: Stripeautomatic_tax;
  readonly automatically_finalizes_at?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly billing_reason?:
    | (
        | "automatic_pending_invoice_item_invoice"
        | "manual"
        | "quote_accept"
        | "subscription"
        | "subscription_create"
        | "subscription_cycle"
        | "subscription_threshold"
        | "subscription_update"
        | "upcoming"
      )
    | typeof Schema.Null.Type;
  readonly collection_method: "charge_automatically" | "send_invoice";
  readonly confirmation_secret?:
    | Stripeinvoices_resource_confirmation_secret
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly customer:
    | typeof Schema.String.Type
    | Stripecustomer
    | Stripedeleted_customer;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly customer_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly customer_email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer_phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer_shipping?: Stripeshipping | typeof Schema.Null.Type;
  readonly customer_tax_exempt?:
    | ("exempt" | "none" | "reverse")
    | typeof Schema.Null.Type;
  readonly customer_tax_ids?:
    | ReadonlyArray<Stripeinvoices_resource_invoice_tax_id>
    | typeof Schema.Null.Type;
  readonly default_payment_method?:
    | (typeof Schema.String.Type | Stripepayment_method)
    | typeof Schema.Null.Type;
  readonly default_source?:
    | (
        | typeof Schema.String.Type
        | Stripebank_account
        | Stripecard
        | Stripesource
      )
    | typeof Schema.Null.Type;
  readonly default_tax_rates: ReadonlyArray<Stripetax_rate>;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discounts: ReadonlyArray<
    typeof Schema.String.Type | Stripediscount | Stripedeleted_discount
  >;
  readonly due_date?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly effective_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly ending_balance?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly from_invoice?:
    | Stripeinvoices_resource_from_invoice
    | typeof Schema.Null.Type;
  readonly hosted_invoice_url?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice_pdf?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly issuer: Stripeconnect_account_reference;
  readonly last_finalization_error?: Stripeapi_errors | typeof Schema.Null.Type;
  readonly latest_revision?:
    | (typeof Schema.String.Type | Stripeinvoice)
    | typeof Schema.Null.Type;
  readonly lines: {
    readonly data: ReadonlyArray<Stripeline_item>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly next_payment_attempt?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly object: "invoice";
  readonly on_behalf_of?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly parent?:
    | Stripebilling_bill_resource_invoicing_parents_invoice_parent
    | typeof Schema.Null.Type;
  readonly payment_settings: Stripeinvoices_payment_settings;
  readonly payments?: {
    readonly data: ReadonlyArray<Stripeinvoice_payment>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly period_end: typeof Schema.Number.Type;
  readonly period_start: typeof Schema.Number.Type;
  readonly post_payment_credit_notes_amount: typeof Schema.Number.Type;
  readonly pre_payment_credit_notes_amount: typeof Schema.Number.Type;
  readonly receipt_number?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly rendering?:
    | Stripeinvoices_resource_invoice_rendering
    | typeof Schema.Null.Type;
  readonly shipping_cost?:
    | Stripeinvoices_resource_shipping_cost
    | typeof Schema.Null.Type;
  readonly shipping_details?: Stripeshipping | typeof Schema.Null.Type;
  readonly starting_balance: typeof Schema.Number.Type;
  readonly statement_descriptor?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly status?:
    | ("draft" | "open" | "paid" | "uncollectible" | "void")
    | typeof Schema.Null.Type;
  readonly status_details?: Stripeinvoices_resource_status_details;
  readonly status_transitions: Stripeinvoices_resource_status_transitions;
  readonly subtotal: typeof Schema.Number.Type;
  readonly subtotal_excluding_tax?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly test_clock?:
    | (typeof Schema.String.Type | Stripetest_helpers_test_clock)
    | typeof Schema.Null.Type;
  readonly threshold_reason?: Stripeinvoice_threshold_reason;
  readonly total: typeof Schema.Number.Type;
  readonly total_discount_amounts?:
    | ReadonlyArray<Stripediscounts_resource_discount_amount>
    | typeof Schema.Null.Type;
  readonly total_excluding_tax?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly total_pretax_credit_amounts?:
    | ReadonlyArray<Stripeinvoices_resource_pretax_credit_amount>
    | typeof Schema.Null.Type;
  readonly total_taxes?:
    | ReadonlyArray<Stripebilling_bill_resource_invoicing_taxes_tax>
    | typeof Schema.Null.Type;
  readonly webhooks_delivered_at?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoice_setting_customer_setting: Schema.Codec<Stripeinvoice_setting_customer_setting> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoice_setting_customer_setting> =>
      Schema.StructWithRest(
        Schema.Struct({
          custom_fields: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripeinvoice_setting_custom_field).annotate({
                description:
                  "Default custom fields to be displayed on invoices for this customer.",
              }),
              Schema.Null,
            ]),
          ),
          default_payment_method: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripepayment_method,
                Schema.Null,
              ]).annotate({
                description:
                  "ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.",
              }),
              Schema.Null,
            ]),
          ),
          footer: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Default footer to be displayed on invoices for this customer.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          rendering_options: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripeinvoice_setting_customer_rendering_options,
                Schema.Null,
              ]).annotate({
                description:
                  "Default options for invoice PDF rendering for this customer.",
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
        identifier: "Stripeinvoice_setting_customer_setting",
        title: "InvoiceSettingCustomerSetting",
        description: "",
      }),
  );
export type Stripeinvoice_setting_customer_setting = {
  readonly custom_fields?:
    | ReadonlyArray<Stripeinvoice_setting_custom_field>
    | typeof Schema.Null.Type;
  readonly default_payment_method?:
    | (
        | typeof Schema.String.Type
        | Stripepayment_method
        | typeof Schema.Null.Type
      )
    | typeof Schema.Null.Type;
  readonly footer?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly rendering_options?:
    | (
        | Stripeinvoice_setting_customer_rendering_options
        | typeof Schema.Null.Type
      )
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripeinvoiceitem: Schema.Codec<Stripeinvoiceitem> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripeinvoiceitem> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "Amount (in the `currency` specified) of the invoice item. This should always be equal to `unit_amount * quantity`.",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          customer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripecustomer,
            Stripedeleted_customer,
          ]).annotate({
            description:
              "The ID of the customer to bill for this invoice item.",
          }),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of the account to bill for this invoice item.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          date: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          discountable: Schema.Boolean.annotate({
            description:
              "If true, discounts will apply to this invoice item. Always false for prorations.",
          }),
          discounts: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                  Stripediscount,
                ]),
              ).annotate({
                description:
                  "The discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.",
              }),
              Schema.Null,
            ]),
          ),
          frozen_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("discounts"),
                Schema.Literal("pricing"),
                Schema.Literal("quantity"),
              ]),
            ).annotate({
              description:
                "Array of field names that can't be modified. Attempting to update a frozen field returns an error.",
            }),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          invoice: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripeinvoice,
              ]).annotate({
                description:
                  "The ID of the invoice this invoice item belongs to.",
              }),
              Schema.Null,
            ]),
          ),
          invoicing_rules: Schema.optionalKey(
            Schema.Array(Stripeinvoicing_rule).annotate({
              description:
                "The rules that control when this invoice item is eligible for invoicing. All rules must be satisfied for the item to be invoiced.",
            }),
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. If the object exists in test mode, the value is `false`.",
          }),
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
          net_amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The amount after discounts, but before credits and taxes. This field is `null` for `discountable=true` items.",
            }).check(Schema.isInt()),
          ),
          object: Schema.Literal("invoiceitem").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          parent: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebilling_bill_resource_invoice_item_parents_invoice_item_parent,
              ]).annotate({
                description: "The parent that generated this invoice item.",
              }),
              Schema.Null,
            ]),
          ),
          period: Stripeinvoice_line_item_period,
          pricing: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripebilling_bill_resource_invoicing_pricing_pricing,
              ]).annotate({
                description: "The pricing information of the invoice item.",
              }),
              Schema.Null,
            ]),
          ),
          proration: Schema.Boolean.annotate({
            description:
              "Whether the invoice item was created automatically as a proration adjustment when the customer switched plans.",
          }),
          proration_details: Schema.optionalKey(Stripeproration_details),
          quantity: Schema.Number.annotate({
            description:
              "Quantity of units for the invoice item in integer format, with any decimal precision truncated. For the item's full-precision decimal quantity, use `quantity_decimal`. This field will be deprecated in favor of `quantity_decimal` in a future version. If the invoice item is a proration, the quantity of the subscription that the proration was computed for.",
          }).check(Schema.isInt()),
          quantity_decimal: Schema.String.annotate({
            description:
              "Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.",
            format: "decimal",
          }),
          tax_rates: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripetax_rate).annotate({
                description:
                  "The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.",
              }),
              Schema.Null,
            ]),
          ),
          test_clock: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetest_helpers_test_clock,
              ]).annotate({
                description:
                  "ID of the test clock this invoice item belongs to.",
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
        identifier: "Stripeinvoiceitem",
        title: "Invoice Item",
        description:
          "Invoice Items represent the component lines of an [invoice](https://docs.stripe.com/api/invoices). When you create an invoice item with an `invoice` field, it is attached to the specified invoice and included as [an invoice line item](https://docs.stripe.com/api/invoices/line_item) within [invoice.lines](https://docs.stripe.com/api/invoices/object#invoice_object-lines).\n\nInvoice Items can be created before you are ready to actually send the invoice. This can be particularly useful when combined\nwith a [subscription](https://docs.stripe.com/api/subscriptions). Sometimes you want to add a charge or credit to a customer, but actually charge\nor credit the customer's card only at the end of a regular billing cycle. This is useful for combining several charges\n(to minimize per-transaction fees), or for having Stripe tabulate your usage-based billing totals.\n\nRelated guides: [Integrate with the Invoicing API](https://docs.stripe.com/invoicing/integration), [Subscription Invoices](https://docs.stripe.com/billing/invoices/subscription#adding-upcoming-invoice-items).",
      }),
  );
export type Stripeinvoiceitem = {
  readonly amount: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly customer:
    | typeof Schema.String.Type
    | Stripecustomer
    | Stripedeleted_customer;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly date: typeof Schema.Number.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discountable: typeof Schema.Boolean.Type;
  readonly discounts?:
    | ReadonlyArray<typeof Schema.String.Type | Stripediscount>
    | typeof Schema.Null.Type;
  readonly frozen_fields?: ReadonlyArray<"discounts" | "pricing" | "quantity">;
  readonly id: typeof Schema.String.Type;
  readonly invoice?:
    | (typeof Schema.String.Type | Stripeinvoice)
    | typeof Schema.Null.Type;
  readonly invoicing_rules?: ReadonlyArray<Stripeinvoicing_rule>;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly net_amount?: typeof Schema.Number.Type;
  readonly object: "invoiceitem";
  readonly parent?:
    | Stripebilling_bill_resource_invoice_item_parents_invoice_item_parent
    | typeof Schema.Null.Type;
  readonly period: Stripeinvoice_line_item_period;
  readonly pricing?:
    | Stripebilling_bill_resource_invoicing_pricing_pricing
    | typeof Schema.Null.Type;
  readonly proration: typeof Schema.Boolean.Type;
  readonly proration_details?: Stripeproration_details;
  readonly quantity: typeof Schema.Number.Type;
  readonly quantity_decimal: typeof Schema.String.Type;
  readonly tax_rates?: ReadonlyArray<Stripetax_rate> | typeof Schema.Null.Type;
  readonly test_clock?:
    | (typeof Schema.String.Type | Stripetest_helpers_test_clock)
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
