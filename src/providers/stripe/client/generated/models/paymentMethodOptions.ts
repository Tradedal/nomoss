// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripepayment_method_details_card_installments_plan } from "./paymentMethodDetails.js";
import { Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details } from "./payments.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripepayment_method_options_affirm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        preferred_locale: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Preferred language of the Affirm authorization page that the customer is redirected to.",
          }).check(Schema.isMaxCodePoints(30)),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_affirm",
      title: "payment_method_options_affirm",
      description: "",
    }),
  );
export type Stripepayment_method_options_affirm =
  typeof Stripepayment_method_options_affirm.Type;
export const Stripepayment_method_options_afterpay_clearpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An internal identifier or reference that this payment corresponds to. You must limit the identifier to 128 characters, and it can only contain letters, numbers, underscores, backslashes, and dashes.\nThis field differs from the statement descriptor and item name.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_afterpay_clearpay",
      title: "payment_method_options_afterpay_clearpay",
      description: "",
    }),
  );
export type Stripepayment_method_options_afterpay_clearpay =
  typeof Stripepayment_method_options_afterpay_clearpay.Type;
export const Stripepayment_method_options_alipay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_alipay",
      title: "payment_method_options_alipay",
      description: "",
    }),
  );
export type Stripepayment_method_options_alipay =
  typeof Stripepayment_method_options_alipay.Type;
export const Stripepayment_method_options_alma =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripepayment_method_options_alma",
      title: "payment_method_options_alma",
      description: "",
    }),
  );
export type Stripepayment_method_options_alma =
  typeof Stripepayment_method_options_alma.Type;
export const Stripepayment_method_options_amazon_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_amazon_pay",
      title: "payment_method_options_amazon_pay",
      description: "",
    }),
  );
export type Stripepayment_method_options_amazon_pay =
  typeof Stripepayment_method_options_amazon_pay.Type;
export const Stripepayment_method_options_bancontact =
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
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_bancontact",
      title: "payment_method_options_bancontact",
      description: "",
    }),
  );
export type Stripepayment_method_options_bancontact =
  typeof Stripepayment_method_options_bancontact.Type;
export const Stripepayment_method_options_bizum =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_options_bizum",
      title: "payment_method_options_bizum",
      description: "",
    }),
  );
export type Stripepayment_method_options_bizum =
  typeof Stripepayment_method_options_bizum.Type;
export const Stripepayment_method_options_boleto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_after_days: Schema.Number.annotate({
          description:
            "The number of calendar days before a Boleto voucher expires. For example, if you create a Boleto voucher on Monday and you set expires_after_days to 2, the Boleto voucher will expire on Wednesday at 23:59 America/Sao_Paulo time.",
        }).check(Schema.isInt()),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_boleto",
      title: "payment_method_options_boleto",
      description: "",
    }),
  );
export type Stripepayment_method_options_boleto =
  typeof Stripepayment_method_options_boleto.Type;
export const Stripepayment_method_options_cashapp =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_cashapp",
      title: "payment_method_options_cashapp",
      description: "",
    }),
  );
export type Stripepayment_method_options_cashapp =
  typeof Stripepayment_method_options_cashapp.Type;
export const Stripepayment_method_options_crypto =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_crypto",
      title: "payment_method_options_crypto",
      description: "",
    }),
  );
export type Stripepayment_method_options_crypto =
  typeof Stripepayment_method_options_crypto.Type;
export const Stripepayment_method_options_fpx =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_fpx",
      title: "payment_method_options_fpx",
      description: "",
    }),
  );
export type Stripepayment_method_options_fpx =
  typeof Stripepayment_method_options_fpx.Type;
export const Stripepayment_method_options_giropay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_giropay",
      title: "payment_method_options_giropay",
      description: "",
    }),
  );
export type Stripepayment_method_options_giropay =
  typeof Stripepayment_method_options_giropay.Type;
export const Stripepayment_method_options_grabpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_grabpay",
      title: "payment_method_options_grabpay",
      description: "",
    }),
  );
export type Stripepayment_method_options_grabpay =
  typeof Stripepayment_method_options_grabpay.Type;
export const Stripepayment_method_options_ideal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_ideal",
      title: "payment_method_options_ideal",
      description: "",
    }),
  );
export type Stripepayment_method_options_ideal =
  typeof Stripepayment_method_options_ideal.Type;
