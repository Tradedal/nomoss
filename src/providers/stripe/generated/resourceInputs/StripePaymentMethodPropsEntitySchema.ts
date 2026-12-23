// This schema module comes from the selected resource contracts. Do not edit.

// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's compiled regular expressions.
import { Schema } from "effect";
import {
  annotateResourceSchema,
  type ResourceEntity,
  ResourceReferenceSchema,
} from "nomoss/core/resource/model";
import { StripePaymentMethodResourceSchema } from "./StripePaymentMethodPropsSchema.js";
import {
  StripePaymentMethodPropsSchemaInputResourceInputAlternatives,
  StripePaymentMethodPropsSchemaInputResourceInputAlternatives_1,
  StripePaymentMethodPropsSchemaInputResourceInputAlternatives_2,
  StripePaymentMethodPropsSchemaInputResourceInputItems,
  StripePaymentMethodPropsSchemaInputResourceInputProperties,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_1,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_2,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_3,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_4,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_5,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_6,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_7,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_8,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_9,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_10,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_11,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_12,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_13,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_14,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_15,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_16,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_17,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_18,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_19,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_20,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_21,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_22,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_23,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_24,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_25,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_26,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_27,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_28,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_29,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_30,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_31,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_32,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_33,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_34,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_35,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_36,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_37,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_38,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_39,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_40,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_41,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_42,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_43,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_44,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_45,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_46,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_47,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_48,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_49,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_50,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_51,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_52,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_53,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_54,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_55,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_56,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_57,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_58,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_59,
  StripePaymentMethodPropsSchemaInputResourceInputProperties_60,
} from "./StripePaymentMethodPropsValidators.js";

export type StripePaymentMethodPropsEntity = {
  readonly acss_debit?: StripePaymentMethodPropsSchemaInputResourceInputProperties;
  readonly affirm?: StripePaymentMethodPropsSchemaInputResourceInputProperties_1;
  readonly afterpay_clearpay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_2;
  readonly alipay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_3;
  readonly allow_redisplay?: StripePaymentMethodPropsSchemaInputResourceInputAlternatives;
  readonly alma?: StripePaymentMethodPropsSchemaInputResourceInputProperties_4;
  readonly amazon_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_5;
  readonly au_becs_debit?: StripePaymentMethodPropsSchemaInputResourceInputProperties_6;
  readonly bacs_debit?: StripePaymentMethodPropsSchemaInputResourceInputProperties_7;
  readonly bancontact?: StripePaymentMethodPropsSchemaInputResourceInputProperties_8;
  readonly billie?: StripePaymentMethodPropsSchemaInputResourceInputProperties_9;
  readonly billing_details?: StripePaymentMethodPropsSchemaInputResourceInputProperties_10;
  readonly bizum?: StripePaymentMethodPropsSchemaInputResourceInputProperties_11;
  readonly blik?: StripePaymentMethodPropsSchemaInputResourceInputProperties_12;
  readonly boleto?: StripePaymentMethodPropsSchemaInputResourceInputProperties_13;
  readonly card?: StripePaymentMethodPropsSchemaInputResourceInputAlternatives_1;
  readonly cashapp?: StripePaymentMethodPropsSchemaInputResourceInputProperties_14;
  readonly crypto?: StripePaymentMethodPropsSchemaInputResourceInputProperties_15;
  readonly custom?: StripePaymentMethodPropsSchemaInputResourceInputProperties_16;
  readonly customer?: ResourceEntity<{
    readonly provider: "stripe";
    readonly service: "billing";
    readonly resource: "customer";
  }>;
  readonly customer_balance?: StripePaymentMethodPropsSchemaInputResourceInputProperties_17;
  readonly eps?: StripePaymentMethodPropsSchemaInputResourceInputProperties_18;
  readonly expand?: StripePaymentMethodPropsSchemaInputResourceInputItems;
  readonly fpx?: StripePaymentMethodPropsSchemaInputResourceInputProperties_19;
  readonly giropay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_20;
  readonly grabpay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_21;
  readonly ideal?: StripePaymentMethodPropsSchemaInputResourceInputProperties_22;
  readonly interac_present?: StripePaymentMethodPropsSchemaInputResourceInputProperties_23;
  readonly kakao_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_24;
  readonly klarna?: StripePaymentMethodPropsSchemaInputResourceInputProperties_25;
  readonly konbini?: StripePaymentMethodPropsSchemaInputResourceInputProperties_26;
  readonly kr_card?: StripePaymentMethodPropsSchemaInputResourceInputProperties_27;
  readonly link?: StripePaymentMethodPropsSchemaInputResourceInputProperties_28;
  readonly mb_way?: StripePaymentMethodPropsSchemaInputResourceInputProperties_29;
  readonly metadata?: StripePaymentMethodPropsSchemaInputResourceInputProperties_30;
  readonly mobilepay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_31;
  readonly multibanco?: StripePaymentMethodPropsSchemaInputResourceInputProperties_32;
  readonly naver_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_33;
  readonly nz_bank_account?: StripePaymentMethodPropsSchemaInputResourceInputProperties_34;
  readonly oxxo?: StripePaymentMethodPropsSchemaInputResourceInputProperties_35;
  readonly p24?: StripePaymentMethodPropsSchemaInputResourceInputProperties_36;
  readonly pay_by_bank?: StripePaymentMethodPropsSchemaInputResourceInputProperties_37;
  readonly payco?: StripePaymentMethodPropsSchemaInputResourceInputProperties_38;
  readonly payment_method?: string;
  readonly paynow?: StripePaymentMethodPropsSchemaInputResourceInputProperties_39;
  readonly paypal?: StripePaymentMethodPropsSchemaInputResourceInputProperties_40;
  readonly paypay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_41;
  readonly payto?: StripePaymentMethodPropsSchemaInputResourceInputProperties_42;
  readonly pix?: StripePaymentMethodPropsSchemaInputResourceInputProperties_43;
  readonly promptpay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_44;
  readonly radar_options?: StripePaymentMethodPropsSchemaInputResourceInputProperties_45;
  readonly revolut_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_46;
  readonly samsung_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_47;
  readonly satispay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_48;
  readonly scalapay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_49;
  readonly sepa_debit?: StripePaymentMethodPropsSchemaInputResourceInputProperties_50;
  readonly sequra?: StripePaymentMethodPropsSchemaInputResourceInputProperties_51;
  readonly sofort?: StripePaymentMethodPropsSchemaInputResourceInputProperties_52;
  readonly sunbit?: StripePaymentMethodPropsSchemaInputResourceInputProperties_53;
  readonly swish?: StripePaymentMethodPropsSchemaInputResourceInputProperties_54;
  readonly twint?: StripePaymentMethodPropsSchemaInputResourceInputProperties_55;
  readonly type?: StripePaymentMethodPropsSchemaInputResourceInputAlternatives_2;
  readonly upi?: StripePaymentMethodPropsSchemaInputResourceInputProperties_56;
  readonly us_bank_account?: StripePaymentMethodPropsSchemaInputResourceInputProperties_57;
  readonly wechat_pay?: StripePaymentMethodPropsSchemaInputResourceInputProperties_58;
  readonly wero?: StripePaymentMethodPropsSchemaInputResourceInputProperties_59;
  readonly zip?: StripePaymentMethodPropsSchemaInputResourceInputProperties_60;
};

