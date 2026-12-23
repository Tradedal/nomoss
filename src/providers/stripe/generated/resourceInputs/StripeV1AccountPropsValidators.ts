// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripeV1AccountPropsSchemaInputResourceInputAlternatives =
  | ({
      readonly account_holder_name?: string;
      readonly account_holder_type?: "company" | "individual";
      readonly account_number: string;
      readonly account_type?: "checking" | "futsu" | "savings" | "toza";
      readonly country: string;
      readonly currency?: string;
      readonly documents?: {
        readonly bank_account_ownership_verification?: {
          readonly files?: globalThis.ReadonlyArray<string>;
        } & { readonly [x: string]: Schema.Json };
      } & { readonly [x: string]: Schema.Json };
      readonly object?: "bank_account";
      readonly routing_number?: string;
    } & { readonly [x: string]: Schema.Json })
  | string;
export type StripeV1AccountPropsSchemaInputResourceInputProperties = {
  readonly annual_revenue?: {
    readonly amount: number;
    readonly currency: string;
    readonly fiscal_year_end: string;
  } & { readonly [x: string]: Schema.Json };
  readonly estimated_worker_count?: number;
  readonly mcc?: string;
  readonly minority_owned_business_designation?: globalThis.ReadonlyArray<
    | "lgbtqi_owned_business"
    | "minority_owned_business"
    | "none_of_these_apply"
    | "prefer_not_to_answer"
    | "women_owned_business"
  >;
  readonly monthly_estimated_revenue?: {
    readonly amount: number;
    readonly currency: string;
  } & { readonly [x: string]: Schema.Json };
  readonly name?: string;
  readonly product_description?: string;
  readonly specified_commercial_transactions_act_url?: string | "";
  readonly support_address?: {
    readonly city?: string;
    readonly country?: string;
    readonly line1?: string;
    readonly line2?: string;
    readonly postal_code?: string;
    readonly state?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly support_email?: string;
  readonly support_phone?: string;
  readonly support_url?: string | "";
  readonly url?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_1 =
  | "company"
  | "government_entity"
  | "individual"
  | "non_profit";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_1 = {
  readonly acss_debit_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly affirm_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly afterpay_clearpay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly alma_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly amazon_pay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly app_distribution?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly au_becs_debit_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly bacs_debit_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly bancontact_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly billie_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly bizum_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly blik_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly blik_recurring_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly boleto_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly card_issuing?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly card_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly cartes_bancaires_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly cashapp_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly crypto_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly eps_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly fpx_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly gb_bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly giropay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly grabpay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly ideal_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly india_international_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly jcb_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly jp_bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly kakao_pay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly klarna_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly konbini_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly kr_card_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly legacy_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly link_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly mb_way_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly mobilepay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly multibanco_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly mx_bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly naver_pay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly nz_bank_account_becs_debit_payments?: {
    readonly requested?: boolean;
  } & { readonly [x: string]: Schema.Json };
  readonly oxxo_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly p24_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly pay_by_bank_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly payco_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly paynow_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly paypay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly payto_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly pix_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly promptpay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly revolut_pay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly samsung_pay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly satispay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly scalapay_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly sepa_bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly sepa_debit_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly sequra_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly sofort_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly sunbit_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly swish_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly tax_reporting_us_1099_k?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly tax_reporting_us_1099_misc?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly transfers?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly treasury?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly twint_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly upi_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly us_bank_account_ach_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly us_bank_transfer_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly vipps_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly wero_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
  readonly zip_payments?: { readonly requested?: boolean } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_2 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_3 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
  readonly town?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_4 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
  readonly town?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_5 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_6 = {
  readonly date?: number;
  readonly ip?: string;
  readonly user_agent?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_7 = {
  readonly date?: number;
  readonly ip?: string;
  readonly user_agent?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_2 =
  | ""
  | "qualified_entity_exceeds_ownership_threshold"
  | "qualifies_as_financial_institution";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_8 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_9 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_3 =
  | ({ readonly day: number; readonly month: number; readonly year: number } & {
      readonly [x: string]: Schema.Json;
    })
  | "";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_10 = {
  readonly date?: number;
  readonly ip?: string;
  readonly user_agent?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_4 =
  | ""
  | "free_zone_establishment"
  | "free_zone_llc"
  | "government_instrumentality"
  | "governmental_unit"
  | "incorporated_non_profit"
  | "incorporated_partnership"
  | "limited_liability_partnership"
  | "llc"
  | "multi_member_llc"
  | "private_company"
  | "private_corporation"
  | "private_partnership"
  | "public_company"
  | "public_corporation"
  | "public_partnership"
  | "registered_charity"
  | "single_member_llc"
  | "sole_establishment"
  | "sole_proprietorship"
  | "tax_exempt_government_instrumentality"
  | "unincorporated_association"
  | "unincorporated_non_profit"
  | "unincorporated_partnership";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_11 = {
  readonly fees?: { readonly payer?: "account" | "application" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly losses?: { readonly payments?: "application" | "stripe" } & {
    readonly [x: string]: Schema.Json;
  };
  readonly requirement_collection?: "application" | "stripe";
  readonly stripe_dashboard?: {
    readonly type?: "express" | "full" | "none";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_12 = {
  readonly bank_account_ownership_verification?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly company_license?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly company_memorandum_of_association?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly company_ministerial_decree?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly company_registration_verification?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly company_tax_id_verification?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly proof_of_address?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly proof_of_business_presence?: {
    readonly files?: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
  readonly proof_of_registration?: {
    readonly files?: globalThis.ReadonlyArray<string>;
    readonly signer?: { readonly person?: string } & {
      readonly [x: string]: Schema.Json;
    };
  } & { readonly [x: string]: Schema.Json };
  readonly proof_of_ultimate_beneficial_ownership?: {
    readonly files?: globalThis.ReadonlyArray<string>;
    readonly signer?: { readonly person?: string } & {
      readonly [x: string]: Schema.Json;
    };
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<string>;
export type StripeV1AccountPropsSchemaInputResourceInputProperties_13 = {
  readonly payments_pricing?: string | "";
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_14 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_15 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
  readonly town?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_16 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
  readonly town?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_5 =
  | ({ readonly day: number; readonly month: number; readonly year: number } & {
      readonly [x: string]: Schema.Json;
    })
  | "";
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_6 =
  | globalThis.ReadonlyArray<string>
  | "";
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_7 =
  | { readonly [x: string]: string }
  | "";
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_8 =
  | "existing"
  | "none";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_17 = {
  readonly city?: string;
  readonly country?: string;
  readonly line1?: string;
  readonly line2?: string;
  readonly postal_code?: string;
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_18 = {
  readonly director?: boolean;
  readonly executive?: boolean;
  readonly owner?: boolean;
  readonly percent_ownership?: number | "";
  readonly title?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_9 =
  | { readonly [x: string]: string }
  | "";
export type StripeV1AccountPropsSchemaInputResourceInputProperties_19 = {
  readonly display_name?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_20 = {
  readonly tos_acceptance?: {
    readonly date?: number;
    readonly ip?: string;
    readonly user_agent?: string | "";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_21 = {
  readonly decline_on?: {
    readonly avs_failure?: boolean;
    readonly cvc_failure?: boolean;
  } & { readonly [x: string]: Schema.Json };
  readonly statement_descriptor_prefix?: string;
  readonly statement_descriptor_prefix_kana?: string | "";
  readonly statement_descriptor_prefix_kanji?: string | "";
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_22 = {
  readonly hosted_payment_method_save?: "always" | "never" | "offer";
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_23 = {
  readonly statement_descriptor?: string;
  readonly statement_descriptor_kana?: string;
  readonly statement_descriptor_kanji?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_24 = {
  readonly debit_negative_balances?: boolean;
  readonly schedule?: {
    readonly delay_days?: "minimum" | number;
    readonly interval?: "daily" | "manual" | "monthly" | "weekly";
    readonly monthly_anchor?: number;
    readonly monthly_payout_days?: globalThis.ReadonlyArray<number>;
    readonly weekly_anchor?:
      | "friday"
      | "monday"
      | "saturday"
      | "sunday"
      | "thursday"
      | "tuesday"
      | "wednesday";
    readonly weekly_payout_days?: globalThis.ReadonlyArray<
      "friday" | "monday" | "thursday" | "tuesday" | "wednesday"
    >;
  } & { readonly [x: string]: Schema.Json };
  readonly statement_descriptor?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_25 = {
  readonly additional_files?: globalThis.ReadonlyArray<string>;
  readonly goods_type?: "digital_content" | "other";
  readonly site?: {
    readonly accessible?: { readonly [x: string]: Schema.Json };
    readonly in_development?: {
      readonly password: string;
      readonly username?: string;
    } & { readonly [x: string]: Schema.Json };
    readonly restricted?: { readonly payment_flow_file?: string } & {
      readonly [x: string]: Schema.Json;
    };
    readonly type?: "accessible" | "in_development" | "restricted";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_26 = {
  readonly creditor_id?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_27 = {
  readonly tos_acceptance?: {
    readonly date?: number;
    readonly ip?: string;
    readonly user_agent?: string | "";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputProperties_28 = {
  readonly date?: number;
  readonly ip?: string;
  readonly service_agreement?: string;
  readonly user_agent?: string;
} & { readonly [x: string]: Schema.Json };
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_10 =
  | "custom"
  | "express"
  | "standard";
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_11 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_12 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputProperties_30 = {
  readonly back?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_11;
  readonly front?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_12;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_11
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_12;
};
export type StripeV1AccountPropsSchemaInputResourceInputProperties_29 = {
  readonly document?: StripeV1AccountPropsSchemaInputResourceInputProperties_30;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputProperties_30;
};
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_13 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_14 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputProperties_32 = {
  readonly back?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_13;
  readonly front?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_14;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_13
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_14;
};
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_15 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_16 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputProperties_33 = {
  readonly back?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_15;
  readonly front?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_16;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_15
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_16;
};
export type StripeV1AccountPropsSchemaInputResourceInputProperties_31 = {
  readonly additional_document?: StripeV1AccountPropsSchemaInputResourceInputProperties_32;
  readonly document?: StripeV1AccountPropsSchemaInputResourceInputProperties_33;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputProperties_32
    | StripeV1AccountPropsSchemaInputResourceInputProperties_33;
};
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_17 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputAlternatives_18 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "file";
  }>;
export type StripeV1AccountPropsSchemaInputResourceInputProperties_34 = {
  readonly icon?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_17;
  readonly logo?: StripeV1AccountPropsSchemaInputResourceInputAlternatives_18;
  readonly primary_color?: string;
  readonly secondary_color?: string;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_17
    | StripeV1AccountPropsSchemaInputResourceInputAlternatives_18;
};

export const StripeV1AccountPropsSchemaInputResourceInputAlternatives =
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        account_holder_name: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        account_holder_type: Schema.optionalKey(
          Schema.Literals(["company", "individual"]),
        ),
        account_number: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        account_type: Schema.optionalKey(
          Schema.Literals(["checking", "futsu", "savings", "toza"]),
        ),
        country: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({ format: "currency" }),
        ),
        documents: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              bank_account_ownership_verification: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    files: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isMaxCodePoints(500).annotate({
                            expected: "a string with at most 500 code points",
                          }),
                        ),
                      ),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "documents_param" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "external_account_documents_param" }),
        ),
        object: Schema.optionalKey(Schema.Literal("bank_account")),
        routing_number: Schema.optionalKey(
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
    ).annotate({ title: "external_account_payout_bank_account" }),
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ]).annotate({
    description:
      "Either a token, like the ones returned by [Stripe.js](https://stripe.com/docs/js), or a dictionary containing a user's bank account details.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      annual_revenue: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.Int,
            currency: Schema.String.annotate({ format: "currency" }),
            fiscal_year_end: Schema.String.check(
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
        ).annotate({ title: "annual_revenue_specs" }),
      ),
      estimated_worker_count: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      mcc: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(4).annotate({
            expected: "a string with at most 4 code points",
          }),
        ),
      ),
      minority_owned_business_designation: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            "lgbtqi_owned_business",
            "minority_owned_business",
            "none_of_these_apply",
            "prefer_not_to_answer",
            "women_owned_business",
          ]),
        ),
      ),
      monthly_estimated_revenue: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.Int.check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
            currency: Schema.String.annotate({ format: "currency" }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "monthly_estimated_revenue_specs" }),
      ),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      product_description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(40000).annotate({
            expected: "a string with at most 40000 code points",
          }),
        ),
      ),
      specified_commercial_transactions_act_url: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      support_address: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(100).annotate({
                  expected: "a string with at most 100 code points",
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
                Schema.isMaxCodePoints(200).annotate({
                  expected: "a string with at most 200 code points",
                }),
              ),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(200).annotate({
                  expected: "a string with at most 200 code points",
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
        ).annotate({ title: "address_specs" }),
      ),
      support_email: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ).check(
          Schema.isMaxCodePoints(800).annotate({
            expected: "a string with at most 800 code points",
          }),
        ),
      ),
      support_phone: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      support_url: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          ).check(
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      url: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(900).annotate({
            expected: "a string with at most 900 code points",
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
    title: "business_profile_specs_api_params",
    description: "Business information about the account.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals([
    "company",
    "government_entity",
    "individual",
    "non_profit",
  ]).annotate({
    description:
      "The business type. Once you create an [Account Link](/api/account_links) or [Account Session](/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      acss_debit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      affirm_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      afterpay_clearpay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      alma_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      amazon_pay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      app_distribution: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      au_becs_debit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      bacs_debit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      bancontact_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      billie_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      bizum_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      blik_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      blik_recurring_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      boleto_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      card_issuing: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      card_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "protectable_capability_param" }),
      ),
      cartes_bancaires_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      cashapp_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      crypto_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      eps_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      fpx_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      gb_bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      giropay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      grabpay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      ideal_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      india_international_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      jcb_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      jp_bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      kakao_pay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      klarna_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      konbini_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      kr_card_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      legacy_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      link_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      mb_way_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      mobilepay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      multibanco_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      mx_bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      naver_pay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      nz_bank_account_becs_debit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      oxxo_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      p24_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      pay_by_bank_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      payco_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      paynow_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      paypay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      payto_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      pix_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      promptpay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      revolut_pay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      samsung_pay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      satispay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      scalapay_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      sepa_bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      sepa_debit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      sequra_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      sofort_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      sunbit_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      swish_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      tax_reporting_us_1099_k: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      tax_reporting_us_1099_misc: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      transfers: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      treasury: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      twint_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      upi_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      us_bank_account_ach_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      us_bank_transfer_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      vipps_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      wero_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
      zip_payments: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ requested: Schema.optionalKey(Schema.Boolean) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "capability_param" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "capabilities_param",
    description:
      "Each key of the dictionary represents a capability, and each capability\nmaps to its settings (for example, whether it has been requested or not). Each\ncapability is inactive until you have provided its specific\nrequirements and Stripe has verified them. An account might have some\nof its requested capabilities be active and some be inactive.\n\nRequired when [account.controller.stripe_dashboard.type](/api/accounts/create#create_account-controller-dashboard-type)\nis `none`, which includes Custom accounts.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "legal_entity_and_kyc_address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_3 =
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
      town: Schema.optionalKey(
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
  ).annotate({ title: "japan_address_kana_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_4 =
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
      town: Schema.optionalKey(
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
  ).annotate({ title: "japan_address_kanji_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_5 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_6 =
  Schema.StructWithRest(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.Number.annotate({ format: "unix-time" })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
      ),
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
        ),
      ),
      user_agent: Schema.optionalKey(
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
  ).annotate({ title: "company_directorship_declaration" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_7 =
  Schema.StructWithRest(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.Number.annotate({ format: "unix-time" })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
      ),
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
        ),
      ),
      user_agent: Schema.optionalKey(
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
  ).annotate({ title: "company_ownership_declaration" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals([
    "",
    "qualified_entity_exceeds_ownership_threshold",
    "qualifies_as_financial_institution",
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_8 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_9 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_3 =
  Schema.Union([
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
          Schema.isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "registration_date_specs" }),
    Schema.Literal(""),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_10 =
  Schema.StructWithRest(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.Number.annotate({ format: "unix-time" })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
      ),
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
        ),
      ),
      user_agent: Schema.optionalKey(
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
  ).annotate({ title: "company_representative_declaration" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Literals([
    "",
    "free_zone_establishment",
    "free_zone_llc",
    "government_instrumentality",
    "governmental_unit",
    "incorporated_non_profit",
    "incorporated_partnership",
    "limited_liability_partnership",
    "llc",
    "multi_member_llc",
    "private_company",
    "private_corporation",
    "private_partnership",
    "public_company",
    "public_corporation",
    "public_partnership",
    "registered_charity",
    "single_member_llc",
    "sole_establishment",
    "sole_proprietorship",
    "tax_exempt_government_instrumentality",
    "unincorporated_association",
    "unincorporated_non_profit",
    "unincorporated_partnership",
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_11 =
  Schema.StructWithRest(
    Schema.Struct({
      fees: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            payer: Schema.optionalKey(
              Schema.Literals(["account", "application"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "controller_fees_specs_api_params" }),
      ),
      losses: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            payments: Schema.optionalKey(
              Schema.Literals(["application", "stripe"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "controller_losses_specs_api_params" }),
      ),
      requirement_collection: Schema.optionalKey(
        Schema.Literals(["application", "stripe"]),
      ),
      stripe_dashboard: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals(["express", "full", "none"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "controller_dashboard_specs_api_params" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "controller_specs_api_params",
    description:
      "Configures the account's Dashboard access, loss liability, requirements collection, and Stripe fee responsibility.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_12 =
  Schema.StructWithRest(
    Schema.Struct({
      bank_account_ownership_verification: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      company_license: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      company_memorandum_of_association: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      company_ministerial_decree: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      company_registration_verification: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      company_tax_id_verification: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      proof_of_address: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      proof_of_business_presence: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "documents_param" }),
      ),
      proof_of_registration: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
            signer: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  person: Schema.optionalKey(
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
              ).annotate({ title: "signer_name_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "signer_param" }),
      ),
      proof_of_ultimate_beneficial_ownership: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            files: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isMaxCodePoints(500).annotate({
                    expected: "a string with at most 500 code points",
                  }),
                ),
              ),
            ),
            signer: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  person: Schema.optionalKey(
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
              ).annotate({ title: "signer_name_param" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "signer_param" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "documents_specs",
    description:
      "Documents that may be submitted to satisfy various informational requests.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMaxCodePoints(5000).annotate({
      expected: "a string with at most 5000 code points",
    }),
  ),
).annotate({
  description: "Specifies which fields in the response should be expanded.",
});
export const StripeV1AccountPropsSchemaInputResourceInputProperties_13 =
  Schema.StructWithRest(
    Schema.Struct({
      payments_pricing: Schema.optionalKey(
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
    title: "account_groups_specs",
    description:
      "A hash of account group type to tokens. These are account groups this account should be added to.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_14 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_15 =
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
      town: Schema.optionalKey(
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
  ).annotate({ title: "japan_address_kana_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_16 =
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
      town: Schema.optionalKey(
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
  ).annotate({ title: "japan_address_kanji_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_5 =
  Schema.Union([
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
          Schema.isGreaterThanOrEqualTo(1900).annotate({
            expected: "a value greater than or equal to 1900",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "date_of_birth_specs" }),
    Schema.Literal(""),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_6 =
  Schema.Union([
    Schema.Array(
      Schema.String.check(
        Schema.isMaxCodePoints(300).annotate({
          expected: "a string with at most 300 code points",
        }),
      ),
    ),
    Schema.Literal(""),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_7 =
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
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_8 =
  Schema.Literals(["existing", "none"]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_17 =
  Schema.StructWithRest(
    Schema.Struct({
      city: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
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
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ),
      ),
      line2: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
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
  ).annotate({ title: "address_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_18 =
  Schema.StructWithRest(
    Schema.Struct({
      director: Schema.optionalKey(Schema.Boolean),
      executive: Schema.optionalKey(Schema.Boolean),
      owner: Schema.optionalKey(Schema.Boolean),
      percent_ownership: Schema.optionalKey(
        Schema.Union([
          Schema.Finite.check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      title: Schema.optionalKey(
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
  ).annotate({ title: "individual_relationship_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_9 =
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
export const StripeV1AccountPropsSchemaInputResourceInputProperties_19 =
  Schema.StructWithRest(
    Schema.Struct({ display_name: Schema.optionalKey(Schema.String) }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "bacs_debit_payments_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_20 =
  Schema.StructWithRest(
    Schema.Struct({
      tos_acceptance: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            date: Schema.optionalKey(
              Schema.Number.annotate({ format: "unix-time" })
                .check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
            ),
            ip: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinCodePoints(2).annotate({
                  expected: "a string with at least 2 code points",
                }),
              ),
            ),
            user_agent: Schema.optionalKey(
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
        ).annotate({ title: "settings_terms_of_service_specs" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "card_issuing_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_21 =
  Schema.StructWithRest(
    Schema.Struct({
      decline_on: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            avs_failure: Schema.optionalKey(Schema.Boolean),
            cvc_failure: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "decline_charge_on_specs" }),
      ),
      statement_descriptor_prefix: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(10).annotate({
            expected: "a string with at most 10 code points",
          }),
        ),
      ),
      statement_descriptor_prefix_kana: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(10).annotate({
              expected: "a string with at most 10 code points",
            }),
          ),
          Schema.Literal(""),
        ]),
      ),
      statement_descriptor_prefix_kanji: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(10).annotate({
              expected: "a string with at most 10 code points",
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
  ).annotate({ title: "card_payments_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_22 =
  Schema.StructWithRest(
    Schema.Struct({
      hosted_payment_method_save: Schema.optionalKey(
        Schema.Literals(["always", "never", "offer"]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "invoices_settings_specs_create" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_23 =
  Schema.StructWithRest(
    Schema.Struct({
      statement_descriptor: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
          }),
        ),
      ),
      statement_descriptor_kana: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
          }),
        ),
      ),
      statement_descriptor_kanji: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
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
  ).annotate({ title: "payments_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_24 =
  Schema.StructWithRest(
    Schema.Struct({
      debit_negative_balances: Schema.optionalKey(Schema.Boolean),
      schedule: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            delay_days: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("minimum"),
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(31).annotate({
                    expected: "a value less than or equal to 31",
                  }),
                ),
              ]),
            ),
            interval: Schema.optionalKey(
              Schema.Literals(["daily", "manual", "monthly", "weekly"]),
            ),
            monthly_anchor: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(31).annotate({
                  expected: "a value less than or equal to 31",
                }),
              ),
            ),
            monthly_payout_days: Schema.optionalKey(
              Schema.Array(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(31).annotate({
                    expected: "a value less than or equal to 31",
                  }),
                ),
              ),
            ),
            weekly_anchor: Schema.optionalKey(
              Schema.Literals([
                "friday",
                "monday",
                "saturday",
                "sunday",
                "thursday",
                "tuesday",
                "wednesday",
              ]),
            ),
            weekly_payout_days: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
                  "friday",
                  "monday",
                  "thursday",
                  "tuesday",
                  "wednesday",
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
        ).annotate({ title: "transfer_schedule_specs" }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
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
  ).annotate({ title: "payout_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_25 =
  Schema.StructWithRest(
    Schema.Struct({
      additional_files: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
      ),
      goods_type: Schema.optionalKey(
        Schema.Literals(["digital_content", "other"]),
      ),
      site: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            accessible: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "paypay_site_accessible_specs" }),
            ),
            in_development: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  password: Schema.String.check(
                    Schema.isMaxCodePoints(5000).annotate({
                      expected: "a string with at most 5000 code points",
                    }),
                  ),
                  username: Schema.optionalKey(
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
              ).annotate({ title: "paypay_site_in_development_specs" }),
            ),
            restricted: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  payment_flow_file: Schema.optionalKey(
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
              ).annotate({ title: "paypay_site_restricted_specs" }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(["accessible", "in_development", "restricted"]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "paypay_site_specs" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "paypay_payments_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_26 =
  Schema.StructWithRest(
    Schema.Struct({ creditor_id: Schema.optionalKey(Schema.String) }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "sepa_debit_payments_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_27 =
  Schema.StructWithRest(
    Schema.Struct({
      tos_acceptance: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            date: Schema.optionalKey(
              Schema.Number.annotate({ format: "unix-time" })
                .check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
            ),
            ip: Schema.optionalKey(
              Schema.String.check(
                Schema.isMinCodePoints(2).annotate({
                  expected: "a string with at least 2 code points",
                }),
              ),
            ),
            user_agent: Schema.optionalKey(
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
        ).annotate({ title: "settings_terms_of_service_specs" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "treasury_settings_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_28 =
  Schema.StructWithRest(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.Number.annotate({ format: "unix-time" })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
      ),
      ip: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
        ),
      ),
      service_agreement: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      user_agent: Schema.optionalKey(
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
    title: "tos_acceptance_specs",
    description:
      "Details on the account's acceptance of the [Stripe Services Agreement](/connect/updating-accounts#tos-acceptance). This property can only be updated for accounts where [controller.requirement_collection](/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts. This property defaults to a `full` service agreement when empty.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_10 =
  Schema.Literals(["custom", "express", "standard"]).annotate({
    description:
      "The `type` parameter is deprecated. Use [`controller`](/api/accounts/create#create_account-controller) instead to configure dashboard access, fee payer, loss liability, and requirement collection.",
  });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_11 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_12 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_30 =
  Schema.StructWithRest(
    Schema.Struct({
      back: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_11,
      ),
      front: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_12,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_11,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_12,
        ]),
      ),
    ],
  ).annotate({ title: "verification_document_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_29 =
  Schema.StructWithRest(
    Schema.Struct({
      document: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputProperties_30,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputProperties_30,
        ]),
      ),
    ],
  ).annotate({ title: "verification_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_13 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_14 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_32 =
  Schema.StructWithRest(
    Schema.Struct({
      back: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_13,
      ),
      front: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_14,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_13,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_14,
        ]),
      ),
    ],
  ).annotate({ title: "person_verification_document_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_15 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_16 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_33 =
  Schema.StructWithRest(
    Schema.Struct({
      back: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_15,
      ),
      front: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_16,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_15,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_16,
        ]),
      ),
    ],
  ).annotate({ title: "person_verification_document_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputProperties_31 =
  Schema.StructWithRest(
    Schema.Struct({
      additional_document: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputProperties_32,
      ),
      document: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputProperties_33,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputProperties_32,
          StripeV1AccountPropsSchemaInputResourceInputProperties_33,
        ]),
      ),
    ],
  ).annotate({ title: "person_verification_specs" });
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_17 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputAlternatives_18 =
  Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("stripe"),
          service: Schema.Literal("billing"),
          resource: Schema.Literal("file"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
  ]);
export const StripeV1AccountPropsSchemaInputResourceInputProperties_34 =
  Schema.StructWithRest(
    Schema.Struct({
      icon: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_17,
      ),
      logo: Schema.optionalKey(
        StripeV1AccountPropsSchemaInputResourceInputAlternatives_18,
      ),
      primary_color: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      secondary_color: Schema.optionalKey(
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
        Schema.Union([
          ResourceInputJsonSchema,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_17,
          StripeV1AccountPropsSchemaInputResourceInputAlternatives_18,
        ]),
      ),
    ],
  ).annotate({ title: "branding_settings_specs" });