export const Stripepayment_method_options_interac_present =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_options_interac_present",
      title: "payment_method_options_interac_present",
      description: "",
    }),
  );
export type Stripepayment_method_options_interac_present =
  typeof Stripepayment_method_options_interac_present.Type;
export const Stripepayment_method_options_klarna =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        preferred_locale: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Preferred locale of the Klarna checkout page that the customer is redirected to.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_klarna",
      title: "payment_method_options_klarna",
      description: "",
    }),
  );
export type Stripepayment_method_options_klarna =
  typeof Stripepayment_method_options_klarna.Type;
export const Stripepayment_method_options_konbini =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        confirmation_number: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "An optional 10 to 11 digit numeric-only string determining the confirmation code at applicable convenience stores.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        expires_after_days: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of calendar days (between 1 and 60) after which Konbini payment instructions will expire. For example, if a PaymentIntent is confirmed with Konbini and `expires_after_days` set to 2 on Monday JST, the instructions will expire on Wednesday 23:59:59 JST.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        expires_at: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The timestamp at which the Konbini payment instructions will expire. Only one of `expires_after_days` or `expires_at` may be set.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        product_description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A product descriptor of up to 22 characters, which will appear to customers at the convenience store.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_konbini",
      title: "payment_method_options_konbini",
      description: "",
    }),
  );
export type Stripepayment_method_options_konbini =
  typeof Stripepayment_method_options_konbini.Type;
export const Stripepayment_method_options_kr_card =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_kr_card",
      title: "payment_method_options_kr_card",
      description: "",
    }),
  );
export type Stripepayment_method_options_kr_card =
  typeof Stripepayment_method_options_kr_card.Type;
export const Stripepayment_method_options_mb_way =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_mb_way",
      title: "payment_method_options_mb_way",
      description: "",
    }),
  );
export type Stripepayment_method_options_mb_way =
  typeof Stripepayment_method_options_mb_way.Type;
export const Stripepayment_method_options_multibanco =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_multibanco",
      title: "payment_method_options_multibanco",
      description: "",
    }),
  );
export type Stripepayment_method_options_multibanco =
  typeof Stripepayment_method_options_multibanco.Type;
export const Stripepayment_method_options_oxxo =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        expires_after_days: Schema.Number.annotate({
          description:
            "The number of calendar days before an OXXO invoice expires. For example, if you create an OXXO invoice on Monday and you set expires_after_days to 2, the OXXO invoice will expire on Wednesday at 23:59 America/Mexico_City time.",
        }).check(Schema.isInt()),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_oxxo",
      title: "payment_method_options_oxxo",
      description: "",
    }),
  );
export type Stripepayment_method_options_oxxo =
  typeof Stripepayment_method_options_oxxo.Type;
export const Stripepayment_method_options_p24 =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_p24",
      title: "payment_method_options_p24",
      description: "",
    }),
  );
export type Stripepayment_method_options_p24 =
  typeof Stripepayment_method_options_p24.Type;
export const Stripepayment_method_options_pay_by_bank =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_options_pay_by_bank",
      title: "payment_method_options_pay_by_bank",
      description: "",
    }),
  );
export type Stripepayment_method_options_pay_by_bank =
  typeof Stripepayment_method_options_pay_by_bank.Type;
export const Stripepayment_method_options_paynow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_paynow",
      title: "payment_method_options_paynow",
      description: "",
    }),
  );
export type Stripepayment_method_options_paynow =
  typeof Stripepayment_method_options_paynow.Type;
export const Stripepayment_method_options_paypal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        preferred_locale: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "Preferred locale of the PayPal checkout page that the customer is redirected to.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        reference: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A reference of the PayPal transaction visible to customer which is mapped to PayPal's invoice ID. This must be a globally unique ID if you have configured in your PayPal settings to block multiple payments per invoice ID.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_paypal",
      title: "payment_method_options_paypal",
      description: "",
    }),
  );
export type Stripepayment_method_options_paypal =
  typeof Stripepayment_method_options_paypal.Type;
export const Stripepayment_method_options_paypay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      identifier: "Stripepayment_method_options_paypay",
      title: "payment_method_options_paypay",
      description: "",
    }),
  );
export type Stripepayment_method_options_paypay =
  typeof Stripepayment_method_options_paypay.Type;
