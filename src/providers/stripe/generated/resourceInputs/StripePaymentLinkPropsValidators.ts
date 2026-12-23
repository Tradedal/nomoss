// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  type ResourceEntity,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";

export type StripePaymentLinkPropsSchemaInputResourceInputProperties = {
  readonly hosted_confirmation?: { readonly custom_message?: string } & {
    readonly [x: string]: Schema.Json;
  };
  readonly redirect?: { readonly url: string } & {
    readonly [x: string]: Schema.Json;
  };
  readonly type: "hosted_confirmation" | "redirect";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives =
  | "account"
  | "self";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_1 =
  | "auto"
  | "required";
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_1 = {
  readonly payment_method_reuse_agreement?: {
    readonly position: "auto" | "hidden";
  } & { readonly [x: string]: Schema.Json };
  readonly promotions?: "auto" | "none";
  readonly terms_of_service?: "none" | "required";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputItems =
  globalThis.ReadonlyArray<
    {
      readonly dropdown?: {
        readonly default_value?: string;
        readonly options: globalThis.ReadonlyArray<
          { readonly label: string; readonly value: string } & {
            readonly [x: string]: Schema.Json;
          }
        >;
      } & { readonly [x: string]: Schema.Json };
      readonly key: string;
      readonly label: { readonly custom: string; readonly type: "custom" } & {
        readonly [x: string]: Schema.Json;
      };
      readonly numeric?: {
        readonly default_value?: string;
        readonly maximum_length?: number;
        readonly minimum_length?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly optional?: boolean;
      readonly text?: {
        readonly default_value?: string;
        readonly maximum_length?: number;
        readonly minimum_length?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly type: "dropdown" | "numeric" | "text";
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_2 = {
  readonly after_submit?:
    | ({ readonly message: string } & { readonly [x: string]: Schema.Json })
    | "";
  readonly shipping_address?:
    | ({ readonly message: string } & { readonly [x: string]: Schema.Json })
    | "";
  readonly submit?:
    | ({ readonly message: string } & { readonly [x: string]: Schema.Json })
    | "";
  readonly terms_of_service_acceptance?:
    | ({ readonly message: string } & { readonly [x: string]: Schema.Json })
    | "";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_2 =
  | "always"
  | "if_required";
export type StripePaymentLinkPropsSchemaInputResourceInputItems_1 =
  globalThis.ReadonlyArray<string>;
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_3 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_4 =
  | "account"
  | "self";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_5 =
  | { readonly [x: string]: string }
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_6 =
  | ({
      readonly amount_tax_display?:
        | ""
        | "exclude_tax"
        | "include_inclusive_tax";
      readonly template?: string;
    } & { readonly [x: string]: Schema.Json })
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputItems_2 =
  globalThis.ReadonlyArray<
    {
      readonly adjustable_quantity?: {
        readonly enabled: boolean;
        readonly maximum?: number;
        readonly minimum?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly price?: string;
      readonly price_data?: {
        readonly currency: string;
        readonly product?: string;
        readonly product_data?: {
          readonly description?: string;
          readonly images?: globalThis.ReadonlyArray<string>;
          readonly metadata?: { readonly [x: string]: string };
          readonly name: string;
          readonly tax_code?: string;
          readonly tax_details?: {
            readonly performance_location?: string;
            readonly tax_code?: string | "";
          } & { readonly [x: string]: Schema.Json };
          readonly unit_label?: string;
        } & { readonly [x: string]: Schema.Json };
        readonly recurring?: {
          readonly interval: "day" | "month" | "week" | "year";
          readonly interval_count?: number;
        } & { readonly [x: string]: Schema.Json };
        readonly tax_behavior?: "exclusive" | "inclusive" | "unspecified";
        readonly unit_amount?: number;
        readonly unit_amount_decimal?: string;
      } & { readonly [x: string]: Schema.Json };
      readonly quantity: number;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_3 = {
  readonly enabled?: boolean;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_4 = {
  readonly [x: string]: string;
};
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_5 = {
  readonly business?: {
    readonly enabled: boolean;
    readonly optional?: boolean;
  } & { readonly [x: string]: Schema.Json };
  readonly individual?: {
    readonly enabled: boolean;
    readonly optional?: boolean;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputItems_3 =
  globalThis.ReadonlyArray<
    {
      readonly adjustable_quantity?: {
        readonly enabled: boolean;
        readonly maximum?: number;
        readonly minimum?: number;
      } & { readonly [x: string]: Schema.Json };
      readonly price: string;
      readonly quantity: number;
    } & { readonly [x: string]: Schema.Json }
  >;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_6 = {
  readonly capture_method?: "" | "automatic" | "automatic_async" | "manual";
  readonly description?: string;
  readonly metadata?: { readonly [x: string]: string };
  readonly setup_future_usage?: "off_session" | "on_session";
  readonly statement_descriptor?: string;
  readonly statement_descriptor_suffix?: string;
  readonly transfer_group?: string;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_7 =
  | "always"
  | "if_required";
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_7 = {
  readonly card?: {
    readonly restrictions?: {
      readonly brands_blocked?: globalThis.ReadonlyArray<
        "american_express" | "discover_global_network" | "mastercard" | "visa"
      >;
    } & { readonly [x: string]: Schema.Json };
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputItems_4 =
  globalThis.ReadonlyArray<
    | "affirm"
    | "afterpay_clearpay"
    | "alipay"
    | "alma"
    | "au_becs_debit"
    | "bacs_debit"
    | "bancontact"
    | "billie"
    | "bizum"
    | "blik"
    | "boleto"
    | "card"
    | "cashapp"
    | "eps"
    | "fpx"
    | "giropay"
    | "grabpay"
    | "ideal"
    | "klarna"
    | "konbini"
    | "link"
    | "mb_way"
    | "mobilepay"
    | "multibanco"
    | "oxxo"
    | "p24"
    | "pay_by_bank"
    | "paynow"
    | "paypal"
    | "paypay"
    | "payto"
    | "pix"
    | "promptpay"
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
    | "zip"
  >;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_8 = {
  readonly enabled: boolean;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_9 = {
  readonly completed_sessions: { readonly limit: number } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_10 = {
  readonly allowed_countries: globalThis.ReadonlyArray<
    | "AC"
    | "AD"
    | "AE"
    | "AF"
    | "AG"
    | "AI"
    | "AL"
    | "AM"
    | "AO"
    | "AQ"
    | "AR"
    | "AT"
    | "AU"
    | "AW"
    | "AX"
    | "AZ"
    | "BA"
    | "BB"
    | "BD"
    | "BE"
    | "BF"
    | "BG"
    | "BH"
    | "BI"
    | "BJ"
    | "BL"
    | "BM"
    | "BN"
    | "BO"
    | "BQ"
    | "BR"
    | "BS"
    | "BT"
    | "BV"
    | "BW"
    | "BY"
    | "BZ"
    | "CA"
    | "CD"
    | "CF"
    | "CG"
    | "CH"
    | "CI"
    | "CK"
    | "CL"
    | "CM"
    | "CN"
    | "CO"
    | "CR"
    | "CV"
    | "CW"
    | "CY"
    | "CZ"
    | "DE"
    | "DJ"
    | "DK"
    | "DM"
    | "DO"
    | "DZ"
    | "EC"
    | "EE"
    | "EG"
    | "EH"
    | "ER"
    | "ES"
    | "ET"
    | "FI"
    | "FJ"
    | "FK"
    | "FO"
    | "FR"
    | "GA"
    | "GB"
    | "GD"
    | "GE"
    | "GF"
    | "GG"
    | "GH"
    | "GI"
    | "GL"
    | "GM"
    | "GN"
    | "GP"
    | "GQ"
    | "GR"
    | "GS"
    | "GT"
    | "GU"
    | "GW"
    | "GY"
    | "HK"
    | "HN"
    | "HR"
    | "HT"
    | "HU"
    | "ID"
    | "IE"
    | "IL"
    | "IM"
    | "IN"
    | "IO"
    | "IQ"
    | "IS"
    | "IT"
    | "JE"
    | "JM"
    | "JO"
    | "JP"
    | "KE"
    | "KG"
    | "KH"
    | "KI"
    | "KM"
    | "KN"
    | "KR"
    | "KW"
    | "KY"
    | "KZ"
    | "LA"
    | "LB"
    | "LC"
    | "LI"
    | "LK"
    | "LR"
    | "LS"
    | "LT"
    | "LU"
    | "LV"
    | "LY"
    | "MA"
    | "MC"
    | "MD"
    | "ME"
    | "MF"
    | "MG"
    | "MK"
    | "ML"
    | "MM"
    | "MN"
    | "MO"
    | "MQ"
    | "MR"
    | "MS"
    | "MT"
    | "MU"
    | "MV"
    | "MW"
    | "MX"
    | "MY"
    | "MZ"
    | "NA"
    | "NC"
    | "NE"
    | "NG"
    | "NI"
    | "NL"
    | "NO"
    | "NP"
    | "NR"
    | "NU"
    | "NZ"
    | "OM"
    | "PA"
    | "PE"
    | "PF"
    | "PG"
    | "PH"
    | "PK"
    | "PL"
    | "PM"
    | "PN"
    | "PR"
    | "PS"
    | "PT"
    | "PY"
    | "QA"
    | "RE"
    | "RO"
    | "RS"
    | "RU"
    | "RW"
    | "SA"
    | "SB"
    | "SC"
    | "SD"
    | "SE"
    | "SG"
    | "SH"
    | "SI"
    | "SJ"
    | "SK"
    | "SL"
    | "SM"
    | "SN"
    | "SO"
    | "SR"
    | "SS"
    | "ST"
    | "SV"
    | "SX"
    | "SZ"
    | "TA"
    | "TC"
    | "TD"
    | "TF"
    | "TG"
    | "TH"
    | "TJ"
    | "TK"
    | "TL"
    | "TM"
    | "TN"
    | "TO"
    | "TR"
    | "TT"
    | "TV"
    | "TW"
    | "TZ"
    | "UA"
    | "UG"
    | "US"
    | "UY"
    | "UZ"
    | "VA"
    | "VC"
    | "VE"
    | "VG"
    | "VN"
    | "VU"
    | "WF"
    | "WS"
    | "XK"
    | "YE"
    | "YT"
    | "ZA"
    | "ZM"
    | "ZW"
    | "ZZ"
  >;
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_8 =
  | "auto"
  | "book"
  | "donate"
  | "pay"
  | "subscribe";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_9 =
  | globalThis.ReadonlyArray<
      { readonly name: string; readonly value: string } & {
        readonly [x: string]: Schema.Json;
      }
    >
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_10 =
  | "account"
  | "self";
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_11 = {
  readonly [x: string]: string;
};
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_12 = {
  readonly end_behavior: {
    readonly missing_payment_method: "cancel" | "create_invoice" | "pause";
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_13 = {
  readonly enabled: boolean;
  readonly required?: "if_supported" | "never";
} & { readonly [x: string]: Schema.Json };
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_14 = {
  readonly account?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11;
  readonly type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11;
};
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12 =
  | globalThis.ReadonlyArray<
      ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "tax-id";
      }>
    >
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_16 = {
  readonly account?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13;
  readonly type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_4;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13;
};
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_15 = {
  readonly account_tax_ids?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12;
  readonly custom_fields?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_3;
  readonly description?: string;
  readonly footer?: string;
  readonly issuer?: StripePaymentLinkPropsSchemaInputResourceInputProperties_16;
  readonly metadata?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_5;
  readonly rendering_options?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_6;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12
    | StripePaymentLinkPropsSchemaInputResourceInputProperties_16;
};
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "shipping-rate";
  }>;
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15 =
  | globalThis.ReadonlyArray<
      ResourceEntity<{
        readonly provider: "stripe";
        readonly service: "billing";
        readonly resource: "tax-id";
      }>
    >
  | "";
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_18 = {
  readonly account?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16;
  readonly type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_10;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16;
};
export type StripePaymentLinkPropsSchemaInputResourceInputProperties_17 = {
  readonly account_tax_ids?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15;
  readonly custom_fields?: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_9;
  readonly description?: string;
  readonly footer?: string;
  readonly issuer?: StripePaymentLinkPropsSchemaInputResourceInputProperties_18;
} & {
  readonly [x: string]:
    | ResourceInputJson
    | StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15
    | StripePaymentLinkPropsSchemaInputResourceInputProperties_18;
};
export type StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17 =
  ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "v1-account";
  }>;

export const StripePaymentLinkPropsSchemaInputResourceInputProperties =
  Schema.StructWithRest(
    Schema.Struct({
      hosted_confirmation: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            custom_message: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(500).annotate({
                  expected: "a string with at most 500 code points",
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
        ).annotate({ title: "after_completion_confirmation_page_params" }),
      ),
      redirect: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            url: Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
            ).check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "after_completion_redirect_params" }),
      ),
      type: Schema.Literals(["hosted_confirmation", "redirect"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "after_completion_params",
    description: "Behavior after the purchase is complete.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives =
  Schema.Literals(["account", "self"]);
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_1 =
  Schema.Literals(["auto", "required"]).annotate({
    description:
      "Configuration for collecting the customer's billing address. Defaults to `auto`.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_1 =
  Schema.StructWithRest(
    Schema.Struct({
      payment_method_reuse_agreement: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({ position: Schema.Literals(["auto", "hidden"]) }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "payment_method_reuse_agreement_params" }),
      ),
      promotions: Schema.optionalKey(Schema.Literals(["auto", "none"])),
      terms_of_service: Schema.optionalKey(
        Schema.Literals(["none", "required"]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "consent_collection_params",
    description: "Configure fields to gather active consent from customers.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputItems = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      dropdown: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            default_value: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(100).annotate({
                  expected: "a string with at most 100 code points",
                }),
              ),
            ),
            options: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  label: Schema.String.check(
                    Schema.isMaxCodePoints(100).annotate({
                      expected: "a string with at most 100 code points",
                    }),
                  ),
                  value: Schema.String.check(
                    Schema.isMaxCodePoints(100).annotate({
                      expected: "a string with at most 100 code points",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "custom_field_option_param" }),
            )
              .check(
                Schema.isMinLength(1).annotate({
                  expected: "a value with a length of at least 1",
                }),
              )
              .check(
                Schema.isMaxLength(200).annotate({
                  expected: "a value with a length of at most 200",
                }),
              ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "custom_field_dropdown_param" }),
      ),
      key: Schema.String.check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      ),
      label: Schema.StructWithRest(
        Schema.Struct({
          custom: Schema.String.check(
            Schema.isMaxCodePoints(100).annotate({
              expected: "a string with at most 100 code points",
            }),
          ),
          type: Schema.Literal("custom"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "custom_field_label_param" }),
      numeric: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            default_value: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(255).annotate({
                  expected: "a string with at most 255 code points",
                }),
              ),
            ),
            maximum_length: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
                }),
              ),
            ),
            minimum_length: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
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
        ).annotate({ title: "custom_field_numeric_param" }),
      ),
      optional: Schema.optionalKey(Schema.Boolean),
      text: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            default_value: Schema.optionalKey(
              Schema.String.check(
                Schema.isMaxCodePoints(255).annotate({
                  expected: "a string with at most 255 code points",
                }),
              ),
            ),
            maximum_length: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
                }),
              ),
            ),
            minimum_length: Schema.optionalKey(
              Schema.Int.check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ).check(
                Schema.isLessThanOrEqualTo(255).annotate({
                  expected: "a value less than or equal to 255",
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
        ).annotate({ title: "custom_field_text_param" }),
      ),
      type: Schema.Literals(["dropdown", "numeric", "text"]),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "custom_field_param" }),
)
  .annotate({
    description:
      "Collect additional information from your customer using custom fields. Up to 3 fields are supported. You can't set this parameter if `ui_mode` is `elements`.",
  })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxLength(3).annotate({
      expected: "a value with a length of at most 3",
    }),
  );
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_2 =
  Schema.StructWithRest(
    Schema.Struct({
      after_submit: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.check(
                Schema.isMaxCodePoints(1200).annotate({
                  expected: "a string with at most 1200 code points",
                }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_text_position_param" }),
          Schema.Literal(""),
        ]),
      ),
      shipping_address: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.check(
                Schema.isMaxCodePoints(1200).annotate({
                  expected: "a string with at most 1200 code points",
                }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_text_position_param" }),
          Schema.Literal(""),
        ]),
      ),
      submit: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.check(
                Schema.isMaxCodePoints(1200).annotate({
                  expected: "a string with at most 1200 code points",
                }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_text_position_param" }),
          Schema.Literal(""),
        ]),
      ),
      terms_of_service_acceptance: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.check(
                Schema.isMaxCodePoints(1200).annotate({
                  expected: "a string with at most 1200 code points",
                }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "custom_text_position_param" }),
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
    title: "custom_text_param",
    description:
      "Display additional text for your customers using custom text. You can't set this parameter if `ui_mode` is `elements`.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_2 =
  Schema.Literals(["always", "if_required"]).annotate({
    description:
      "Configures whether [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link create a [Customer](https://docs.stripe.com/api/customers).",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputItems_1 =
  Schema.Array(
    Schema.String.check(
      Schema.isMaxCodePoints(5000).annotate({
        expected: "a string with at most 5000 code points",
      }),
    ),
  ).annotate({
    description: "Specifies which fields in the response should be expanded.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_3 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_4 =
  Schema.Literals(["account", "self"]);
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_5 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_6 =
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
    ).annotate({ title: "payment_link_rendering_options_param" }),
    Schema.Literal(""),
  ]);
export const StripePaymentLinkPropsSchemaInputResourceInputItems_2 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        adjustable_quantity: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              enabled: Schema.Boolean,
              maximum: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(999999).annotate({
                    expected: "a value less than or equal to 999999",
                  }),
                ),
              ),
              minimum: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(999998).annotate({
                    expected: "a value less than or equal to 999998",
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
          ).annotate({ title: "adjustable_quantity_params" }),
        ),
        price: Schema.optionalKey(
          Schema.String.check(
            Schema.isMaxCodePoints(5000).annotate({
              expected: "a string with at most 5000 code points",
            }),
          ),
        ),
        price_data: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              currency: Schema.String.annotate({ format: "currency" }),
              product: Schema.optionalKey(
                Schema.String.check(
                  Schema.isMaxCodePoints(5000).annotate({
                    expected: "a string with at most 5000 code points",
                  }),
                ),
              ),
              product_data: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isMaxCodePoints(40000).annotate({
                          expected: "a string with at most 40000 code points",
                        }),
                      ),
                    ),
                    images: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isMinLength(1).annotate({
                            expected: "a value with a length of at least 1",
                          }),
                        ).check(
                          Schema.isMaxCodePoints(2048).annotate({
                            expected: "a string with at most 2048 code points",
                          }),
                        ),
                      ),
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
                    name: Schema.String.check(
                      Schema.isMaxCodePoints(5000).annotate({
                        expected: "a string with at most 5000 code points",
                      }),
                    ),
                    tax_code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isMaxCodePoints(5000).annotate({
                          expected: "a string with at most 5000 code points",
                        }),
                      ),
                    ),
                    tax_details: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          performance_location: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isMaxCodePoints(5000).annotate({
                                expected:
                                  "a string with at most 5000 code points",
                              }),
                            ),
                          ),
                          tax_code: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Literal("")]),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "tax_details" }),
                    ),
                    unit_label: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isMaxCodePoints(12).annotate({
                          expected: "a string with at most 12 code points",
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
                ).annotate({ title: "product_data" }),
              ),
              recurring: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    interval: Schema.Literals(["day", "month", "week", "year"]),
                    interval_count: Schema.optionalKey(
                      Schema.Int.check(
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
              ),
              tax_behavior: Schema.optionalKey(
                Schema.Literals(["exclusive", "inclusive", "unspecified"]),
              ),
              unit_amount: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(99999999999999).annotate({
                    expected: "a value less than or equal to 99999999999999",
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
          ).annotate({ title: "custom_amount_price_data_with_product_data" }),
        ),
        quantity: Schema.Int.check(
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
    ).annotate({ title: "line_items_create_params" }),
  )
    .annotate({
      description:
        "The line items representing what is being sold. Each line item represents an item being sold. Up to 20 line items are supported.",
    })
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    );
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_3 =
  Schema.StructWithRest(
    Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "managed_payments_params",
    description:
      "Settings for Managed Payments for this Payment Link and resulting [CheckoutSessions](/api/checkout/sessions/object), [PaymentIntents](/api/payment_intents/object), [Invoices](/api/invoices/object), and [Subscriptions](/api/subscriptions/object).",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_4 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ).annotate({
    description:
      "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. Metadata associated with this Payment Link will automatically be copied to [checkout sessions](https://docs.stripe.com/api/checkout/sessions) created by this payment link.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_5 =
  Schema.StructWithRest(
    Schema.Struct({
      business: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            optional: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "name_collection_business_params" }),
      ),
      individual: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            enabled: Schema.Boolean,
            optional: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "name_collection_individual_params" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "name_collection_params",
    description:
      "Controls settings applied for collecting the customer's name.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputItems_3 =
  Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        adjustable_quantity: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              enabled: Schema.Boolean,
              maximum: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(999999).annotate({
                    expected: "a value less than or equal to 999999",
                  }),
                ),
              ),
              minimum: Schema.optionalKey(
                Schema.Int.check(
                  Schema.isGreaterThanOrEqualTo(0).annotate({
                    expected: "a value greater than or equal to 0",
                  }),
                ).check(
                  Schema.isLessThanOrEqualTo(999998).annotate({
                    expected: "a value less than or equal to 999998",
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
          ).annotate({ title: "optional_item_adjustable_quantity_params" }),
        ),
        price: Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
        quantity: Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ).check(
          Schema.isLessThanOrEqualTo(10000000000).annotate({
            expected: "a value less than or equal to 10000000000",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "optional_item_params" }),
  )
    .annotate({
      description:
        "A list of optional items the customer can add to their order at checkout. Use this parameter to pass one-time or recurring [Prices](https://docs.stripe.com/api/prices).\nThere is a maximum of 10 optional items allowed on a payment link, and the existing limits on the number of line items allowed on a payment link apply to the combined number of line items and optional items.\nThere is a maximum of 20 combined line items and optional items.",
    })
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    );
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_6 =
  Schema.StructWithRest(
    Schema.Struct({
      capture_method: Schema.optionalKey(
        Schema.Literals(["", "automatic", "automatic_async", "manual"]),
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        ),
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
      setup_future_usage: Schema.optionalKey(
        Schema.Literals(["off_session", "on_session"]),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
          }),
        ),
      ),
      statement_descriptor_suffix: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(22).annotate({
            expected: "a string with at most 22 code points",
          }),
        ),
      ),
      transfer_group: Schema.optionalKey(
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
    title: "payment_intent_data_params",
    description:
      "A subset of parameters to be passed to PaymentIntent creation for Checkout Sessions in `payment` mode.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_7 =
  Schema.Literals(["always", "if_required"]).annotate({
    description:
      "Specify whether Checkout should collect a payment method. When set to `if_required`, Checkout will not collect a payment method when the total due for the session is 0.This may occur if the Checkout Session includes a free trial or a discount.\n\nCan only be set in `subscription` mode. Defaults to `always`.\n\nIf you'd like information on how to collect a payment method outside of Checkout, read the guide on [configuring subscriptions with a free trial](https://docs.stripe.com/payments/checkout/free-trials).",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_7 =
  Schema.StructWithRest(
    Schema.Struct({
      card: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            restrictions: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  brands_blocked: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals([
                        "american_express",
                        "discover_global_network",
                        "mastercard",
                        "visa",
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
              ).annotate({ title: "card_restrictions_params" }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "card_payment_method_options_params" }),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "payment_method_options_params",
    description: "Payment-method-specific configuration.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputItems_4 =
  Schema.Array(
    Schema.Literals([
      "affirm",
      "afterpay_clearpay",
      "alipay",
      "alma",
      "au_becs_debit",
      "bacs_debit",
      "bancontact",
      "billie",
      "bizum",
      "blik",
      "boleto",
      "card",
      "cashapp",
      "eps",
      "fpx",
      "giropay",
      "grabpay",
      "ideal",
      "klarna",
      "konbini",
      "link",
      "mb_way",
      "mobilepay",
      "multibanco",
      "oxxo",
      "p24",
      "pay_by_bank",
      "paynow",
      "paypal",
      "paypay",
      "payto",
      "pix",
      "promptpay",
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
    ]),
  ).annotate({
    description:
      "The list of payment method types that customers can use. If no value is passed, Stripe will dynamically show relevant payment methods from your [payment method settings](https://dashboard.stripe.com/settings/payment_methods) (20+ payment methods [supported](https://docs.stripe.com/payments/payment-methods/integration-options#payment-method-product-support)).",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_8 =
  Schema.StructWithRest(Schema.Struct({ enabled: Schema.Boolean }), [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ]).annotate({
    title: "phone_number_collection_params",
    description:
      "Controls phone number collection settings during checkout.\n\nWe recommend that you review your privacy policy and check with your legal contacts.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_9 =
  Schema.StructWithRest(
    Schema.Struct({
      completed_sessions: Schema.StructWithRest(
        Schema.Struct({
          limit: Schema.Int.check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ).check(
            Schema.isLessThanOrEqualTo(999).annotate({
              expected: "a value less than or equal to 999",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ title: "completed_sessions_params" }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "restrictions_params",
    description: "Settings that restrict the usage of a payment link.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_10 =
  Schema.StructWithRest(
    Schema.Struct({
      allowed_countries: Schema.Array(
        Schema.Literals([
          "AC",
          "AD",
          "AE",
          "AF",
          "AG",
          "AI",
          "AL",
          "AM",
          "AO",
          "AQ",
          "AR",
          "AT",
          "AU",
          "AW",
          "AX",
          "AZ",
          "BA",
          "BB",
          "BD",
          "BE",
          "BF",
          "BG",
          "BH",
          "BI",
          "BJ",
          "BL",
          "BM",
          "BN",
          "BO",
          "BQ",
          "BR",
          "BS",
          "BT",
          "BV",
          "BW",
          "BY",
          "BZ",
          "CA",
          "CD",
          "CF",
          "CG",
          "CH",
          "CI",
          "CK",
          "CL",
          "CM",
          "CN",
          "CO",
          "CR",
          "CV",
          "CW",
          "CY",
          "CZ",
          "DE",
          "DJ",
          "DK",
          "DM",
          "DO",
          "DZ",
          "EC",
          "EE",
          "EG",
          "EH",
          "ER",
          "ES",
          "ET",
          "FI",
          "FJ",
          "FK",
          "FO",
          "FR",
          "GA",
          "GB",
          "GD",
          "GE",
          "GF",
          "GG",
          "GH",
          "GI",
          "GL",
          "GM",
          "GN",
          "GP",
          "GQ",
          "GR",
          "GS",
          "GT",
          "GU",
          "GW",
          "GY",
          "HK",
          "HN",
          "HR",
          "HT",
          "HU",
          "ID",
          "IE",
          "IL",
          "IM",
          "IN",
          "IO",
          "IQ",
          "IS",
          "IT",
          "JE",
          "JM",
          "JO",
          "JP",
          "KE",
          "KG",
          "KH",
          "KI",
          "KM",
          "KN",
          "KR",
          "KW",
          "KY",
          "KZ",
          "LA",
          "LB",
          "LC",
          "LI",
          "LK",
          "LR",
          "LS",
          "LT",
          "LU",
          "LV",
          "LY",
          "MA",
          "MC",
          "MD",
          "ME",
          "MF",
          "MG",
          "MK",
          "ML",
          "MM",
          "MN",
          "MO",
          "MQ",
          "MR",
          "MS",
          "MT",
          "MU",
          "MV",
          "MW",
          "MX",
          "MY",
          "MZ",
          "NA",
          "NC",
          "NE",
          "NG",
          "NI",
          "NL",
          "NO",
          "NP",
          "NR",
          "NU",
          "NZ",
          "OM",
          "PA",
          "PE",
          "PF",
          "PG",
          "PH",
          "PK",
          "PL",
          "PM",
          "PN",
          "PR",
          "PS",
          "PT",
          "PY",
          "QA",
          "RE",
          "RO",
          "RS",
          "RU",
          "RW",
          "SA",
          "SB",
          "SC",
          "SD",
          "SE",
          "SG",
          "SH",
          "SI",
          "SJ",
          "SK",
          "SL",
          "SM",
          "SN",
          "SO",
          "SR",
          "SS",
          "ST",
          "SV",
          "SX",
          "SZ",
          "TA",
          "TC",
          "TD",
          "TF",
          "TG",
          "TH",
          "TJ",
          "TK",
          "TL",
          "TM",
          "TN",
          "TO",
          "TR",
          "TT",
          "TV",
          "TW",
          "TZ",
          "UA",
          "UG",
          "US",
          "UY",
          "UZ",
          "VA",
          "VC",
          "VE",
          "VG",
          "VN",
          "VU",
          "WF",
          "WS",
          "XK",
          "YE",
          "YT",
          "ZA",
          "ZM",
          "ZW",
          "ZZ",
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
    title: "shipping_address_collection_params",
    description:
      "Configuration for collecting the customer's shipping address.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_8 =
  Schema.Literals(["auto", "book", "donate", "pay", "subscribe"]).annotate({
    description:
      "Describes the type of transaction being performed in order to customize relevant text on the page, such as the submit button. Changing this value will also affect the hostname in the [url](https://docs.stripe.com/api/payment_links/payment_links/object#url) property (example: `donate.stripe.com`).",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_9 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_10 =
  Schema.Literals(["account", "self"]);
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_11 =
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  );
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_12 =
  Schema.StructWithRest(
    Schema.Struct({
      end_behavior: Schema.StructWithRest(
        Schema.Struct({
          missing_payment_method: Schema.Literals([
            "cancel",
            "create_invoice",
            "pause",
          ]),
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
  ).annotate({ title: "trial_settings_config" });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_13 =
  Schema.StructWithRest(
    Schema.Struct({
      enabled: Schema.Boolean,
      required: Schema.optionalKey(Schema.Literals(["if_supported", "never"])),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "tax_id_collection_params",
    description: "Controls tax ID collection during checkout.",
  });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_14 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11,
      ),
      type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripePaymentLinkPropsSchemaInputResourceInputAlternatives_11,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12 =
  Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("tax-id"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaxIdId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ).check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_16 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13,
      ),
      type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_4,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripePaymentLinkPropsSchemaInputResourceInputAlternatives_13,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_15 =
  Schema.StructWithRest(
    Schema.Struct({
      account_tax_ids: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12,
      ),
      custom_fields: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_3,
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(1500).annotate({
            expected: "a string with at most 1500 code points",
          }),
        ),
      ),
      footer: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      issuer: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputProperties_16,
      ),
      metadata: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_5,
      ),
      rendering_options: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_6,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripePaymentLinkPropsSchemaInputResourceInputAlternatives_12,
          StripePaymentLinkPropsSchemaInputResourceInputProperties_16,
        ]),
      ),
    ],
  ).annotate({ title: "invoice_settings_params" });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_14 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15 =
  Schema.Union([
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("tax-id"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TaxIdId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ).check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Schema.Literal(""),
  ]);
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16 =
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
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_18 =
  Schema.StructWithRest(
    Schema.Struct({
      account: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16,
      ),
      type: StripePaymentLinkPropsSchemaInputResourceInputAlternatives_10,
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripePaymentLinkPropsSchemaInputResourceInputAlternatives_16,
        ]),
      ),
    ],
  ).annotate({ title: "param" });
export const StripePaymentLinkPropsSchemaInputResourceInputProperties_17 =
  Schema.StructWithRest(
    Schema.Struct({
      account_tax_ids: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15,
      ),
      custom_fields: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputAlternatives_9,
      ),
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        ),
      ),
      footer: Schema.optionalKey(
        Schema.String.check(
          Schema.isMaxCodePoints(5000).annotate({
            expected: "a string with at most 5000 code points",
          }),
        ),
      ),
      issuer: Schema.optionalKey(
        StripePaymentLinkPropsSchemaInputResourceInputProperties_18,
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Union([
          ResourceInputJsonSchema,
          StripePaymentLinkPropsSchemaInputResourceInputAlternatives_15,
          StripePaymentLinkPropsSchemaInputResourceInputProperties_18,
        ]),
      ),
    ],
  ).annotate({ title: "subscription_data_invoice_settings_params" });
export const StripePaymentLinkPropsSchemaInputResourceInputAlternatives_17 =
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
