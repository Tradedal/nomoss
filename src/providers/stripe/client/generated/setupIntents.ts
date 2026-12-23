// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripesetup_intent } from "./models/setupIntents.js";
import { schemaPattern_37 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetSetupIntentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    attach_to_self: Schema.optionalKey(Schema.Boolean),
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
    customer: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    payment_method: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetSetupIntentsInput = typeof GetSetupIntentsInput.Type;
export const PostSetupIntentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allowed_payment_method_types: Schema.optionalKey(
      Schema.Array(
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
          Schema.Literal("boku_promptpay"),
          Schema.Literal("boleto"),
          Schema.Literal("capchase_pay"),
          Schema.Literal("card"),
          Schema.Literal("card_present"),
          Schema.Literal("cashapp"),
          Schema.Literal("check_scan"),
          Schema.Literal("click_to_pay"),
          Schema.Literal("crypto"),
          Schema.Literal("customer_balance"),
          Schema.Literal("demo_pay"),
          Schema.Literal("duitnow"),
          Schema.Literal("dummy_auth_push"),
          Schema.Literal("dummy_passthrough_card"),
          Schema.Literal("edenred"),
          Schema.Literal("eps"),
          Schema.Literal("fpx"),
          Schema.Literal("gcash"),
          Schema.Literal("getbalance"),
          Schema.Literal("gift_card"),
          Schema.Literal("giropay"),
          Schema.Literal("gopay"),
          Schema.Literal("grabpay"),
          Schema.Literal("id_bank_transfer"),
          Schema.Literal("ideal"),
          Schema.Literal("interac_present"),
          Schema.Literal("kakao_pay"),
          Schema.Literal("klarna"),
          Schema.Literal("knet"),
          Schema.Literal("konbini"),
          Schema.Literal("kr_card"),
          Schema.Literal("kr_market"),
          Schema.Literal("kriya"),
          Schema.Literal("link"),
          Schema.Literal("mb_way"),
          Schema.Literal("mobilepay"),
          Schema.Literal("momo"),
          Schema.Literal("mondu"),
          Schema.Literal("multibanco"),
          Schema.Literal("naver_pay"),
          Schema.Literal("netbanking"),
          Schema.Literal("ng_bank"),
          Schema.Literal("ng_bank_transfer"),
          Schema.Literal("ng_card"),
          Schema.Literal("ng_market"),
          Schema.Literal("ng_ussd"),
          Schema.Literal("ng_wallet"),
          Schema.Literal("nz_bank_account"),
          Schema.Literal("octopus"),
          Schema.Literal("oxxo"),
          Schema.Literal("p24"),
          Schema.Literal("paper_check"),
          Schema.Literal("pay_by_bank"),
          Schema.Literal("payco"),
          Schema.Literal("paynow"),
          Schema.Literal("paypal"),
          Schema.Literal("paypay"),
          Schema.Literal("payto"),
          Schema.Literal("pix"),
          Schema.Literal("promptpay"),
          Schema.Literal("qris"),
          Schema.Literal("rechnung"),
          Schema.Literal("revolut_pay"),
          Schema.Literal("samsung_pay"),
          Schema.Literal("satispay"),
          Schema.Literal("scalapay"),
          Schema.Literal("sepa_debit"),
          Schema.Literal("sequra"),
          Schema.Literal("shop_pay"),
          Schema.Literal("shopeepay"),
          Schema.Literal("sofort"),
          Schema.Literal("south_korea_market"),
          Schema.Literal("stripe_balance"),
          Schema.Literal("sunbit"),
          Schema.Literal("swish"),
          Schema.Literal("tamara"),
          Schema.Literal("test_pay"),
          Schema.Literal("touch_n_go"),
          Schema.Literal("truemoney"),
          Schema.Literal("twint"),
          Schema.Literal("upi"),
          Schema.Literal("us_bank_account"),
          Schema.Literal("us_cash_voucher"),
          Schema.Literal("vipps"),
          Schema.Literal("wechat_pay"),
          Schema.Literal("wero"),
          Schema.Literal("zip"),
        ]),
      ).annotate({
        description:
          "The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).",
      }),
    ),
    attach_to_self: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If present, the SetupIntent's payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account\u2019s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
      }),
    ),
    automatic_payment_methods: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          allow_redirects: Schema.optionalKey(
            Schema.Union([Schema.Literal("always"), Schema.Literal("never")]),
          ),
          enabled: Schema.Boolean,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "automatic_payment_methods_param",
        description:
          "When you enable this parameter, this SetupIntent accepts payment methods that you enable in the Dashboard and that are compatible with its other parameters.",
      }),
    ),
    confirm: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` to attempt to confirm this SetupIntent immediately. This parameter defaults to `false`. If a card is the attached payment method, you can provide a `return_url` in case further authentication is necessary.",
      }),
    ),
    confirmation_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the ConfirmationToken used to confirm this SetupIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Customer this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Customer on successful setup. Payment methods attached to other Customers cannot be used with this SetupIntent.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    customer_account: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ID of the Account this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(1000)),
    ),
    excluded_payment_method_types: Schema.optionalKey(
      Schema.Array(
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
      ).annotate({
        description:
          "The list of payment method types to exclude from use with this SetupIntent.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    flow_directions: Schema.optionalKey(
      Schema.Array(
        Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
      ).annotate({
        description:
          "Indicates the directions of money movement for which this payment method is intended to be used.\n\nInclude `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.",
      }),
    ),
    mandate_data: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            customer_acceptance: Schema.StructWithRest(
              Schema.Struct({
                accepted_at: Schema.optionalKey(
                  Schema.Number.annotate({ format: "unix-time" }).check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  ),
                ),
                offline: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ).annotate({ title: "offline_param" }),
                ),
                online: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ip_address: Schema.String.check(
                        Schema.isMinCodePoints(2),
                      ),
                      user_agent: Schema.String.check(
                        Schema.isMaxCodePoints(5000),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "online_param" }),
                ),
                type: Schema.Union([
                  Schema.Literal("offline"),
                  Schema.Literal("online"),
                ]),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "customer_acceptance_param" }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "secret_key_param" }),
        Schema.Literal(""),
      ]).annotate({
        description:
          "This hash contains details about the mandate to create. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/setup_intents/create#create_setup_intent-confirm).",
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
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Stripe account ID for which this SetupIntent is created.",
      }),
    ),
    payment_method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ID of a PaymentMethod to attach to this SetupIntent.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    payment_method_configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this SetupIntent.",
      }).check(Schema.isMaxCodePoints(100)),
    ),
    payment_method_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                institution_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                transit_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_param" }),
          ),
          affirm: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          afterpay_clearpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          alipay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          allow_redisplay: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("limited"),
              Schema.Literal("unspecified"),
            ]),
          ),
          alma: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          au_becs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          bacs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                sort_code: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          bancontact: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          billie: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          billing_details: Schema.optionalKey(
            Schema.StructWithRest(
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
                    ).annotate({ title: "billing_details_address" }),
                    Schema.Literal(""),
                  ]),
                ),
                email: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(
                      Schema.isMinLength(1),
                      Schema.isMaxCodePoints(800),
                    ),
                    Schema.Literal(""),
                  ]),
                ),
                name: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                    Schema.Literal(""),
                  ]),
                ),
                phone: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                    Schema.Literal(""),
                  ]),
                ),
                tax_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "billing_details_inner_params" }),
          ),
          bizum: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          blik: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          boleto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          cashapp: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          crypto: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          customer_balance: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          eps: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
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
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          fpx: Schema.optionalKey(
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
          giropay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          grabpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          ideal: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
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
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          interac_present: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          kakao_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          klarna: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                dob: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      day: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(31).annotate({
                          expected: "a value less than or equal to 31",
                        }),
                      ),
                      month: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                        Schema.isLessThanOrEqualTo(12).annotate({
                          expected: "a value less than or equal to 12",
                        }),
                      ),
                      year: Schema.Number.check(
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
                  ).annotate({ title: "date_of_birth" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          konbini: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          kr_card: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          link: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          mb_way: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ),
          ),
          mobilepay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          multibanco: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          naver_pay: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                funding: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("card"),
                    Schema.Literal("points"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          nz_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_holder_name: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                account_number: Schema.String.check(
                  Schema.isMaxCodePoints(5000),
                ),
                bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                branch_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                reference: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(128)),
                ),
                suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          oxxo: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          p24: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                bank: Schema.optionalKey(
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
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          pay_by_bank: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          payco: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paynow: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paypal: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          paypay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          payto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                bsb_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                pay_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          pix: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          promptpay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          radar_options: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                session: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "radar_options_with_hidden_options" }),
          ),
          revolut_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          samsung_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          satispay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          scalapay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          sequra: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          sofort: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                country: Schema.Union([
                  Schema.Literal("AT"),
                  Schema.Literal("BE"),
                  Schema.Literal("DE"),
                  Schema.Literal("ES"),
                  Schema.Literal("IT"),
                  Schema.Literal("NL"),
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
          sunbit: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          swish: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          twint: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          type: Schema.Union([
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
            Schema.Literal("cashapp"),
            Schema.Literal("crypto"),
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
          upi: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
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
                        Schema.String.check(Schema.isMaxCodePoints(20)),
                      ),
                      end_date: Schema.optionalKey(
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
                  ).annotate({ title: "mandate_options" }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "param" }),
          ),
          us_bank_account: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_holder_type: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("company"),
                    Schema.Literal("individual"),
                  ]),
                ),
                account_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                account_type: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("checking"),
                    Schema.Literal("savings"),
                  ]),
                ),
                financial_connections_account: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                routing_number: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                token: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_param" }),
          ),
          wechat_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          wero: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "param" }),
          ),
          zip: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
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
        title: "payment_method_data_params",
        description:
          "When included, this hash creates a PaymentMethod that is set as the [`payment_method`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-payment_method)\nvalue in the SetupIntent.",
      }),
    ),
    payment_method_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.optionalKey(
                  Schema.Union([Schema.Literal("cad"), Schema.Literal("usd")]),
                ),
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      custom_mandate_url: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(
                            Schema.isMinLength(1),
                            Schema.isMaxCodePoints(2048),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      default_for: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("invoice"),
                            Schema.Literal("subscription"),
                          ]),
                        ),
                      ),
                      interval_description: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(500)),
                      ),
                      payment_schedule: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("combined"),
                          Schema.Literal("interval"),
                          Schema.Literal("sporadic"),
                        ]),
                      ),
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
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({
                    title:
                      "setup_intent_payment_method_options_mandate_options_param",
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
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          amazon_pay: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          bacs_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      reference_prefix: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(12)),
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
                    title: "payment_method_options_mandate_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          bizum: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          blik: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      expires_at: Schema.optionalKey(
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
                  ).annotate({
                    title:
                      "setup_intent_payment_method_options_mandate_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          card: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      amount_type: Schema.Union([
                        Schema.Literal("fixed"),
                        Schema.Literal("maximum"),
                      ]),
                      currency: Schema.String.annotate({ format: "currency" }),
                      description: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(200)),
                      ),
                      end_date: Schema.optionalKey(
                        Schema.Number.annotate({ format: "unix-time" }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      interval: Schema.Union([
                        Schema.Literal("day"),
                        Schema.Literal("month"),
                        Schema.Literal("sporadic"),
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
                      reference: Schema.String.check(
                        Schema.isMaxCodePoints(80),
                      ),
                      start_date: Schema.Number.annotate({
                        format: "unix-time",
                      }).check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1).annotate({
                          expected: "a value greater than or equal to 1",
                        }),
                      ),
                      supported_types: Schema.optionalKey(
                        Schema.Array(Schema.Literal("india")),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "setup_intent_mandate_options_param" }),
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
                setup_credential_usage: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("installment"),
                    Schema.Literal("recurring"),
                    Schema.Literal("unscheduled"),
                  ]),
                ),
                three_d_secure: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      ares_trans_status: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("A"),
                          Schema.Literal("C"),
                          Schema.Literal("I"),
                          Schema.Literal("N"),
                          Schema.Literal("R"),
                          Schema.Literal("U"),
                          Schema.Literal("Y"),
                        ]),
                      ),
                      cryptogram: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      electronic_commerce_indicator: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("01"),
                          Schema.Literal("02"),
                          Schema.Literal("05"),
                          Schema.Literal("06"),
                          Schema.Literal("07"),
                        ]),
                      ),
                      network_options: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            cartes_bancaires: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  cb_avalgo: Schema.Union([
                                    Schema.Literal("0"),
                                    Schema.Literal("1"),
                                    Schema.Literal("2"),
                                    Schema.Literal("3"),
                                    Schema.Literal("4"),
                                    Schema.Literal("A"),
                                  ]),
                                  cb_exemption: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(4),
                                    ),
                                  ),
                                  cb_score: Schema.optionalKey(
                                    Schema.Number.check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(0).annotate(
                                        {
                                          expected:
                                            "a value greater than or equal to 0",
                                        },
                                      ),
                                      Schema.isLessThanOrEqualTo(99).annotate({
                                        expected:
                                          "a value less than or equal to 99",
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
                                title: "cartes_bancaires_network_options_param",
                              }),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({ title: "network_options_param" }),
                      ),
                      requestor_challenge_indicator: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(2)),
                      ),
                      transaction_id: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                      version: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("1.0.2"),
                          Schema.Literal("2.1.0"),
                          Schema.Literal("2.2.0"),
                          Schema.Literal("2.3.0"),
                          Schema.Literal("2.3.1"),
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
                    title: "setup_intent_payment_method_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_param" }),
          ),
          card_present: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          klarna: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.optionalKey(
                  Schema.String.annotate({ format: "currency" }),
                ),
                on_demand: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      average_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      maximum_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      minimum_amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      purchase_interval: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("day"),
                          Schema.Literal("month"),
                          Schema.Literal("week"),
                          Schema.Literal("year"),
                        ]),
                      ),
                      purchase_interval_count: Schema.optionalKey(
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
                  ).annotate({ title: "on_demand_param" }),
                ),
                preferred_locale: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("cs-CZ"),
                    Schema.Literal("da-DK"),
                    Schema.Literal("de-AT"),
                    Schema.Literal("de-CH"),
                    Schema.Literal("de-DE"),
                    Schema.Literal("el-GR"),
                    Schema.Literal("en-AT"),
                    Schema.Literal("en-AU"),
                    Schema.Literal("en-BE"),
                    Schema.Literal("en-CA"),
                    Schema.Literal("en-CH"),
                    Schema.Literal("en-CZ"),
                    Schema.Literal("en-DE"),
                    Schema.Literal("en-DK"),
                    Schema.Literal("en-ES"),
                    Schema.Literal("en-FI"),
                    Schema.Literal("en-FR"),
                    Schema.Literal("en-GB"),
                    Schema.Literal("en-GR"),
                    Schema.Literal("en-IE"),
                    Schema.Literal("en-IT"),
                    Schema.Literal("en-NL"),
                    Schema.Literal("en-NO"),
                    Schema.Literal("en-NZ"),
                    Schema.Literal("en-PL"),
                    Schema.Literal("en-PT"),
                    Schema.Literal("en-RO"),
                    Schema.Literal("en-SE"),
                    Schema.Literal("en-US"),
                    Schema.Literal("es-ES"),
                    Schema.Literal("es-US"),
                    Schema.Literal("fi-FI"),
                    Schema.Literal("fr-BE"),
                    Schema.Literal("fr-CA"),
                    Schema.Literal("fr-CH"),
                    Schema.Literal("fr-FR"),
                    Schema.Literal("it-CH"),
                    Schema.Literal("it-IT"),
                    Schema.Literal("nb-NO"),
                    Schema.Literal("nl-BE"),
                    Schema.Literal("nl-NL"),
                    Schema.Literal("pl-PL"),
                    Schema.Literal("pt-PT"),
                    Schema.Literal("ro-RO"),
                    Schema.Literal("sv-FI"),
                    Schema.Literal("sv-SE"),
                  ]),
                ),
                subscriptions: Schema.optionalKey(
                  Schema.Union([
                    Schema.Array(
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
                          name: Schema.optionalKey(
                            Schema.String.check(Schema.isMaxCodePoints(255)),
                          ),
                          next_billing: Schema.StructWithRest(
                            Schema.Struct({
                              amount: Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(1).annotate({
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                              date: Schema.String.check(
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
                            title: "subscription_next_billing_param",
                          }),
                          reference: Schema.String.check(
                            Schema.isMaxCodePoints(255),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "setup_intent_subscription_param" }),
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
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          link: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          paypal: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                billing_agreement_id: Schema.optionalKey(
                  Schema.String.check(Schema.isMaxCodePoints(5000)),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param" }),
          ),
          payto: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      amount_type: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal(""),
                          Schema.Literal("fixed"),
                          Schema.Literal("maximum"),
                        ]),
                      ),
                      end_date: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                          Schema.Literal(""),
                        ]),
                      ),
                      payment_schedule: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal(""),
                          Schema.Literal("adhoc"),
                          Schema.Literal("annual"),
                          Schema.Literal("daily"),
                          Schema.Literal("fortnightly"),
                          Schema.Literal("monthly"),
                          Schema.Literal("quarterly"),
                          Schema.Literal("semi_annual"),
                          Schema.Literal("weekly"),
                        ]),
                      ),
                      payments_per_period: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                          Schema.Literal(""),
                        ]),
                      ),
                      purpose: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal(""),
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
                      start_date: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                    title:
                      "setup_intent_payment_method_options_mandate_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          pix: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                      ),
                      amount_includes_iof: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("always"),
                          Schema.Literal("never"),
                        ]),
                      ),
                      amount_type: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("fixed"),
                          Schema.Literal("maximum"),
                        ]),
                      ),
                      currency: Schema.optionalKey(
                        Schema.String.annotate({ format: "currency" }),
                      ),
                      end_date: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                      reference: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(35)),
                      ),
                      start_date: Schema.optionalKey(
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
                    title: "payment_method_options_mandate_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          sepa_debit: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      reference_prefix: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isMaxCodePoints(12)),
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
                    title: "payment_method_options_mandate_options_param",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
          upi: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      amount: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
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
                        Schema.String.check(Schema.isMaxCodePoints(20)),
                      ),
                      end_date: Schema.optionalKey(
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
                  ).annotate({
                    title: "payment_method_options_mandate_options_param",
                  }),
                ),
                setup_future_usage: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal(""),
                    Schema.Literal("none"),
                    Schema.Literal("off_session"),
                    Schema.Literal("on_session"),
                  ]),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "payment_method_options_param" }),
          ),
          us_bank_account: Schema.optionalKey(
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
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "linked_account_options_filters_param",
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
                      return_url: Schema.optionalKey(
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
                    title: "setup_intent_linked_account_options_param",
                  }),
                ),
                mandate_options: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      collection_method: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal(""),
                          Schema.Literal("paper"),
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
                networks: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      requested: Schema.optionalKey(
                        Schema.Array(
                          Schema.Union([
                            Schema.Literal("ach"),
                            Schema.Literal("us_domestic_wire"),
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
                  ).annotate({ title: "networks_options_param" }),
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
            ).annotate({ title: "setup_intent_payment_method_options_param" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "payment_method_options_param",
        description:
          "Payment method-specific configuration for this SetupIntent.",
      }),
    ),
    radar_options: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          is_free_trial: Schema.optionalKey(Schema.Boolean),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "setup_intent_radar_options",
        description: "Options to configure Radar.",
      }),
    ),
    return_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL to redirect your customer back to after they authenticate or cancel their payment on the payment method's app or site. To redirect to a mobile application, you can alternatively supply an application URI scheme. This parameter can only be used with [`confirm=true`](https://docs.stripe.com/api/setup_intents/create#create_setup_intent-confirm).",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    single_use: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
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
      ).annotate({
        title: "setup_intent_single_use_params",
        description:
          "If you populate this hash, this SetupIntent generates a `single_use` mandate after successful completion.\n\nSingle-use mandates are only valid for the following payment methods: `acss_debit`, `alipay`, `au_becs_debit`, `bacs_debit`, `bancontact`, `boleto`, `ideal`, `link`, `nz_bank_account`, `sepa_debit`, and `us_bank_account`.",
      }),
    ),
    usage: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("off_session"),
        Schema.Literal("on_session"),
      ]).annotate({
        description:
          "Indicates how the payment method is intended to be used in the future. If not provided, this value defaults to `off_session`.",
      }),
    ),
    use_stripe_sdk: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
      }),
    ),
  }),
);
export type PostSetupIntentsInput = typeof PostSetupIntentsInput.Type;
export const GetSetupIntentsIntentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    client_secret: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetSetupIntentsIntentInput = typeof GetSetupIntentsIntentInput.Type;
export const PostSetupIntentsIntentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      allowed_payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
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
              Schema.Literal("boku_promptpay"),
              Schema.Literal("boleto"),
              Schema.Literal("capchase_pay"),
              Schema.Literal("card"),
              Schema.Literal("card_present"),
              Schema.Literal("cashapp"),
              Schema.Literal("check_scan"),
              Schema.Literal("click_to_pay"),
              Schema.Literal("crypto"),
              Schema.Literal("customer_balance"),
              Schema.Literal("demo_pay"),
              Schema.Literal("duitnow"),
              Schema.Literal("dummy_auth_push"),
              Schema.Literal("dummy_passthrough_card"),
              Schema.Literal("edenred"),
              Schema.Literal("eps"),
              Schema.Literal("fpx"),
              Schema.Literal("gcash"),
              Schema.Literal("getbalance"),
              Schema.Literal("gift_card"),
              Schema.Literal("giropay"),
              Schema.Literal("gopay"),
              Schema.Literal("grabpay"),
              Schema.Literal("id_bank_transfer"),
              Schema.Literal("ideal"),
              Schema.Literal("interac_present"),
              Schema.Literal("kakao_pay"),
              Schema.Literal("klarna"),
              Schema.Literal("knet"),
              Schema.Literal("konbini"),
              Schema.Literal("kr_card"),
              Schema.Literal("kr_market"),
              Schema.Literal("kriya"),
              Schema.Literal("link"),
              Schema.Literal("mb_way"),
              Schema.Literal("mobilepay"),
              Schema.Literal("momo"),
              Schema.Literal("mondu"),
              Schema.Literal("multibanco"),
              Schema.Literal("naver_pay"),
              Schema.Literal("netbanking"),
              Schema.Literal("ng_bank"),
              Schema.Literal("ng_bank_transfer"),
              Schema.Literal("ng_card"),
              Schema.Literal("ng_market"),
              Schema.Literal("ng_ussd"),
              Schema.Literal("ng_wallet"),
              Schema.Literal("nz_bank_account"),
              Schema.Literal("octopus"),
              Schema.Literal("oxxo"),
              Schema.Literal("p24"),
              Schema.Literal("paper_check"),
              Schema.Literal("pay_by_bank"),
              Schema.Literal("payco"),
              Schema.Literal("paynow"),
              Schema.Literal("paypal"),
              Schema.Literal("paypay"),
              Schema.Literal("payto"),
              Schema.Literal("pix"),
              Schema.Literal("promptpay"),
              Schema.Literal("qris"),
              Schema.Literal("rechnung"),
              Schema.Literal("revolut_pay"),
              Schema.Literal("samsung_pay"),
              Schema.Literal("satispay"),
              Schema.Literal("scalapay"),
              Schema.Literal("sepa_debit"),
              Schema.Literal("sequra"),
              Schema.Literal("shop_pay"),
              Schema.Literal("shopeepay"),
              Schema.Literal("sofort"),
              Schema.Literal("south_korea_market"),
              Schema.Literal("stripe_balance"),
              Schema.Literal("sunbit"),
              Schema.Literal("swish"),
              Schema.Literal("tamara"),
              Schema.Literal("test_pay"),
              Schema.Literal("touch_n_go"),
              Schema.Literal("truemoney"),
              Schema.Literal("twint"),
              Schema.Literal("upi"),
              Schema.Literal("us_bank_account"),
              Schema.Literal("us_cash_voucher"),
              Schema.Literal("vipps"),
              Schema.Literal("wechat_pay"),
              Schema.Literal("wero"),
              Schema.Literal("zip"),
            ]),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).",
        }),
      ),
      attach_to_self: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If present, the SetupIntent's payment method will be attached to the in-context Stripe Account.\n\nIt can only be used for this Stripe Account\u2019s own money movement flows like InboundTransfer and OutboundTransfers. It cannot be set to true when setting up a PaymentMethod for a Customer, and defaults to false when attaching a PaymentMethod to a Customer.",
        }),
      ),
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the Customer this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Customer on successful setup. Payment methods attached to other Customers cannot be used with this SetupIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the Account this SetupIntent belongs to, if one exists.\n\nIf present, the SetupIntent's payment method will be attached to the Account on successful setup. Payment methods attached to other Accounts cannot be used with this SetupIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string attached to the object. Often useful for displaying to users.",
        }).check(Schema.isMaxCodePoints(1000)),
      ),
      excluded_payment_method_types: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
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
          Schema.Literal(""),
        ]).annotate({
          description:
            "The list of payment method types to exclude from use with this SetupIntent.",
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
      flow_directions: Schema.optionalKey(
        Schema.Array(
          Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
        ).annotate({
          description:
            "Indicates the directions of money movement for which this payment method is intended to be used.\n\nInclude `inbound` if you intend to use the payment method as the origin to pull funds from. Include `outbound` if you intend to use the payment method as the destination to send funds to. You can include both if you intend to use the payment method for both purposes.",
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
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a PaymentMethod to attach to this SetupIntent. To unset this field to null, pass in an empty string.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_method_configuration: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of the [payment method configuration](https://docs.stripe.com/api/payment_method_configurations) to use with this SetupIntent.",
        }).check(Schema.isMaxCodePoints(100)),
      ),
      payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  institution_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  transit_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            affirm: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            alipay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  sort_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bancontact: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billie: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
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
                      ).annotate({ title: "billing_details_address" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  email: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(800),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  name: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  tax_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_details_inner_params" }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            blik: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            boleto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            cashapp: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            crypto: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            customer_balance: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            eps: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            fpx: Schema.optionalKey(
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
            giropay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            grabpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            ideal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            interac_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  dob: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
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
                    ).annotate({ title: "date_of_birth" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            konbini: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kr_card: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            mb_way: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            multibanco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            naver_pay: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  funding: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("card"),
                      Schema.Literal("points"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_name: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  branch_code: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(128)),
                  ),
                  suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            oxxo: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            p24: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paynow: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypal: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  bsb_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  pay_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pix: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            promptpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            radar_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  session: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "radar_options_with_hidden_options" }),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            satispay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            scalapay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            sequra: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sofort: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  country: Schema.Union([
                    Schema.Literal("AT"),
                    Schema.Literal("BE"),
                    Schema.Literal("DE"),
                    Schema.Literal("ES"),
                    Schema.Literal("IT"),
                    Schema.Literal("NL"),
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
            sunbit: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            swish: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            twint: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            type: Schema.Union([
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
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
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
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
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
                          Schema.String.check(Schema.isMaxCodePoints(20)),
                        ),
                        end_date: Schema.optionalKey(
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
                    ).annotate({ title: "mandate_options" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            us_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("company"),
                      Schema.Literal("individual"),
                    ]),
                  ),
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("checking"),
                      Schema.Literal("savings"),
                    ]),
                  ),
                  financial_connections_account: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  routing_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            wero: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            zip: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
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
          title: "payment_method_data_params",
          description:
            "When included, this hash creates a PaymentMethod that is set as the [`payment_method`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-payment_method)\nvalue in the SetupIntent.",
        }),
      ),
      payment_method_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cad"),
                      Schema.Literal("usd"),
                    ]),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        custom_mandate_url: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(
                              Schema.isMinLength(1),
                              Schema.isMaxCodePoints(2048),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        default_for: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("invoice"),
                              Schema.Literal("subscription"),
                            ]),
                          ),
                        ),
                        interval_description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("combined"),
                            Schema.Literal("interval"),
                            Schema.Literal("sporadic"),
                          ]),
                        ),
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
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            blik: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        expires_at: Schema.optionalKey(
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
                    ).annotate({
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            card: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        amount_type: Schema.Union([
                          Schema.Literal("fixed"),
                          Schema.Literal("maximum"),
                        ]),
                        currency: Schema.String.annotate({
                          format: "currency",
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(200)),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        interval: Schema.Union([
                          Schema.Literal("day"),
                          Schema.Literal("month"),
                          Schema.Literal("sporadic"),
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
                        reference: Schema.String.check(
                          Schema.isMaxCodePoints(80),
                        ),
                        start_date: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        supported_types: Schema.optionalKey(
                          Schema.Array(Schema.Literal("india")),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "setup_intent_mandate_options_param" }),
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
                  setup_credential_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("installment"),
                      Schema.Literal("recurring"),
                      Schema.Literal("unscheduled"),
                    ]),
                  ),
                  three_d_secure: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ares_trans_status: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("A"),
                            Schema.Literal("C"),
                            Schema.Literal("I"),
                            Schema.Literal("N"),
                            Schema.Literal("R"),
                            Schema.Literal("U"),
                            Schema.Literal("Y"),
                          ]),
                        ),
                        cryptogram: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        electronic_commerce_indicator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("01"),
                            Schema.Literal("02"),
                            Schema.Literal("05"),
                            Schema.Literal("06"),
                            Schema.Literal("07"),
                          ]),
                        ),
                        network_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              cartes_bancaires: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    cb_avalgo: Schema.Union([
                                      Schema.Literal("0"),
                                      Schema.Literal("1"),
                                      Schema.Literal("2"),
                                      Schema.Literal("3"),
                                      Schema.Literal("4"),
                                      Schema.Literal("A"),
                                    ]),
                                    cb_exemption: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4),
                                      ),
                                    ),
                                    cb_score: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(99).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 99",
                                          },
                                        ),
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
                                    "cartes_bancaires_network_options_param",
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
                          ).annotate({ title: "network_options_param" }),
                        ),
                        requestor_challenge_indicator: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(2)),
                        ),
                        transaction_id: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        version: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("1.0.2"),
                            Schema.Literal("2.1.0"),
                            Schema.Literal("2.2.0"),
                            Schema.Literal("2.3.0"),
                            Schema.Literal("2.3.1"),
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
                      title: "setup_intent_payment_method_options_param",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "setup_intent_param" }),
            ),
            card_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.optionalKey(
                    Schema.String.annotate({ format: "currency" }),
                  ),
                  on_demand: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        average_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        maximum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        minimum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        purchase_interval: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("week"),
                            Schema.Literal("year"),
                          ]),
                        ),
                        purchase_interval_count: Schema.optionalKey(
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
                    ).annotate({ title: "on_demand_param" }),
                  ),
                  preferred_locale: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cs-CZ"),
                      Schema.Literal("da-DK"),
                      Schema.Literal("de-AT"),
                      Schema.Literal("de-CH"),
                      Schema.Literal("de-DE"),
                      Schema.Literal("el-GR"),
                      Schema.Literal("en-AT"),
                      Schema.Literal("en-AU"),
                      Schema.Literal("en-BE"),
                      Schema.Literal("en-CA"),
                      Schema.Literal("en-CH"),
                      Schema.Literal("en-CZ"),
                      Schema.Literal("en-DE"),
                      Schema.Literal("en-DK"),
                      Schema.Literal("en-ES"),
                      Schema.Literal("en-FI"),
                      Schema.Literal("en-FR"),
                      Schema.Literal("en-GB"),
                      Schema.Literal("en-GR"),
                      Schema.Literal("en-IE"),
                      Schema.Literal("en-IT"),
                      Schema.Literal("en-NL"),
                      Schema.Literal("en-NO"),
                      Schema.Literal("en-NZ"),
                      Schema.Literal("en-PL"),
                      Schema.Literal("en-PT"),
                      Schema.Literal("en-RO"),
                      Schema.Literal("en-SE"),
                      Schema.Literal("en-US"),
                      Schema.Literal("es-ES"),
                      Schema.Literal("es-US"),
                      Schema.Literal("fi-FI"),
                      Schema.Literal("fr-BE"),
                      Schema.Literal("fr-CA"),
                      Schema.Literal("fr-CH"),
                      Schema.Literal("fr-FR"),
                      Schema.Literal("it-CH"),
                      Schema.Literal("it-IT"),
                      Schema.Literal("nb-NO"),
                      Schema.Literal("nl-BE"),
                      Schema.Literal("nl-NL"),
                      Schema.Literal("pl-PL"),
                      Schema.Literal("pt-PT"),
                      Schema.Literal("ro-RO"),
                      Schema.Literal("sv-FI"),
                      Schema.Literal("sv-SE"),
                    ]),
                  ),
                  subscriptions: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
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
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(255)),
                            ),
                            next_billing: Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                                date: Schema.String.check(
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
                              title: "subscription_next_billing_param",
                            }),
                            reference: Schema.String.check(
                              Schema.isMaxCodePoints(255),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "setup_intent_subscription_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            paypal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  billing_agreement_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                            Schema.Literal(""),
                          ]),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("adhoc"),
                            Schema.Literal("annual"),
                            Schema.Literal("daily"),
                            Schema.Literal("fortnightly"),
                            Schema.Literal("monthly"),
                            Schema.Literal("quarterly"),
                            Schema.Literal("semi_annual"),
                            Schema.Literal("weekly"),
                          ]),
                        ),
                        payments_per_period: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        purpose: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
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
                        start_date: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            pix: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        amount_includes_iof: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("always"),
                            Schema.Literal("never"),
                          ]),
                        ),
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ format: "currency" }),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                        reference: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(35)),
                        ),
                        start_date: Schema.optionalKey(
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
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
                          Schema.String.check(Schema.isMaxCodePoints(20)),
                        ),
                        end_date: Schema.optionalKey(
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
                    ).annotate({
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
            ),
            us_bank_account: Schema.optionalKey(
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
                            title: "linked_account_options_filters_param",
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
                        return_url: Schema.optionalKey(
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
                      title: "setup_intent_linked_account_options_param",
                    }),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        collection_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("paper"),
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
                  networks: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        requested: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("ach"),
                              Schema.Literal("us_domestic_wire"),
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
                    ).annotate({ title: "networks_options_param" }),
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
                title: "setup_intent_payment_method_options_param",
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
          title: "payment_method_options_param",
          description:
            "Payment method-specific configuration for this SetupIntent.",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostSetupIntentsIntentInput =
  typeof PostSetupIntentsIntentInput.Type;
export const PostSetupIntentsIntentCancelInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      cancellation_reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("abandoned"),
          Schema.Literal("duplicate"),
          Schema.Literal("requested_by_customer"),
        ]).annotate({
          description:
            "Reason for canceling this SetupIntent. Possible values are: `abandoned`, `requested_by_customer`, or `duplicate`",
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
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSetupIntentsIntentCancelInput =
  typeof PostSetupIntentsIntentCancelInput.Type;
export const PostSetupIntentsIntentConfirmInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      allowed_payment_method_types: Schema.optionalKey(
        Schema.Array(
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
            Schema.Literal("boku_promptpay"),
            Schema.Literal("boleto"),
            Schema.Literal("capchase_pay"),
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("cashapp"),
            Schema.Literal("check_scan"),
            Schema.Literal("click_to_pay"),
            Schema.Literal("crypto"),
            Schema.Literal("customer_balance"),
            Schema.Literal("demo_pay"),
            Schema.Literal("duitnow"),
            Schema.Literal("dummy_auth_push"),
            Schema.Literal("dummy_passthrough_card"),
            Schema.Literal("edenred"),
            Schema.Literal("eps"),
            Schema.Literal("fpx"),
            Schema.Literal("gcash"),
            Schema.Literal("getbalance"),
            Schema.Literal("gift_card"),
            Schema.Literal("giropay"),
            Schema.Literal("gopay"),
            Schema.Literal("grabpay"),
            Schema.Literal("id_bank_transfer"),
            Schema.Literal("ideal"),
            Schema.Literal("interac_present"),
            Schema.Literal("kakao_pay"),
            Schema.Literal("klarna"),
            Schema.Literal("knet"),
            Schema.Literal("konbini"),
            Schema.Literal("kr_card"),
            Schema.Literal("kr_market"),
            Schema.Literal("kriya"),
            Schema.Literal("link"),
            Schema.Literal("mb_way"),
            Schema.Literal("mobilepay"),
            Schema.Literal("momo"),
            Schema.Literal("mondu"),
            Schema.Literal("multibanco"),
            Schema.Literal("naver_pay"),
            Schema.Literal("netbanking"),
            Schema.Literal("ng_bank"),
            Schema.Literal("ng_bank_transfer"),
            Schema.Literal("ng_card"),
            Schema.Literal("ng_market"),
            Schema.Literal("ng_ussd"),
            Schema.Literal("ng_wallet"),
            Schema.Literal("nz_bank_account"),
            Schema.Literal("octopus"),
            Schema.Literal("oxxo"),
            Schema.Literal("p24"),
            Schema.Literal("paper_check"),
            Schema.Literal("pay_by_bank"),
            Schema.Literal("payco"),
            Schema.Literal("paynow"),
            Schema.Literal("paypal"),
            Schema.Literal("paypay"),
            Schema.Literal("payto"),
            Schema.Literal("pix"),
            Schema.Literal("promptpay"),
            Schema.Literal("qris"),
            Schema.Literal("rechnung"),
            Schema.Literal("revolut_pay"),
            Schema.Literal("samsung_pay"),
            Schema.Literal("satispay"),
            Schema.Literal("scalapay"),
            Schema.Literal("sepa_debit"),
            Schema.Literal("sequra"),
            Schema.Literal("shop_pay"),
            Schema.Literal("shopeepay"),
            Schema.Literal("sofort"),
            Schema.Literal("south_korea_market"),
            Schema.Literal("stripe_balance"),
            Schema.Literal("sunbit"),
            Schema.Literal("swish"),
            Schema.Literal("tamara"),
            Schema.Literal("test_pay"),
            Schema.Literal("touch_n_go"),
            Schema.Literal("truemoney"),
            Schema.Literal("twint"),
            Schema.Literal("upi"),
            Schema.Literal("us_bank_account"),
            Schema.Literal("us_cash_voucher"),
            Schema.Literal("vipps"),
            Schema.Literal("wechat_pay"),
            Schema.Literal("wero"),
            Schema.Literal("zip"),
          ]),
        ).annotate({
          description:
            "The list of payment method types to allow for this SetupIntent. Stripe will only use methods in this list when determining the payment methods to offer. A list of valid payment method types can be found [here](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type).",
        }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: "The client secret of the SetupIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      confirmation_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the ConfirmationToken used to confirm this SetupIntent.\n\nIf the provided ConfirmationToken contains properties that are also being provided in this request, such as `payment_method`, then the values in this request will take precedence.",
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
      mandate_data: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              customer_acceptance: Schema.StructWithRest(
                Schema.Struct({
                  accepted_at: Schema.optionalKey(
                    Schema.Number.annotate({ format: "unix-time" }).check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    ),
                  ),
                  offline: Schema.optionalKey(
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ).annotate({ title: "offline_param" }),
                  ),
                  online: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ip_address: Schema.String.check(
                          Schema.isMinCodePoints(2),
                        ),
                        user_agent: Schema.String.check(
                          Schema.isMaxCodePoints(5000),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "online_param" }),
                  ),
                  type: Schema.Union([
                    Schema.Literal("offline"),
                    Schema.Literal("online"),
                  ]),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "customer_acceptance_param" }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "secret_key_param" }),
          Schema.Literal(""),
          Schema.StructWithRest(
            Schema.Struct({
              customer_acceptance: Schema.StructWithRest(
                Schema.Struct({
                  online: Schema.StructWithRest(
                    Schema.Struct({
                      ip_address: Schema.optionalKey(
                        Schema.String.check(Schema.isMinCodePoints(2)),
                      ),
                      user_agent: Schema.optionalKey(
                        Schema.String.check(Schema.isMaxCodePoints(5000)),
                      ),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "online_param" }),
                  type: Schema.Literal("online"),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "customer_acceptance_param" }),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({
            title: "client_key_param",
            description:
              "This hash contains details about the Mandate to create",
          }),
        ]),
      ),
      payment_method: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ID of a PaymentMethod to attach to this SetupIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      payment_method_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  institution_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  transit_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            affirm: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            afterpay_clearpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            alipay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            allow_redisplay: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]),
            ),
            alma: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            au_becs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bsb_number: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  sort_code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            bancontact: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billie: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            billing_details: Schema.optionalKey(
              Schema.StructWithRest(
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
                      ).annotate({ title: "billing_details_address" }),
                      Schema.Literal(""),
                    ]),
                  ),
                  email: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(
                        Schema.isMinLength(1),
                        Schema.isMaxCodePoints(800),
                      ),
                      Schema.Literal(""),
                    ]),
                  ),
                  name: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.String.check(Schema.isMaxCodePoints(5000)),
                      Schema.Literal(""),
                    ]),
                  ),
                  tax_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "billing_details_inner_params" }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            blik: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            boleto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  tax_id: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            cashapp: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            crypto: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            customer_balance: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            eps: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            fpx: Schema.optionalKey(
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
            giropay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            grabpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            ideal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            interac_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kakao_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  dob: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        day: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(31).annotate({
                            expected: "a value less than or equal to 31",
                          }),
                        ),
                        month: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                          Schema.isLessThanOrEqualTo(12).annotate({
                            expected: "a value less than or equal to 12",
                          }),
                        ),
                        year: Schema.Number.check(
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
                    ).annotate({ title: "date_of_birth" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            konbini: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            kr_card: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            mb_way: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.String.check(Schema.isMaxCodePoints(500)),
              ),
            ),
            mobilepay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            multibanco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            naver_pay: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  funding: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("card"),
                      Schema.Literal("points"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            nz_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_name: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_number: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  bank_code: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  branch_code: Schema.String.check(
                    Schema.isMaxCodePoints(5000),
                  ),
                  reference: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(128)),
                  ),
                  suffix: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            oxxo: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            p24: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  bank: Schema.optionalKey(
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
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pay_by_bank: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payco: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paynow: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypal: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            paypay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  bsb_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  pay_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            pix: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            promptpay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            radar_options: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  session: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "radar_options_with_hidden_options" }),
            ),
            revolut_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            samsung_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            satispay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            scalapay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  iban: Schema.String.check(Schema.isMaxCodePoints(5000)),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            sequra: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            sofort: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  country: Schema.Union([
                    Schema.Literal("AT"),
                    Schema.Literal("BE"),
                    Schema.Literal("DE"),
                    Schema.Literal("ES"),
                    Schema.Literal("IT"),
                    Schema.Literal("NL"),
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
            sunbit: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            swish: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            twint: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            type: Schema.Union([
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
              Schema.Literal("cashapp"),
              Schema.Literal("crypto"),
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
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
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
                          Schema.String.check(Schema.isMaxCodePoints(20)),
                        ),
                        end_date: Schema.optionalKey(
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
                    ).annotate({ title: "mandate_options" }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "param" }),
            ),
            us_bank_account: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  account_holder_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("company"),
                      Schema.Literal("individual"),
                    ]),
                  ),
                  account_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  account_type: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("checking"),
                      Schema.Literal("savings"),
                    ]),
                  ),
                  financial_connections_account: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  routing_number: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  token: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_param" }),
            ),
            wechat_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            wero: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({ title: "param" }),
            ),
            zip: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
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
          title: "payment_method_data_params",
          description:
            "When included, this hash creates a PaymentMethod that is set as the [`payment_method`](https://docs.stripe.com/api/setup_intents/object#setup_intent_object-payment_method)\nvalue in the SetupIntent.",
        }),
      ),
      payment_method_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            acss_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cad"),
                      Schema.Literal("usd"),
                    ]),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        custom_mandate_url: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(
                              Schema.isMinLength(1),
                              Schema.isMaxCodePoints(2048),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        default_for: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("invoice"),
                              Schema.Literal("subscription"),
                            ]),
                          ),
                        ),
                        interval_description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(500)),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("combined"),
                            Schema.Literal("interval"),
                            Schema.Literal("sporadic"),
                          ]),
                        ),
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
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            amazon_pay: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            bacs_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            bizum: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            blik: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        expires_at: Schema.optionalKey(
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
                    ).annotate({
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            card: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        amount_type: Schema.Union([
                          Schema.Literal("fixed"),
                          Schema.Literal("maximum"),
                        ]),
                        currency: Schema.String.annotate({
                          format: "currency",
                        }),
                        description: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(200)),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Number.annotate({ format: "unix-time" }).check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        interval: Schema.Union([
                          Schema.Literal("day"),
                          Schema.Literal("month"),
                          Schema.Literal("sporadic"),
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
                        reference: Schema.String.check(
                          Schema.isMaxCodePoints(80),
                        ),
                        start_date: Schema.Number.annotate({
                          format: "unix-time",
                        }).check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1).annotate({
                            expected: "a value greater than or equal to 1",
                          }),
                        ),
                        supported_types: Schema.optionalKey(
                          Schema.Array(Schema.Literal("india")),
                        ),
                      }),
                      [
                        Schema.Record(
                          Schema.String,
                          Schema.Json.annotate({ expected: "JSON value" }),
                        ),
                      ],
                    ).annotate({ title: "setup_intent_mandate_options_param" }),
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
                  setup_credential_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("installment"),
                      Schema.Literal("recurring"),
                      Schema.Literal("unscheduled"),
                    ]),
                  ),
                  three_d_secure: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        ares_trans_status: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("A"),
                            Schema.Literal("C"),
                            Schema.Literal("I"),
                            Schema.Literal("N"),
                            Schema.Literal("R"),
                            Schema.Literal("U"),
                            Schema.Literal("Y"),
                          ]),
                        ),
                        cryptogram: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        electronic_commerce_indicator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("01"),
                            Schema.Literal("02"),
                            Schema.Literal("05"),
                            Schema.Literal("06"),
                            Schema.Literal("07"),
                          ]),
                        ),
                        network_options: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              cartes_bancaires: Schema.optionalKey(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    cb_avalgo: Schema.Union([
                                      Schema.Literal("0"),
                                      Schema.Literal("1"),
                                      Schema.Literal("2"),
                                      Schema.Literal("3"),
                                      Schema.Literal("4"),
                                      Schema.Literal("A"),
                                    ]),
                                    cb_exemption: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(4),
                                      ),
                                    ),
                                    cb_score: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(
                                          0,
                                        ).annotate({
                                          expected:
                                            "a value greater than or equal to 0",
                                        }),
                                        Schema.isLessThanOrEqualTo(99).annotate(
                                          {
                                            expected:
                                              "a value less than or equal to 99",
                                          },
                                        ),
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
                                    "cartes_bancaires_network_options_param",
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
                          ).annotate({ title: "network_options_param" }),
                        ),
                        requestor_challenge_indicator: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(2)),
                        ),
                        transaction_id: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
                        ),
                        version: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("1.0.2"),
                            Schema.Literal("2.1.0"),
                            Schema.Literal("2.2.0"),
                            Schema.Literal("2.3.0"),
                            Schema.Literal("2.3.1"),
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
                      title: "setup_intent_payment_method_options_param",
                    }),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "setup_intent_param" }),
            ),
            card_present: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            klarna: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  currency: Schema.optionalKey(
                    Schema.String.annotate({ format: "currency" }),
                  ),
                  on_demand: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        average_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        maximum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        minimum_amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        purchase_interval: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("day"),
                            Schema.Literal("month"),
                            Schema.Literal("week"),
                            Schema.Literal("year"),
                          ]),
                        ),
                        purchase_interval_count: Schema.optionalKey(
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
                    ).annotate({ title: "on_demand_param" }),
                  ),
                  preferred_locale: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("cs-CZ"),
                      Schema.Literal("da-DK"),
                      Schema.Literal("de-AT"),
                      Schema.Literal("de-CH"),
                      Schema.Literal("de-DE"),
                      Schema.Literal("el-GR"),
                      Schema.Literal("en-AT"),
                      Schema.Literal("en-AU"),
                      Schema.Literal("en-BE"),
                      Schema.Literal("en-CA"),
                      Schema.Literal("en-CH"),
                      Schema.Literal("en-CZ"),
                      Schema.Literal("en-DE"),
                      Schema.Literal("en-DK"),
                      Schema.Literal("en-ES"),
                      Schema.Literal("en-FI"),
                      Schema.Literal("en-FR"),
                      Schema.Literal("en-GB"),
                      Schema.Literal("en-GR"),
                      Schema.Literal("en-IE"),
                      Schema.Literal("en-IT"),
                      Schema.Literal("en-NL"),
                      Schema.Literal("en-NO"),
                      Schema.Literal("en-NZ"),
                      Schema.Literal("en-PL"),
                      Schema.Literal("en-PT"),
                      Schema.Literal("en-RO"),
                      Schema.Literal("en-SE"),
                      Schema.Literal("en-US"),
                      Schema.Literal("es-ES"),
                      Schema.Literal("es-US"),
                      Schema.Literal("fi-FI"),
                      Schema.Literal("fr-BE"),
                      Schema.Literal("fr-CA"),
                      Schema.Literal("fr-CH"),
                      Schema.Literal("fr-FR"),
                      Schema.Literal("it-CH"),
                      Schema.Literal("it-IT"),
                      Schema.Literal("nb-NO"),
                      Schema.Literal("nl-BE"),
                      Schema.Literal("nl-NL"),
                      Schema.Literal("pl-PL"),
                      Schema.Literal("pt-PT"),
                      Schema.Literal("ro-RO"),
                      Schema.Literal("sv-FI"),
                      Schema.Literal("sv-SE"),
                    ]),
                  ),
                  subscriptions: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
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
                                  expected:
                                    "a value greater than or equal to 1",
                                }),
                              ),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.check(Schema.isMaxCodePoints(255)),
                            ),
                            next_billing: Schema.StructWithRest(
                              Schema.Struct({
                                amount: Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1).annotate({
                                    expected:
                                      "a value greater than or equal to 1",
                                  }),
                                ),
                                date: Schema.String.check(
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
                              title: "subscription_next_billing_param",
                            }),
                            reference: Schema.String.check(
                              Schema.isMaxCodePoints(255),
                            ),
                          }),
                          [
                            Schema.Record(
                              Schema.String,
                              Schema.Json.annotate({ expected: "JSON value" }),
                            ),
                          ],
                        ).annotate({
                          title: "setup_intent_subscription_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            link: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ).annotate({
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            paypal: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  billing_agreement_id: Schema.optionalKey(
                    Schema.String.check(Schema.isMaxCodePoints(5000)),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
            ),
            payto: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
                            Schema.Literal(""),
                          ]),
                        ),
                        payment_schedule: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("adhoc"),
                            Schema.Literal("annual"),
                            Schema.Literal("daily"),
                            Schema.Literal("fortnightly"),
                            Schema.Literal("monthly"),
                            Schema.Literal("quarterly"),
                            Schema.Literal("semi_annual"),
                            Schema.Literal("weekly"),
                          ]),
                        ),
                        payments_per_period: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1).annotate({
                                expected: "a value greater than or equal to 1",
                              }),
                            ),
                            Schema.Literal(""),
                          ]),
                        ),
                        purpose: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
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
                        start_date: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                      title:
                        "setup_intent_payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            pix: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
                            }),
                          ),
                        ),
                        amount_includes_iof: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("always"),
                            Schema.Literal("never"),
                          ]),
                        ),
                        amount_type: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("fixed"),
                            Schema.Literal("maximum"),
                          ]),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ format: "currency" }),
                        ),
                        end_date: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(5000)),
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
                        reference: Schema.optionalKey(
                          Schema.String.check(Schema.isMaxCodePoints(35)),
                        ),
                        start_date: Schema.optionalKey(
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            sepa_debit: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        reference_prefix: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isMaxCodePoints(12)),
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
                      title: "payment_method_options_mandate_options_param",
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
                title: "setup_intent_payment_method_options_param",
              }),
            ),
            upi: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(1).annotate({
                              expected: "a value greater than or equal to 1",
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
                          Schema.String.check(Schema.isMaxCodePoints(20)),
                        ),
                        end_date: Schema.optionalKey(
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
                    ).annotate({
                      title: "payment_method_options_mandate_options_param",
                    }),
                  ),
                  setup_future_usage: Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal(""),
                      Schema.Literal("none"),
                      Schema.Literal("off_session"),
                      Schema.Literal("on_session"),
                    ]),
                  ),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({ title: "payment_method_options_param" }),
            ),
            us_bank_account: Schema.optionalKey(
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
                            title: "linked_account_options_filters_param",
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
                        return_url: Schema.optionalKey(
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
                      title: "setup_intent_linked_account_options_param",
                    }),
                  ),
                  mandate_options: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        collection_method: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal(""),
                            Schema.Literal("paper"),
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
                  networks: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        requested: Schema.optionalKey(
                          Schema.Array(
                            Schema.Union([
                              Schema.Literal("ach"),
                              Schema.Literal("us_domestic_wire"),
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
                    ).annotate({ title: "networks_options_param" }),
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
                title: "setup_intent_payment_method_options_param",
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
          title: "payment_method_options_param",
          description:
            "Payment method-specific configuration for this SetupIntent.",
        }),
      ),
      radar_options: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            is_free_trial: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "setup_intent_radar_options",
          description: "Options to configure Radar.",
        }),
      ),
      return_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The URL to redirect your customer back to after they authenticate on the payment method's app or site.\nIf you'd prefer to redirect to a mobile application, you can alternatively supply an application URI scheme.\nThis parameter is only used for cards and other redirect-based payment methods.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
      ),
      use_stripe_sdk: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Set to `true` when confirming server-side and using Stripe.js, iOS, or Android client-side SDKs to handle the next actions.",
        }),
      ),
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSetupIntentsIntentConfirmInput =
  typeof PostSetupIntentsIntentConfirmInput.Type;