export const Stripepayment_method_options_promptpay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_promptpay",
      title: "payment_method_options_promptpay",
      description: "",
    }),
  );
export type Stripepayment_method_options_promptpay =
  typeof Stripepayment_method_options_promptpay.Type;
export const Stripepayment_method_options_revolut_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_revolut_pay",
      title: "payment_method_options_revolut_pay",
      description: "",
    }),
  );
export type Stripepayment_method_options_revolut_pay =
  typeof Stripepayment_method_options_revolut_pay.Type;
export const Stripepayment_method_options_satispay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_satispay",
      title: "payment_method_options_satispay",
      description: "",
    }),
  );
export type Stripepayment_method_options_satispay =
  typeof Stripepayment_method_options_satispay.Type;
export const Stripepayment_method_options_scalapay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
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
      identifier: "Stripepayment_method_options_scalapay",
      title: "payment_method_options_scalapay",
      description: "",
    }),
  );
export type Stripepayment_method_options_scalapay =
  typeof Stripepayment_method_options_scalapay.Type;
export const Stripepayment_method_options_sequra =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_sequra",
      title: "payment_method_options_sequra",
      description: "",
    }),
  );
export type Stripepayment_method_options_sequra =
  typeof Stripepayment_method_options_sequra.Type;
export const Stripepayment_method_options_sofort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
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
                "Preferred language of the SOFORT authorization page that the customer is redirected to.",
            }),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_sofort",
      title: "payment_method_options_sofort",
      description: "",
    }),
  );
export type Stripepayment_method_options_sofort =
  typeof Stripepayment_method_options_sofort.Type;
export const Stripepayment_method_options_sunbit =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        capture_method: Schema.optionalKey(
          Schema.Literal("manual").annotate({
            description:
              "Controls when the funds will be captured from the customer's account.",
          }),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_sunbit",
      title: "payment_method_options_sunbit",
      description: "",
    }),
  );
export type Stripepayment_method_options_sunbit =
  typeof Stripepayment_method_options_sunbit.Type;
export const Stripepayment_method_options_twint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("none"),
            Schema.Literal("off_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_twint",
      title: "payment_method_options_twint",
      description: "",
    }),
  );
export type Stripepayment_method_options_twint =
  typeof Stripepayment_method_options_twint.Type;
export const Stripepayment_method_options_upi =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("off_session"),
            Schema.Literal("on_session"),
          ]).annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_upi",
      title: "payment_method_options_upi",
      description: "",
    }),
  );
export type Stripepayment_method_options_upi =
  typeof Stripepayment_method_options_upi.Type;
export const Stripepayment_method_options_wechat_pay =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        app_id: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The app ID registered with WeChat Pay. Only required when client is ios, android, or mini_program.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        client: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("android"),
              Schema.Literal("ios"),
              Schema.Literal("web"),
            ]).annotate({
              description:
                "The client type that the end customer will pay from",
            }),
            Schema.Null,
          ]),
        ),
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_wechat_pay",
      title: "payment_method_options_wechat_pay",
      description: "",
    }),
  );
export type Stripepayment_method_options_wechat_pay =
  typeof Stripepayment_method_options_wechat_pay.Type;
export const Stripepayment_method_options_wero =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_wero",
      title: "payment_method_options_wero",
      description: "",
    }),
  );
export type Stripepayment_method_options_wero =
  typeof Stripepayment_method_options_wero.Type;
export const Stripepayment_method_options_zip =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        setup_future_usage: Schema.optionalKey(
          Schema.Literal("none").annotate({
            description:
              "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
      identifier: "Stripepayment_method_options_zip",
      title: "payment_method_options_zip",
      description: "",
    }),
  );
export type Stripepayment_method_options_zip =
  typeof Stripepayment_method_options_zip.Type;
