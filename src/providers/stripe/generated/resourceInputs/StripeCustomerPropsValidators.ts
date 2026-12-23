// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeCustomerPropsSchemaInputResourceInputAlternatives =
  | ({
      readonly city?: string;
      readonly country?: string;
      readonly line1?: string;
      readonly line2?: string;
      readonly postal_code?: string;
      readonly state?: string;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_1 =
  | string
  | "";
export type StripeCustomerPropsSchemaInputResourceInputProperties = {
  readonly settings?: {
    readonly reconciliation_mode?: "automatic" | "manual" | "merchant_default";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeCustomerPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_2 =
  | string
  | "";
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_3 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_4 =
  | ({
      readonly amount_tax_display?:
        | ""
        | "exclude_tax"
        | "include_inclusive_tax";
      readonly template?: string;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_5 =
  | { readonly [x: string]: string }
  | "";
export type StripeCustomerPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<string>;
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_6 =
  | ({
      readonly address: {
        readonly city?: string;
        readonly country?: string;
        readonly line1?: string;
        readonly line2?: string;
        readonly postal_code?: string;
        readonly state?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly name: string;
      readonly phone?: string;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripeCustomerPropsSchemaInputResourceInputProperties_1 = {
  readonly ip_address?: string | "";
  readonly validate_location?: "deferred" | "immediately";
} & { readonly [x: string]: Schema.Json };
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_7 =
  | ""
  | "exempt"
  | "none"
  | "reverse";
export type StripeCustomerPropsSchemaInputResourceInputItems_2 =
  globalThis.ReadonlyArray<
    {
      readonly type:
        | "ad_nrt"
        | "ae_trn"
        | "al_tin"
        | "am_tin"
        | "ao_tin"
        | "ar_cuit"
        | "au_abn"
        | "au_acn"
        | "au_arn"
        | "au_wpn"
        | "aw_tin"
        | "az_tin"
        | "ba_tin"
        | "bb_tin"
        | "bd_bin"
        | "bf_ifu"
        | "bg_uic"
        | "bh_vat"
        | "bj_ifu"
        | "bo_tin"
        | "br_cnpj"
        | "br_cpf"
        | "bs_tin"
        | "bw_vat"
        | "by_tin"
        | "ca_bn"
        | "ca_gst_hst"
        | "ca_pst_bc"
        | "ca_pst_mb"
        | "ca_pst_sk"
        | "ca_qst"
        | "cd_nif"
        | "ch_uid"
        | "ch_vat"
        | "ci_vat"
        | "cl_tin"
        | "cm_niu"
        | "cn_tin"
        | "co_nit"
        | "cr_tin"
        | "cv_nif"
        | "cz_dic"
        | "de_stn"
        | "do_rcn"
        | "ec_ruc"
        | "eg_tin"
        | "es_cif"
        | "et_tin"
        | "eu_oss_vat"
        | "eu_vat"
        | "fo_vat"
        | "fr_siren"
        | "fr_siret"
        | "fr_spi"
        | "gb_vat"
        | "ge_vat"
        | "gh_tin"
        | "gi_tin"
        | "gn_nif"
        | "hk_br"
        | "hr_oib"
        | "hu_tin"
        | "ic_nif"
        | "id_npwp"
        | "il_vat"
        | "in_gst"
        | "is_kt"
        | "is_vat"
        | "it_cf"
        | "jp_cn"
        | "jp_rn"
        | "jp_trn"
        | "ke_pin"
        | "kg_tin"
        | "kh_tin"
        | "kr_brn"
        | "kz_bin"
        | "la_tin"
        | "li_uid"
        | "li_vat"
        | "lk_vat"
        | "ma_vat"
        | "md_cf"
        | "md_vat"
        | "me_pib"
        | "mk_vat"
        | "mr_nif"
        | "mu_vat"
        | "mx_rfc"
        | "my_frp"
        | "my_itn"
        | "my_sst"
        | "mz_nuit"
        | "ng_tin"
        | "no_vat"
        | "no_voec"
        | "np_pan"
        | "nz_bn"
        | "nz_gst"
        | "om_vat"
        | "pe_ruc"
        | "ph_tin"
        | "pl_nip"
        | "pt_nif"
        | "py_ruc"
        | "ro_tin"
        | "rs_pib"
        | "ru_inn"
        | "ru_kpp"
        | "sa_vat"
        | "sg_gst"
        | "sg_uen"
        | "si_tin"
        | "sm_coe"
        | "sn_ninea"
        | "sr_fin"
        | "sv_nit"
        | "th_vat"
        | "tj_tin"
        | "tr_tin"
        | "tt_bir"
        | "tt_vat"
        | "tw_vat"
        | "tz_vat"
        | "ua_vat"
        | "ug_tin"
        | "us_ein"
        | "uy_ruc"
        | "uz_tin"
        | "uz_vat"
        | "ve_rif"
        | "vn_tin"
        | "za_vat"
        | "zm_tin"
        | "zw_tin";
      readonly value: string;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripeCustomerPropsSchemaInputResourceInputAlternatives_8 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "payment-method";
  }>;

export const StripeCustomerPropsSchemaInputResourceInputAlternatives =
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
    ).annotate({ title: "optional_fields_customer_address" }),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).",
  });
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The customer's business name. This may be up to *150 characters*.",
  });
export const StripeCustomerPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      settings: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            reconciliation_mode: Schema.optionalKey(
              Schema.Literals(["automatic", "manual", "merchant_default"]),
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
  });
export const StripeCustomerPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Union([
    Schema.String.check(
      Schema.isMaxCodePoints(150).annotate({
        expected: "a string with at most 150 code points",
      }),
    ),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The customer's full name. This may be up to *150 characters*.",
  });
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_3 =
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
  ]);
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        amount_tax_display: Schema.optionalKey(
          Schema.Literals(["", "exclude_tax", "include_inclusive_tax"]),
        ),
        template: Schema.optionalKey(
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
    ).annotate({ title: "customer_rendering_options_param" }),
    Schema.Literal(""),
  ]);
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_5 =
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
export const StripeCustomerPropsSchemaInputResourceInputItems_1 = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Customer's preferred languages, ordered by preference.",
});
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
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
        ).annotate({ title: "optional_fields_customer_address" }),
        name: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        phone: Schema.optionalKey(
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
    ).annotate({ title: "customer_shipping" }),
    Schema.Literal(""),
  ]).annotate({
    description:
      "The customer's shipping information. Appears on invoices emailed to this customer.",
  });