export const PostSetupIntentsIntentVerifyMicrodepositsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      amounts: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            "Two positive integers, in *cents*, equal to the values of the microdeposits sent to the bank account.",
        }),
      ),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: "The client secret of the SetupIntent.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      descriptor_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A six-character code starting with SM present in the microdeposit sent to the bank account.",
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
      intent: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostSetupIntentsIntentVerifyMicrodepositsInput =
  typeof PostSetupIntentsIntentVerifyMicrodepositsInput.Type;
export const GetSetupIntentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripesetup_intent),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_37),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "PaymentFlowsSetupIntentList", description: "" }),
);
export type GetSetupIntentsOutput = typeof GetSetupIntentsOutput.Type;
export const PostSetupIntentsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripesetup_intent,
);
export type PostSetupIntentsOutput = typeof PostSetupIntentsOutput.Type;
export const GetSetupIntentsIntentOutput = PostSetupIntentsOutput;
export type GetSetupIntentsIntentOutput =
  typeof GetSetupIntentsIntentOutput.Type;
export const PostSetupIntentsIntentOutput = PostSetupIntentsOutput;
export type PostSetupIntentsIntentOutput =
  typeof PostSetupIntentsIntentOutput.Type;
export const PostSetupIntentsIntentCancelOutput = PostSetupIntentsOutput;
export type PostSetupIntentsIntentCancelOutput =
  typeof PostSetupIntentsIntentCancelOutput.Type;