export const Stripepayment_method_options_mandate_options_pix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Amount to be charged for future payments.",
          }).check(Schema.isInt()),
        ),
        amount_includes_iof: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("always"),
            Schema.Literal("never"),
          ]).annotate({
            description: "Determines if the amount includes the IOF tax.",
          }),
        ),
        amount_type: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("fixed"),
            Schema.Literal("maximum"),
          ]).annotate({ description: "Type of amount." }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase.",
            format: "currency",
          }),
        ),
        end_date: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Date when the mandate expires and no further payments will be charged, in `YYYY-MM-DD`.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        payment_schedule: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("halfyearly"),
            Schema.Literal("monthly"),
            Schema.Literal("quarterly"),
            Schema.Literal("weekly"),
            Schema.Literal("yearly"),
          ]).annotate({
            description:
              "Schedule at which the future payments will be charged.",
          }),
        ),
        reference: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Subscription name displayed to buyers in their bank app.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        start_date: Schema.optionalKey(
          Schema.String.annotate({
            description: "Start date of the mandate, in `YYYY-MM-DD`.",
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
      identifier: "Stripepayment_method_options_mandate_options_pix",
      title: "payment_method_options_mandate_options_pix",
      description: "",
    }),
  );
export type Stripepayment_method_options_mandate_options_pix =
  typeof Stripepayment_method_options_mandate_options_pix.Type;
export const Stripepayment_method_options_card_present_routing =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        requested_priority: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("domestic"),
              Schema.Literal("international"),
            ]).annotate({ description: "Requested routing priority" }),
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
      identifier: "Stripepayment_method_options_card_present_routing",
      title: "payment_method_options_card_present_routing",
      description: "",
    }),
  );
export type Stripepayment_method_options_card_present_routing =
  typeof Stripepayment_method_options_card_present_routing.Type;
export const Stripepayment_method_options_card_mandate_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        amount: Schema.Number.annotate({
          description:
            "Amount to be charged for future payments, specified in the presentment currency.",
        }).check(Schema.isInt()),
        amount_type: Schema.Union([
          Schema.Literal("fixed"),
          Schema.Literal("maximum"),
        ]).annotate({
          description:
            "One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.",
        }),
        description: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "A description of the mandate or subscription that is meant to be displayed to the customer.",
            }).check(Schema.isMaxCodePoints(200)),
            Schema.Null,
          ]),
        ),
        end_date: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "End date of the mandate or subscription. If not provided, the mandate will be active until canceled. If provided, end date should be after start date.",
              format: "unix-time",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        interval: Schema.Union([
          Schema.Literal("day"),
          Schema.Literal("month"),
          Schema.Literal("sporadic"),
          Schema.Literal("week"),
          Schema.Literal("year"),
        ]).annotate({
          description:
            "Specifies payment frequency. One of `day`, `week`, `month`, `year`, or `sporadic`.",
        }),
        interval_count: Schema.optionalKey(
          Schema.Union([
            Schema.Number.annotate({
              description:
                "The number of intervals between payments. For example, `interval=month` and `interval_count=3` indicates one payment every three months. Maximum of one year interval allowed (1 year, 12 months, or 52 weeks). This parameter is optional when `interval=sporadic`.",
            }).check(Schema.isInt()),
            Schema.Null,
          ]),
        ),
        reference: Schema.String.annotate({
          description: "Unique identifier for the mandate or subscription.",
        }).check(Schema.isMaxCodePoints(80)),
        start_date: Schema.Number.annotate({
          description:
            "Start date of the mandate or subscription. Start date should not be lesser than yesterday.",
          format: "unix-time",
        }).check(Schema.isInt()),
        supported_types: Schema.optionalKey(
          Schema.Union([
            Schema.Array(Schema.Literal("india")).annotate({
              description:
                "Specifies the type of mandates supported. Possible values are `india`.",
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
      identifier: "Stripepayment_method_options_card_mandate_options",
      title: "payment_method_options_card_mandate_options",
      description: "",
    }),
  );
export type Stripepayment_method_options_card_mandate_options =
  typeof Stripepayment_method_options_card_mandate_options.Type;
export const Stripepayment_method_options_us_bank_account_mandate_options =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        collection_method: Schema.optionalKey(
          Schema.Literal("paper").annotate({
            description: "Mandate collection method",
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
        "Stripepayment_method_options_us_bank_account_mandate_options",
      title: "payment_method_options_us_bank_account_mandate_options",
      description: "",
    }),
  );
export type Stripepayment_method_options_us_bank_account_mandate_options =
  typeof Stripepayment_method_options_us_bank_account_mandate_options.Type;
export const Stripepayment_method_options_mandate_options_upi =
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
      identifier: "Stripepayment_method_options_mandate_options_upi",
      title: "payment_method_options_mandate_options_upi",
      description: "",
    }),
  );
export type Stripepayment_method_options_mandate_options_upi =
  typeof Stripepayment_method_options_mandate_options_upi.Type;