export const StripePaymentMethodPropsEntitySchema = annotateResourceSchema(
  Schema.Struct({
    acss_debit: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties,
    ),
    affirm: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_1,
    ),
    afterpay_clearpay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_2,
    ),
    alipay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_3,
    ),
    allow_redisplay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputAlternatives,
    ),
    alma: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_4,
    ),
    amazon_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_5,
    ),
    au_becs_debit: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_6,
    ),
    bacs_debit: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_7,
    ),
    bancontact: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_8,
    ),
    billie: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_9,
    ),
    billing_details: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_10,
    ),
    bizum: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_11,
    ),
    blik: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_12,
    ),
    boleto: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_13,
    ),
    card: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputAlternatives_1,
    ),
    cashapp: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_14,
    ),
    crypto: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_15,
    ),
    custom: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_16,
    ),
    customer: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("stripe"),
              service: Schema.Literal("billing"),
              resource: Schema.Literal("customer"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["CustomerId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
      ]),
    ),
    customer_balance: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_17,
    ),
    eps: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_18,
    ),
    expand: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputItems,
    ),
    fpx: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_19,
    ),
    giropay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_20,
    ),
    grabpay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_21,
    ),
    ideal: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_22,
    ),
    interac_present: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_23,
    ),
    kakao_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_24,
    ),
    klarna: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_25,
    ),
    konbini: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_26,
    ),
    kr_card: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_27,
    ),
    link: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_28,
    ),
    mb_way: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_29,
    ),
    metadata: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_30,
    ),
    mobilepay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_31,
    ),
    multibanco: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_32,
    ),
    naver_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_33,
    ),
    nz_bank_account: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_34,
    ),
    oxxo: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_35,
    ),
    p24: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_36,
    ),
    pay_by_bank: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_37,
    ),
    payco: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_38,
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The PaymentMethod to share.",
      }).check(
        Schema.isMaxCodePoints(5000).annotate({
          expected: "a string with at most 5000 code points",
        }),
      ),
    ),
    paynow: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_39,
    ),
    paypal: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_40,
    ),
    paypay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_41,
    ),
    payto: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_42,
    ),
    pix: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_43,
    ),
    promptpay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_44,
    ),
    radar_options: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_45,
    ),
    revolut_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_46,
    ),
    samsung_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_47,
    ),
    satispay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_48,
    ),
    scalapay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_49,
    ),
    sepa_debit: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_50,
    ),
    sequra: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_51,
    ),
    sofort: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_52,
    ),
    sunbit: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_53,
    ),
    swish: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_54,
    ),
    twint: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_55,
    ),
    type: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputAlternatives_2,
    ),
    upi: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_56,
    ),
    us_bank_account: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_57,
    ),
    wechat_pay: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_58,
    ),
    wero: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_59,
    ),
    zip: Schema.optionalKey(
      StripePaymentMethodPropsSchemaInputResourceInputProperties_60,
    ),
  }),
  StripePaymentMethodResourceSchema,
);