export const PostSetupIntentsIntentConfirmOutput = PostSetupIntentsOutput;
export type PostSetupIntentsIntentConfirmOutput =
  typeof PostSetupIntentsIntentConfirmOutput.Type;
export const PostSetupIntentsIntentVerifyMicrodepositsOutput =
  PostSetupIntentsOutput;
export type PostSetupIntentsIntentVerifyMicrodepositsOutput =
  typeof PostSetupIntentsIntentVerifyMicrodepositsOutput.Type;
export const GetSetupIntentsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetSetupIntentsError = typeof GetSetupIntentsError.Type;
export const PostSetupIntentsError = GetSetupIntentsError;
export type PostSetupIntentsError = typeof PostSetupIntentsError.Type;
export const GetSetupIntentsIntentError = GetSetupIntentsError;
export type GetSetupIntentsIntentError = typeof GetSetupIntentsIntentError.Type;
export const PostSetupIntentsIntentError = GetSetupIntentsError;
export type PostSetupIntentsIntentError =
  typeof PostSetupIntentsIntentError.Type;
export const PostSetupIntentsIntentCancelError = GetSetupIntentsError;
export type PostSetupIntentsIntentCancelError =
  typeof PostSetupIntentsIntentCancelError.Type;
export const PostSetupIntentsIntentConfirmError = GetSetupIntentsError;
export type PostSetupIntentsIntentConfirmError =
  typeof PostSetupIntentsIntentConfirmError.Type;
