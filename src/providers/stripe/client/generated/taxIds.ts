// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripetax_id } from "./models/catalog.js";
import { Stripedeleted_tax_id, Stripeerror } from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTaxIdsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    owner: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          customer_account: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("application"),
            Schema.Literal("customer"),
            Schema.Literal("self"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "owner_params" }),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetTaxIdsInput = typeof GetTaxIdsInput.Type;
export const PostTaxIdsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    owner: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          customer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          customer_account: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("application"),
            Schema.Literal("customer"),
            Schema.Literal("self"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "owner_params",
        description:
          "The account or customer the tax ID belongs to. Defaults to `owner[type]=self`.",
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
  }),
);
export type PostTaxIdsInput = typeof PostTaxIdsInput.Type;
export const GetTaxIdsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTaxIdsIdInput = typeof GetTaxIdsIdInput.Type;
export const DeleteTaxIdsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type DeleteTaxIdsIdInput = typeof DeleteTaxIdsIdInput.Type;
export const DeleteTaxIdsIdOutput = /* @__PURE__ */ initializeSchema(
  () => Stripedeleted_tax_id,
);
export type DeleteTaxIdsIdOutput = typeof DeleteTaxIdsIdOutput.Type;
export const GetTaxIdsOutput = /* @__PURE__ */ initializeSchema(() =>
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
export type GetTaxIdsOutput = typeof GetTaxIdsOutput.Type;
export const PostTaxIdsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetax_id,
);
export type PostTaxIdsOutput = typeof PostTaxIdsOutput.Type;
export const GetTaxIdsIdOutput = PostTaxIdsOutput;
export type GetTaxIdsIdOutput = typeof GetTaxIdsIdOutput.Type;
export const GetTaxIdsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTaxIdsError = typeof GetTaxIdsError.Type;
export const PostTaxIdsError = GetTaxIdsError;
export type PostTaxIdsError = typeof PostTaxIdsError.Type;
export const GetTaxIdsIdError = GetTaxIdsError;
export type GetTaxIdsIdError = typeof GetTaxIdsIdError.Type;
export const DeleteTaxIdsIdError = GetTaxIdsError;
export type DeleteTaxIdsIdError = typeof DeleteTaxIdsIdError.Type;

/**
 * The GetTaxIdsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxIdsOperation: StripeOperation & {
  readonly input: typeof GetTaxIdsInput;
  readonly output: typeof GetTaxIdsOutput;
  readonly error: typeof GetTaxIdsError;
} = {
  name: "GetTaxIds",
  method: "GET",
  path: "/v1/tax_ids",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "owner",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxIdsInput,
  output: GetTaxIdsOutput,
  error: GetTaxIdsError,
};
/**
 * The PostTaxIdsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxIdsOperation: StripeOperation & {
  readonly input: typeof PostTaxIdsInput;
  readonly output: typeof PostTaxIdsOutput;
  readonly error: typeof PostTaxIdsError;
} = {
  name: "PostTaxIds",
  method: "POST",
  path: "/v1/tax_ids",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxIdsInput,
  output: PostTaxIdsOutput,
  error: PostTaxIdsError,
};
/**
 * The GetTaxIdsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxIdsIdOperation: StripeOperation & {
  readonly input: typeof GetTaxIdsIdInput;
  readonly output: typeof GetTaxIdsIdOutput;
  readonly error: typeof GetTaxIdsIdError;
} = {
  name: "GetTaxIdsId",
  method: "GET",
  path: "/v1/tax_ids/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxIdsIdInput,
  output: GetTaxIdsIdOutput,
  error: GetTaxIdsIdError,
};
/**
 * The DeleteTaxIdsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteTaxIdsIdOperation: StripeOperation & {
  readonly input: typeof DeleteTaxIdsIdInput;
  readonly output: typeof DeleteTaxIdsIdOutput;
  readonly error: typeof DeleteTaxIdsIdError;
} = {
  name: "DeleteTaxIdsId",
  method: "DELETE",
  path: "/v1/tax_ids/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteTaxIdsIdInput,
  output: DeleteTaxIdsIdOutput,
  error: DeleteTaxIdsIdError,
};
/**
 * The makeTaxIdsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTaxIdsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetTaxIds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxIds = Effect.fn("taxIds.GetTaxIds")(function* (
    input: GetTaxIdsInput,
  ) {
    const response: GetTaxIdsOutput = yield* client.invoke(
      GetTaxIdsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTaxIds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTaxIds = Effect.fn("taxIds.PostTaxIds")(function* (
    input: PostTaxIdsInput,
  ) {
    const response: PostTaxIdsOutput = yield* client.invoke(
      PostTaxIdsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTaxIdsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxIdsId = Effect.fn("taxIds.GetTaxIdsId")(function* (
    input: GetTaxIdsIdInput,
  ) {
    const response: GetTaxIdsIdOutput = yield* client.invoke(
      GetTaxIdsIdOperation,
      input,
    );
    return response;
  });
  /**
   * The DeleteTaxIdsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const DeleteTaxIdsId = Effect.fn("taxIds.DeleteTaxIdsId")(function* (
    input: DeleteTaxIdsIdInput,
  ) {
    const response: DeleteTaxIdsIdOutput = yield* client.invoke(
      DeleteTaxIdsIdOperation,
      input,
    );
    return response;
  });
  return {
    GetTaxIds,
    PostTaxIds,
    GetTaxIdsId,
    DeleteTaxIdsId,
  };
});