export const StripeCustomerPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      ip_address: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinCodePoints(2).annotate({
              expected: "a string with at least 2 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      validate_location: Schema.optionalKey(
        Schema.Literals(["deferred", "immediately"]),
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
  });
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_7 =
  Schema.Literals(["", "exempt", "none", "reverse"]).annotate({
    description:
      "The customer's tax exemption. One of `none`, `exempt`, or `reverse`.",
  });
export const StripeCustomerPropsSchemaInputResourceInputItems_2 = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literals([
        "ad_nrt",
        "ae_trn",
        "al_tin",
        "am_tin",
        "ao_tin",
        "ar_cuit",
        "au_abn",
        "au_acn",
        "au_arn",
        "au_wpn",
        "aw_tin",
        "az_tin",
        "ba_tin",
        "bb_tin",
        "bd_bin",
        "bf_ifu",
        "bg_uic",
        "bh_vat",
        "bj_ifu",
        "bo_tin",
        "br_cnpj",
        "br_cpf",
        "bs_tin",
        "bw_vat",
        "by_tin",
        "ca_bn",
        "ca_gst_hst",
        "ca_pst_bc",
        "ca_pst_mb",
        "ca_pst_sk",
        "ca_qst",
        "cd_nif",
        "ch_uid",
        "ch_vat",
        "ci_vat",
        "cl_tin",
        "cm_niu",
        "cn_tin",
        "co_nit",
        "cr_tin",
        "cv_nif",
        "cz_dic",
        "de_stn",
        "do_rcn",
        "ec_ruc",
        "eg_tin",
        "es_cif",
        "et_tin",
        "eu_oss_vat",
        "eu_vat",
        "fo_vat",
        "fr_siren",
        "fr_siret",
        "fr_spi",
        "gb_vat",
        "ge_vat",
        "gh_tin",
        "gi_tin",
        "gn_nif",
        "hk_br",
        "hr_oib",
        "hu_tin",
        "ic_nif",
        "id_npwp",
        "il_vat",
        "in_gst",
        "is_kt",
        "is_vat",
        "it_cf",
        "jp_cn",
        "jp_rn",
        "jp_trn",
        "ke_pin",
        "kg_tin",
        "kh_tin",
        "kr_brn",
        "kz_bin",
        "la_tin",
        "li_uid",
        "li_vat",
        "lk_vat",
        "ma_vat",
        "md_cf",
        "md_vat",
        "me_pib",
        "mk_vat",
        "mr_nif",
        "mu_vat",
        "mx_rfc",
        "my_frp",
        "my_itn",
        "my_sst",
        "mz_nuit",
        "ng_tin",
        "no_vat",
        "no_voec",
        "np_pan",
        "nz_bn",
        "nz_gst",
        "om_vat",
        "pe_ruc",
        "ph_tin",
        "pl_nip",
        "pt_nif",
        "py_ruc",
        "ro_tin",
        "rs_pib",
        "ru_inn",
        "ru_kpp",
        "sa_vat",
        "sg_gst",
        "sg_uen",
        "si_tin",
        "sm_coe",
        "sn_ninea",
        "sr_fin",
        "sv_nit",
        "th_vat",
        "tj_tin",
        "tr_tin",
        "tt_bir",
        "tt_vat",
        "tw_vat",
        "tz_vat",
        "ua_vat",
        "ug_tin",
        "us_ein",
        "uy_ruc",
        "uz_tin",
        "uz_vat",
        "ve_rif",
        "vn_tin",
        "za_vat",
        "zm_tin",
        "zw_tin",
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
  .check(
    Schema.isMaxLength(5).annotate({
      expected: "a value with a length of at most 5",
    }),
  );
export const StripeCustomerPropsSchemaInputResourceInputAlternatives_8 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("payment-method"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["PaymentMethodId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