export const PostSetupIntentsIntentVerifyMicrodepositsError =
  GetSetupIntentsError;
export type PostSetupIntentsIntentVerifyMicrodepositsError =
  typeof PostSetupIntentsIntentVerifyMicrodepositsError.Type;

/**
 * The GetSetupIntentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSetupIntentsOperation: StripeOperation & {
  readonly input: typeof GetSetupIntentsInput;
  readonly output: typeof GetSetupIntentsOutput;
  readonly error: typeof GetSetupIntentsError;
} = {
  name: "GetSetupIntents",
  method: "GET",
  path: "/v1/setup_intents",
  pathParameters: [],
  queryParameters: [
    "attach_to_self",
    "created",
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "payment_method",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSetupIntentsInput,
  output: GetSetupIntentsOutput,
  error: GetSetupIntentsError,
};
/**
 * The PostSetupIntentsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSetupIntentsOperation: StripeOperation & {
  readonly input: typeof PostSetupIntentsInput;
  readonly output: typeof PostSetupIntentsOutput;
  readonly error: typeof PostSetupIntentsError;
} = {
  name: "PostSetupIntents",
  method: "POST",
  path: "/v1/setup_intents",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSetupIntentsInput,
  output: PostSetupIntentsOutput,
  error: PostSetupIntentsError,
};
/**
 * The GetSetupIntentsIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetSetupIntentsIntentOperation: StripeOperation & {
  readonly input: typeof GetSetupIntentsIntentInput;
  readonly output: typeof GetSetupIntentsIntentOutput;
  readonly error: typeof GetSetupIntentsIntentError;
} = {
  name: "GetSetupIntentsIntent",
  method: "GET",
  path: "/v1/setup_intents/{intent}",
  pathParameters: ["intent"],
  queryParameters: ["client_secret", "expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetSetupIntentsIntentInput,
  output: GetSetupIntentsIntentOutput,
  error: GetSetupIntentsIntentError,
};
/**
 * The PostSetupIntentsIntentOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSetupIntentsIntentOperation: StripeOperation & {
  readonly input: typeof PostSetupIntentsIntentInput;
  readonly output: typeof PostSetupIntentsIntentOutput;
  readonly error: typeof PostSetupIntentsIntentError;
} = {
  name: "PostSetupIntentsIntent",
  method: "POST",
  path: "/v1/setup_intents/{intent}",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSetupIntentsIntentInput,
  output: PostSetupIntentsIntentOutput,
  error: PostSetupIntentsIntentError,
};
/**
 * The PostSetupIntentsIntentCancelOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSetupIntentsIntentCancelOperation: StripeOperation & {
  readonly input: typeof PostSetupIntentsIntentCancelInput;
  readonly output: typeof PostSetupIntentsIntentCancelOutput;
  readonly error: typeof PostSetupIntentsIntentCancelError;
} = {
  name: "PostSetupIntentsIntentCancel",
  method: "POST",
  path: "/v1/setup_intents/{intent}/cancel",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSetupIntentsIntentCancelInput,
  output: PostSetupIntentsIntentCancelOutput,
  error: PostSetupIntentsIntentCancelError,
};
/**
 * The PostSetupIntentsIntentConfirmOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSetupIntentsIntentConfirmOperation: StripeOperation & {
  readonly input: typeof PostSetupIntentsIntentConfirmInput;
  readonly output: typeof PostSetupIntentsIntentConfirmOutput;
  readonly error: typeof PostSetupIntentsIntentConfirmError;
} = {
  name: "PostSetupIntentsIntentConfirm",
  method: "POST",
  path: "/v1/setup_intents/{intent}/confirm",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSetupIntentsIntentConfirmInput,
  output: PostSetupIntentsIntentConfirmOutput,
  error: PostSetupIntentsIntentConfirmError,
};
/**
 * The PostSetupIntentsIntentVerifyMicrodepositsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostSetupIntentsIntentVerifyMicrodepositsOperation: StripeOperation & {
  readonly input: typeof PostSetupIntentsIntentVerifyMicrodepositsInput;
  readonly output: typeof PostSetupIntentsIntentVerifyMicrodepositsOutput;
  readonly error: typeof PostSetupIntentsIntentVerifyMicrodepositsError;
} = {
  name: "PostSetupIntentsIntentVerifyMicrodeposits",
  method: "POST",
  path: "/v1/setup_intents/{intent}/verify_microdeposits",
  pathParameters: ["intent"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostSetupIntentsIntentVerifyMicrodepositsInput,
  output: PostSetupIntentsIntentVerifyMicrodepositsOutput,
  error: PostSetupIntentsIntentVerifyMicrodepositsError,
};
/**
 * The makeSetupIntentsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeSetupIntentsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetSetupIntents function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetSetupIntents = Effect.fn("setupIntents.GetSetupIntents")(function* (
    input: GetSetupIntentsInput,
  ) {
    const response: GetSetupIntentsOutput = yield* client.invoke(
      GetSetupIntentsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostSetupIntents function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSetupIntents = Effect.fn("setupIntents.PostSetupIntents")(
    function* (input: PostSetupIntentsInput) {
      const response: PostSetupIntentsOutput = yield* client.invoke(
        PostSetupIntentsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetSetupIntentsIntent function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetSetupIntentsIntent = Effect.fn("setupIntents.GetSetupIntentsIntent")(
    function* (input: GetSetupIntentsIntentInput) {
      const response: GetSetupIntentsIntentOutput = yield* client.invoke(
        GetSetupIntentsIntentOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostSetupIntentsIntent function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSetupIntentsIntent = Effect.fn(
    "setupIntents.PostSetupIntentsIntent",
  )(function* (input: PostSetupIntentsIntentInput) {
    const response: PostSetupIntentsIntentOutput = yield* client.invoke(
      PostSetupIntentsIntentOperation,
      input,
    );
    return response;
  });
  /**
   * The PostSetupIntentsIntentCancel function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSetupIntentsIntentCancel = Effect.fn(
    "setupIntents.PostSetupIntentsIntentCancel",
  )(function* (input: PostSetupIntentsIntentCancelInput) {
    const response: PostSetupIntentsIntentCancelOutput = yield* client.invoke(
      PostSetupIntentsIntentCancelOperation,
      input,
    );
    return response;
  });
  /**
   * The PostSetupIntentsIntentConfirm function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSetupIntentsIntentConfirm = Effect.fn(
    "setupIntents.PostSetupIntentsIntentConfirm",
  )(function* (input: PostSetupIntentsIntentConfirmInput) {
    const response: PostSetupIntentsIntentConfirmOutput = yield* client.invoke(
      PostSetupIntentsIntentConfirmOperation,
      input,
    );
    return response;
  });
  /**
   * The PostSetupIntentsIntentVerifyMicrodeposits function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostSetupIntentsIntentVerifyMicrodeposits = Effect.fn(
    "setupIntents.PostSetupIntentsIntentVerifyMicrodeposits",
  )(function* (input: PostSetupIntentsIntentVerifyMicrodepositsInput) {
    const response: PostSetupIntentsIntentVerifyMicrodepositsOutput =
      yield* client.invoke(
        PostSetupIntentsIntentVerifyMicrodepositsOperation,
        input,
      );
    return response;
  });
  return {
    GetSetupIntents,
    PostSetupIntents,
    GetSetupIntentsIntent,
    PostSetupIntentsIntent,
    PostSetupIntentsIntentCancel,
    PostSetupIntentsIntentConfirm,
    PostSetupIntentsIntentVerifyMicrodeposits,
  };
});