export const Stripepayment_method_options_customer_balance_eu_bank_account =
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
        "Stripepayment_method_options_customer_balance_eu_bank_account",
      title: "payment_method_options_customer_balance_eu_bank_account",
      description: "",
    }),
  );
export type Stripepayment_method_options_customer_balance_eu_bank_account =
  typeof Stripepayment_method_options_customer_balance_eu_bank_account.Type;
export const Stripepayment_method_options_pix: Schema.Codec<Stripepayment_method_options_pix> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_pix> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount_includes_iof: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("always"),
              Schema.Literal("never"),
            ]).annotate({
              description: "Determines if the amount includes the IOF tax.",
            }),
          ),
          expires_after_seconds: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If neither expiration option is supplied, defaults to 14400 seconds (4 hours). Mutually exclusive with `expires_at`.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The absolute Unix timestamp at which the Pix expires. When supplied as an input, it must be between 60 and 1209600 seconds from the current time at validation, inclusive. If neither expiration option is supplied, the Pix expires 14400 seconds (4 hours) after PaymentIntent confirmation. Mutually exclusive with `expires_after_seconds`.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          mandate_options: Schema.optionalKey(
            Stripepayment_method_options_mandate_options_pix,
          ),
          setup_future_usage: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("none"),
              Schema.Literal("off_session"),
            ]).annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripepayment_method_options_pix",
        title: "payment_method_options_pix",
        description: "",
      }),
  );
export type Stripepayment_method_options_pix = {
  readonly amount_includes_iof?: "always" | "never";
  readonly expires_after_seconds?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly expires_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly mandate_options?: Stripepayment_method_options_mandate_options_pix;
  readonly setup_future_usage?: "none" | "off_session";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_options_card_present: Schema.Codec<Stripepayment_method_options_card_present> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_card_present> =>
      Schema.StructWithRest(
        Schema.Struct({
          capture_method: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("manual"),
              Schema.Literal("manual_preferred"),
            ]).annotate({
              description:
                "Controls when the funds will be captured from the customer's account.",
            }),
          ),
          request_extended_authorization: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  "Request ability to capture this payment beyond the standard [authorization validity window](https://docs.stripe.com/terminal/features/extended-authorizations#authorization-validity)",
              }),
              Schema.Null,
            ]),
          ),
          request_incremental_authorization_support: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  "Request ability to [increment](https://docs.stripe.com/terminal/features/incremental-authorizations) this PaymentIntent if the combination of MCC and card brand is eligible. Check [incremental_authorization_supported](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-card_present-incremental_authorization_supported) in the [Confirm](https://docs.stripe.com/api/payment_intents/confirm) response to verify support.",
              }),
              Schema.Null,
            ]),
          ),
          routing: Schema.optionalKey(
            Stripepayment_method_options_card_present_routing,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayment_method_options_card_present",
        title: "payment_method_options_card_present",
        description: "",
      }),
  );
export type Stripepayment_method_options_card_present = {
  readonly capture_method?: "manual" | "manual_preferred";
  readonly request_extended_authorization?:
    | typeof Schema.Boolean.Type
    | typeof Schema.Null.Type;
  readonly request_incremental_authorization_support?:
    | typeof Schema.Boolean.Type
    | typeof Schema.Null.Type;
  readonly routing?: Stripepayment_method_options_card_present_routing;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_options_card_installments: Schema.Codec<Stripepayment_method_options_card_installments> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_card_installments> =>
      Schema.StructWithRest(
        Schema.Struct({
          available_plans: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Stripepayment_method_details_card_installments_plan,
              ).annotate({
                description:
                  "Installment plans that may be selected for this PaymentIntent.",
              }),
              Schema.Null,
            ]),
          ),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether Installments are enabled for this PaymentIntent.",
          }),
          plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Stripepayment_method_details_card_installments_plan,
              ]).annotate({
                description:
                  "Installment plan selected for this PaymentIntent.",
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
        identifier: "Stripepayment_method_options_card_installments",
        title: "payment_method_options_card_installments",
        description: "",
      }),
  );
export type Stripepayment_method_options_card_installments = {
  readonly available_plans?:
    | ReadonlyArray<Stripepayment_method_details_card_installments_plan>
    | typeof Schema.Null.Type;
  readonly enabled: typeof Schema.Boolean.Type;
  readonly plan?:
    | Stripepayment_method_details_card_installments_plan
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_options_customer_balance_bank_transfer: Schema.Codec<Stripepayment_method_options_customer_balance_bank_transfer> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_customer_balance_bank_transfer> =>
      Schema.StructWithRest(
        Schema.Struct({
          eu_bank_transfer: Schema.optionalKey(
            Stripepayment_method_options_customer_balance_eu_bank_account,
          ),
          requested_address_types: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.Literal("aba"),
                Schema.Literal("iban"),
                Schema.Literal("sepa"),
                Schema.Literal("sort_code"),
                Schema.Literal("spei"),
                Schema.Literal("swift"),
                Schema.Literal("zengin"),
              ]),
            ).annotate({
              description:
                "List of address types that should be returned in the financial_addresses response. If not specified, all valid types will be returned.\n\nPermitted values include: `sort_code`, `zengin`, `iban`, or `spei`.",
            }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("eu_bank_transfer"),
                Schema.Literal("gb_bank_transfer"),
                Schema.Literal("jp_bank_transfer"),
                Schema.Literal("mx_bank_transfer"),
                Schema.Literal("us_bank_transfer"),
              ]).annotate({
                description:
                  "The bank transfer type that this PaymentIntent is allowed to use for funding Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.",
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
          "Stripepayment_method_options_customer_balance_bank_transfer",
        title: "payment_method_options_customer_balance_bank_transfer",
        description: "",
      }),
  );
export type Stripepayment_method_options_customer_balance_bank_transfer = {
  readonly eu_bank_transfer?: Stripepayment_method_options_customer_balance_eu_bank_account;
  readonly requested_address_types?: ReadonlyArray<
    "aba" | "iban" | "sepa" | "sort_code" | "spei" | "swift" | "zengin"
  >;
  readonly type?:
    | (
        | "eu_bank_transfer"
        | "gb_bank_transfer"
        | "jp_bank_transfer"
        | "mx_bank_transfer"
        | "us_bank_transfer"
      )
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_options_customer_balance: Schema.Codec<Stripepayment_method_options_customer_balance> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_customer_balance> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_transfer: Schema.optionalKey(
            Stripepayment_method_options_customer_balance_bank_transfer,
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
          setup_future_usage: Schema.optionalKey(
            Schema.Literal("none").annotate({
              description:
                "Indicates that you intend to make future payments with this PaymentIntent's payment method.\n\nIf you provide a Customer with the PaymentIntent, you can use this parameter to [attach the payment method](/payments/save-during-payment) to the Customer after the PaymentIntent is confirmed and the customer completes any required actions. If you don't provide a Customer, you can still [attach](/api/payment_methods/attach) the payment method to a Customer after the transaction completes.\n\nIf the payment method is `card_present` and isn't a digital wallet, Stripe creates and attaches a [generated_card](/api/charges/object#charge_object-payment_method_details-card_present-generated_card) payment method representing the card to the Customer instead.\n\nWhen processing card payments, Stripe uses `setup_future_usage` to help you comply with regional legislation and network rules, such as [SCA](/strong-customer-authentication).",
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
        identifier: "Stripepayment_method_options_customer_balance",
        title: "payment_method_options_customer_balance",
        description: "",
      }),
  );
export type Stripepayment_method_options_customer_balance = {
  readonly bank_transfer?: Stripepayment_method_options_customer_balance_bank_transfer;
  readonly funding_type?: "bank_transfer" | typeof Schema.Null.Type;
  readonly setup_future_usage?: "none";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayment_method_options_billie: Schema.Codec<Stripepayment_method_options_billie> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayment_method_options_billie> =>
      Schema.StructWithRest(
        Schema.Struct({
          capture_method: Schema.optionalKey(
            Schema.Literal("manual").annotate({
              description:
                "Controls when the funds will be captured from the customer's account.",
            }),
          ),
          company_details: Schema.optionalKey(
            Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details,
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
        identifier: "Stripepayment_method_options_billie",
        title: "payment_method_options_billie",
        description: "",
      }),
  );
export type Stripepayment_method_options_billie = {
  readonly capture_method?: "manual";
  readonly company_details?: Stripepayment_flows_private_payment_methods_billie_payment_method_options_resource_company_details;
  readonly reference?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
