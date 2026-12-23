// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaddress, Stripeshipping } from "./common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripesource_type_ach_credit_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_type: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_routing_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        routing_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        swift_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_ach_credit_transfer" }),
  );
export type Stripesource_type_ach_credit_transfer =
  typeof Stripesource_type_ach_credit_transfer.Type;
export const Stripesource_type_ach_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fingerprint: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        routing_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        type: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_ach_debit" }),
);
export type Stripesource_type_ach_debit =
  typeof Stripesource_type_ach_debit.Type;
export const Stripesource_type_acss_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_address_city: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_address_line_1: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_address_line_2: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_address_postal_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        category: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fingerprint: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        routing_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_acss_debit" }),
);
export type Stripesource_type_acss_debit =
  typeof Stripesource_type_acss_debit.Type;
export const Stripesource_type_alipay = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data_string: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      native_url: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_alipay" }),
);
export type Stripesource_type_alipay = typeof Stripesource_type_alipay.Type;
export const Stripesource_type_au_becs_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bsb_number: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        fingerprint: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_au_becs_debit" }),
);
export type Stripesource_type_au_becs_debit =
  typeof Stripesource_type_au_becs_debit.Type;
export const Stripesource_type_bancontact = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bank_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        bic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        iban_last4: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        preferred_language: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        statement_descriptor: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_bancontact" }),
);
export type Stripesource_type_bancontact =
  typeof Stripesource_type_bancontact.Type;
export const Stripesource_type_card = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      address_line1_check: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      address_zip_check: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      brand: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      cvc_check: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      dynamic_last4: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      exp_month: Schema.optionalKey(
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
      ),
      exp_year: Schema.optionalKey(
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
      ),
      fingerprint: Schema.optionalKey(Schema.String),
      funding: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      three_d_secure: Schema.optionalKey(Schema.String),
      tokenization_method: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_card" }),
);
export type Stripesource_type_card = typeof Stripesource_type_card.Type;
export const Stripesource_type_card_present = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        application_cryptogram: Schema.optionalKey(Schema.String),
        application_preferred_name: Schema.optionalKey(Schema.String),
        authorization_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        authorization_response_code: Schema.optionalKey(Schema.String),
        brand: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        cvm_type: Schema.optionalKey(Schema.String),
        data_type: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        dedicated_file_name: Schema.optionalKey(Schema.String),
        emv_auth_data: Schema.optionalKey(Schema.String),
        evidence_customer_signature: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        evidence_transaction_certificate: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        exp_month: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
        exp_year: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
        fingerprint: Schema.optionalKey(Schema.String),
        funding: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        pos_device_id: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        pos_entry_mode: Schema.optionalKey(Schema.String),
        read_method: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        reader: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        terminal_verification_results: Schema.optionalKey(Schema.String),
        transaction_status_information: Schema.optionalKey(Schema.String),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_card_present" }),
);
export type Stripesource_type_card_present =
  typeof Stripesource_type_card_present.Type;
export const Stripesource_code_verification_flow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        attempts_remaining: Schema.Number.annotate({
          description:
            "The number of attempts remaining to authenticate the source object with a verification code.",
        }).check(Schema.isInt()),
        status: Schema.String.annotate({
          description:
            "The status of the code verification, either `pending` (awaiting verification, `attempts_remaining` should be greater than 0), `succeeded` (successful verification) or `failed` (failed verification, cannot be verified anymore as `attempts_remaining` should be 0).",
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripesource_code_verification_flow",
      title: "SourceCodeVerificationFlow",
      description: "",
    }),
  );
export type Stripesource_code_verification_flow =
  typeof Stripesource_code_verification_flow.Type;
export const Stripesource_type_eps = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      reference: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      statement_descriptor: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_eps" }),
);
export type Stripesource_type_eps = typeof Stripesource_type_eps.Type;
export const Stripesource_type_giropay = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bank_code: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      bank_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      bic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      statement_descriptor: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_giropay" }),
);
export type Stripesource_type_giropay = typeof Stripesource_type_giropay.Type;
export const Stripesource_type_ideal = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bank: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      bic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      iban_last4: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_ideal" }),
);
export type Stripesource_type_ideal = typeof Stripesource_type_ideal.Type;
export const Stripesource_type_klarna = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      background_image_url: Schema.optionalKey(Schema.String),
      client_token: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      logo_url: Schema.optionalKey(Schema.String),
      page_title: Schema.optionalKey(Schema.String),
      pay_later_asset_urls_descriptive: Schema.optionalKey(Schema.String),
      pay_later_asset_urls_standard: Schema.optionalKey(Schema.String),
      pay_later_name: Schema.optionalKey(Schema.String),
      pay_later_redirect_url: Schema.optionalKey(Schema.String),
      pay_now_asset_urls_descriptive: Schema.optionalKey(Schema.String),
      pay_now_asset_urls_standard: Schema.optionalKey(Schema.String),
      pay_now_name: Schema.optionalKey(Schema.String),
      pay_now_redirect_url: Schema.optionalKey(Schema.String),
      pay_over_time_asset_urls_descriptive: Schema.optionalKey(Schema.String),
      pay_over_time_asset_urls_standard: Schema.optionalKey(Schema.String),
      pay_over_time_name: Schema.optionalKey(Schema.String),
      pay_over_time_redirect_url: Schema.optionalKey(Schema.String),
      payment_method_categories: Schema.optionalKey(Schema.String),
      purchase_country: Schema.optionalKey(Schema.String),
      purchase_type: Schema.optionalKey(Schema.String),
      redirect_url: Schema.optionalKey(Schema.String),
      shipping_delay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      shipping_first_name: Schema.optionalKey(Schema.String),
      shipping_last_name: Schema.optionalKey(Schema.String),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_klarna" }),
);
export type Stripesource_type_klarna = typeof Stripesource_type_klarna.Type;
export const Stripesource_type_multibanco = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        entity: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        reference: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_city: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_country: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_line1: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_line2: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_postal_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_address_state: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_account_holder_name: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        refund_iban: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_multibanco" }),
);
export type Stripesource_type_multibanco =
  typeof Stripesource_type_multibanco.Type;
export const Stripesource_type_p24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      reference: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_p24" }),
);
export type Stripesource_type_p24 = typeof Stripesource_type_p24.Type;
export const Stripesource_receiver_flow = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The address of the receiver source. This is the value that should be communicated to the customer to send their funds to.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      amount_charged: Schema.Number.annotate({
        description:
          "The total amount that was moved to your balance. This is almost always equal to the amount charged. In rare cases when customers deposit excess funds and we are unable to refund those, those funds get moved to your balance and show up in amount_charged as well. The amount charged is expressed in the source's currency.",
      }).check(Schema.isInt()),
      amount_received: Schema.Number.annotate({
        description:
          "The total amount received by the receiver source. `amount_received = amount_returned + amount_charged` should be true for consumed sources unless customers deposit excess funds. The amount received is expressed in the source's currency.",
      }).check(Schema.isInt()),
      amount_returned: Schema.Number.annotate({
        description:
          "The total amount that was returned to the customer. The amount returned is expressed in the source's currency.",
      }).check(Schema.isInt()),
      refund_attributes_method: Schema.String.annotate({
        description:
          "Type of refund attribute method, one of `email`, `manual`, or `none`.",
      }).check(Schema.isMaxCodePoints(5000)),
      refund_attributes_status: Schema.String.annotate({
        description:
          "Type of refund attribute status, one of `missing`, `requested`, or `available`.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripesource_receiver_flow",
    title: "SourceReceiverFlow",
    description: "",
  }),
);
export type Stripesource_receiver_flow = typeof Stripesource_receiver_flow.Type;
export const Stripesource_redirect_flow = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      failure_reason: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The failure reason for the redirect, either `user_abort` (the customer aborted or dropped out of the redirect flow), `declined` (the authentication failed or the transaction was declined), or `processing_error` (the redirect failed due to a technical error). Present only if the redirect status is `failed`.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      return_url: Schema.String.annotate({
        description:
          "The URL you provide to redirect the customer to after they authenticated their payment.",
      }).check(Schema.isMaxCodePoints(5000)),
      status: Schema.String.annotate({
        description:
          "The status of the redirect, either `pending` (ready to be used by your customer to authenticate the transaction), `succeeded` (successful authentication, cannot be reused) or `not_required` (redirect should not be used) or `failed` (failed authentication, cannot be reused).",
      }).check(Schema.isMaxCodePoints(5000)),
      url: Schema.String.annotate({
        description:
          "The URL provided to you to redirect a customer to as part of a `redirect` authentication flow.",
      }).check(Schema.isMaxCodePoints(2048)),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripesource_redirect_flow",
    title: "SourceRedirectFlow",
    description: "",
  }),
);
export type Stripesource_redirect_flow = typeof Stripesource_redirect_flow.Type;
export const Stripesource_type_sepa_debit = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        bank_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        branch_code: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fingerprint: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        mandate_reference: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        mandate_url: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_sepa_debit" }),
);
export type Stripesource_type_sepa_debit =
  typeof Stripesource_type_sepa_debit.Type;
export const Stripesource_type_sofort = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      bank_code: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      bank_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      bic: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      iban_last4: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      preferred_language: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_sofort" }),
);
export type Stripesource_type_sofort = typeof Stripesource_type_sofort.Type;
export const Stripesource_type_three_d_secure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        address_line1_check: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        address_zip_check: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        authenticated: Schema.optionalKey(
          Schema.Union([Schema.Boolean, Schema.Null]),
        ),
        brand: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        card: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        country: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        customer: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        cvc_check: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        dynamic_last4: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
        exp_month: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
        exp_year: Schema.optionalKey(
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
        ),
        fingerprint: Schema.optionalKey(Schema.String),
        funding: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        last4: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        three_d_secure: Schema.optionalKey(Schema.String),
        tokenization_method: Schema.optionalKey(
          Schema.Union([Schema.String, Schema.Null]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ identifier: "Stripesource_type_three_d_secure" }),
  );
export type Stripesource_type_three_d_secure =
  typeof Stripesource_type_three_d_secure.Type;
export const Stripesource_type_wechat = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      prepay_id: Schema.optionalKey(Schema.String),
      qr_code_url: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]),
      ),
      statement_descriptor: Schema.optionalKey(Schema.String),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ identifier: "Stripesource_type_wechat" }),
);
export type Stripesource_type_wechat = typeof Stripesource_type_wechat.Type;
export const Stripesource_mandate_notification_acss_debit_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        statement_descriptor: Schema.optionalKey(
          Schema.String.annotate({
            description: "The statement descriptor associate with the debit.",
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
      identifier: "Stripesource_mandate_notification_acss_debit_data",
      title: "SourceMandateNotificationAcssDebitData",
      description: "",
    }),
  );
export type Stripesource_mandate_notification_acss_debit_data =
  typeof Stripesource_mandate_notification_acss_debit_data.Type;
export const Stripesource_mandate_notification_bacs_debit_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        last4: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Last 4 digits of the account number associated with the debit.",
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
      identifier: "Stripesource_mandate_notification_bacs_debit_data",
      title: "SourceMandateNotificationBacsDebitData",
      description: "",
    }),
  );
export type Stripesource_mandate_notification_bacs_debit_data =
  typeof Stripesource_mandate_notification_bacs_debit_data.Type;
export const Stripesource_mandate_notification_sepa_debit_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        creditor_identifier: Schema.optionalKey(
          Schema.String.annotate({ description: "SEPA creditor ID." }).check(
            Schema.isMaxCodePoints(5000),
          ),
        ),
        last4: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Last 4 digits of the account number associated with the debit.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        mandate_reference: Schema.optionalKey(
          Schema.String.annotate({
            description: "Mandate reference associated with the debit.",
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
      identifier: "Stripesource_mandate_notification_sepa_debit_data",
      title: "SourceMandateNotificationSepaDebitData",
      description: "",
    }),
  );
export type Stripesource_mandate_notification_sepa_debit_data =
  typeof Stripesource_mandate_notification_sepa_debit_data.Type;
export const Stripesource_transaction_ach_credit_transfer_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        customer_data: Schema.optionalKey(
          Schema.String.annotate({
            description: "Customer data associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        fingerprint: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Bank account fingerprint associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        last4: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Last 4 digits of the account number associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        routing_number: Schema.optionalKey(
          Schema.String.annotate({
            description: "Routing number associated with the transfer.",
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
      identifier: "Stripesource_transaction_ach_credit_transfer_data",
      title: "SourceTransactionAchCreditTransferData",
      description: "",
    }),
  );
export type Stripesource_transaction_ach_credit_transfer_data =
  typeof Stripesource_transaction_ach_credit_transfer_data.Type;
export const Stripesource_transaction_chf_credit_transfer_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference: Schema.optionalKey(
          Schema.String.annotate({
            description: "Reference associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_address_country: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender's country address.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_address_line1: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender's line 1 address.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_iban: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender's bank account IBAN.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_name: Schema.optionalKey(
          Schema.String.annotate({ description: "Sender's name." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier: "Stripesource_transaction_chf_credit_transfer_data",
      title: "SourceTransactionChfCreditTransferData",
      description: "",
    }),
  );
export type Stripesource_transaction_chf_credit_transfer_data =
  typeof Stripesource_transaction_chf_credit_transfer_data.Type;
export const Stripesource_transaction_gbp_credit_transfer_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        fingerprint: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Bank account fingerprint associated with the Stripe owned bank account receiving the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        funding_method: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The credit transfer rails the sender used to push this transfer. The possible rails are: Faster Payments, BACS, CHAPS, and wire transfers. Currently only Faster Payments is supported.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        last4: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Last 4 digits of sender account number associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        reference: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Sender entered arbitrary information about the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_account_number: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender account number associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender name associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_sort_code: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender sort code associated with the transfer.",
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
      identifier: "Stripesource_transaction_gbp_credit_transfer_data",
      title: "SourceTransactionGbpCreditTransferData",
      description: "",
    }),
  );
export type Stripesource_transaction_gbp_credit_transfer_data =
  typeof Stripesource_transaction_gbp_credit_transfer_data.Type;
export const Stripesource_transaction_paper_check_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        available_at: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Time at which the deposited funds will be available for use. Measured in seconds since the Unix epoch.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        invoices: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Comma-separated list of invoice IDs associated with the paper check.",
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
      identifier: "Stripesource_transaction_paper_check_data",
      title: "SourceTransactionPaperCheckData",
      description: "",
    }),
  );
export type Stripesource_transaction_paper_check_data =
  typeof Stripesource_transaction_paper_check_data.Type;
export const Stripesource_transaction_sepa_credit_transfer_data =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reference: Schema.optionalKey(
          Schema.String.annotate({
            description: "Reference associated with the transfer.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_iban: Schema.optionalKey(
          Schema.String.annotate({
            description: "Sender's bank account IBAN.",
          }).check(Schema.isMaxCodePoints(5000)),
        ),
        sender_name: Schema.optionalKey(
          Schema.String.annotate({ description: "Sender's name." }).check(
            Schema.isMaxCodePoints(5000),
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
      identifier: "Stripesource_transaction_sepa_credit_transfer_data",
      title: "SourceTransactionSepaCreditTransferData",
      description: "",
    }),
  );
export type Stripesource_transaction_sepa_credit_transfer_data =
  typeof Stripesource_transaction_sepa_credit_transfer_data.Type;
export const Stripesource_order_item = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({
            description: "The amount (price) for this order item.",
          }).check(Schema.isInt()),
          Schema.Null,
        ]),
      ),
      currency: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "This currency of this order item. Required when `amount` is present.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: "Human-readable description for this order item.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      parent: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The ID of the associated object for this line item. Expandable if not null (e.g., expandable to a SKU).",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      quantity: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The quantity of this order item. When type is `sku`, this is the number of instances of the SKU to be ordered.",
        }).check(Schema.isInt()),
      ),
      type: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The type of this order item. Must be `sku`, `tax`, or `shipping`.",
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
    identifier: "Stripesource_order_item",
    title: "SourceOrderItem",
    description: "",
  }),
);
export type Stripesource_order_item = typeof Stripesource_order_item.Type;
export const Stripesource_owner: Schema.Codec<Stripesource_owner> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesource_owner> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description: "Owner's address.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Owner's email address.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Owner's full name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "Owner's phone number (including extension).",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verified_address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress]).annotate({
                description:
                  "Verified owner's address. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }),
              Schema.Null,
            ]),
          ),
          verified_email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Verified owner's email address. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verified_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Verified owner's full name. Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          verified_phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Verified owner's phone number (including extension). Verified values are verified or provided by the payment method directly (and if supported) at the time of authorization or settlement. They cannot be set or mutated.",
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
        identifier: "Stripesource_owner",
        title: "SourceOwner",
        description: "",
      }),
  );
export type Stripesource_owner = {
  readonly address?: Stripeaddress | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_address?: Stripeaddress | typeof Schema.Null.Type;
  readonly verified_email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly verified_phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesource_transaction: Schema.Codec<Stripesource_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesource_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          ach_credit_transfer: Schema.optionalKey(
            Stripesource_transaction_ach_credit_transfer_data,
          ),
          amount: Schema.Number.annotate({
            description:
              "A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for \u00A51, Japanese Yen being a zero-decimal currency) representing the amount your customer has pushed to the receiver.",
          }).check(Schema.isInt()),
          chf_credit_transfer: Schema.optionalKey(
            Stripesource_transaction_chf_credit_transfer_data,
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
          gbp_credit_transfer: Schema.optionalKey(
            Stripesource_transaction_gbp_credit_transfer_data,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          object: Schema.Literal("source_transaction").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          paper_check: Schema.optionalKey(
            Stripesource_transaction_paper_check_data,
          ),
          sepa_credit_transfer: Schema.optionalKey(
            Stripesource_transaction_sepa_credit_transfer_data,
          ),
          source: Schema.String.annotate({
            description:
              "The ID of the source this transaction is attached to.",
          }).check(Schema.isMaxCodePoints(5000)),
          status: Schema.String.annotate({
            description:
              "The status of the transaction, one of `succeeded`, `pending`, or `failed`.",
          }).check(Schema.isMaxCodePoints(5000)),
          type: Schema.Union([
            Schema.Literal("ach_credit_transfer"),
            Schema.Literal("ach_debit"),
            Schema.Literal("alipay"),
            Schema.Literal("bancontact"),
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("eps"),
            Schema.Literal("giropay"),
            Schema.Literal("ideal"),
            Schema.Literal("klarna"),
            Schema.Literal("multibanco"),
            Schema.Literal("p24"),
            Schema.Literal("sepa_debit"),
            Schema.Literal("sofort"),
            Schema.Literal("three_d_secure"),
            Schema.Literal("wechat"),
          ]).annotate({
            description: "The type of source this transaction is attached to.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesource_transaction",
        title: "Source Transaction",
        description:
          "Some payment methods have no required amount that a customer must send.\nCustomers can be instructed to send any amount, and it can be made up of\nmultiple transactions. As such, sources can have multiple associated\ntransactions.",
      }),
  );
export type Stripesource_transaction = {
  readonly ach_credit_transfer?: Stripesource_transaction_ach_credit_transfer_data;
  readonly amount: typeof Schema.Number.Type;
  readonly chf_credit_transfer?: Stripesource_transaction_chf_credit_transfer_data;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly gbp_credit_transfer?: Stripesource_transaction_gbp_credit_transfer_data;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "source_transaction";
  readonly paper_check?: Stripesource_transaction_paper_check_data;
  readonly sepa_credit_transfer?: Stripesource_transaction_sepa_credit_transfer_data;
  readonly source: typeof Schema.String.Type;
  readonly status: typeof Schema.String.Type;
  readonly type:
    | "ach_credit_transfer"
    | "ach_debit"
    | "alipay"
    | "bancontact"
    | "card"
    | "card_present"
    | "eps"
    | "giropay"
    | "ideal"
    | "klarna"
    | "multibanco"
    | "p24"
    | "sepa_debit"
    | "sofort"
    | "three_d_secure"
    | "wechat";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesource_order: Schema.Codec<Stripesource_order> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesource_order> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for \u00A51, Japanese Yen being a zero-decimal currency) representing the total amount for the order.",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The email address of the customer placing the order.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          items: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Stripesource_order_item).annotate({
                description: "List of items constituting the order.",
              }),
              Schema.Null,
            ]),
          ),
          shipping: Schema.optionalKey(Stripeshipping),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesource_order",
        title: "SourceOrder",
        description: "",
      }),
  );
export type Stripesource_order = {
  readonly amount: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly email?: typeof Schema.String.Type;
  readonly items?:
    | ReadonlyArray<Stripesource_order_item>
    | typeof Schema.Null.Type;
  readonly shipping?: Stripeshipping;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesource: Schema.Codec<Stripesource> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesource> =>
      Schema.StructWithRest(
        Schema.Struct({
          ach_credit_transfer: Schema.optionalKey(
            Stripesource_type_ach_credit_transfer,
          ),
          ach_debit: Schema.optionalKey(Stripesource_type_ach_debit),
          acss_debit: Schema.optionalKey(Stripesource_type_acss_debit),
          alipay: Schema.optionalKey(Stripesource_type_alipay),
          allow_redisplay: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("always"),
                Schema.Literal("limited"),
                Schema.Literal("unspecified"),
              ]).annotate({
                description:
                  "This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to \u201Cunspecified\u201D.",
              }),
              Schema.Null,
            ]),
          ),
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for \u00A51, Japanese Yen being a zero-decimal currency) representing the total amount associated with the source. This is the amount for which the source will be chargeable once ready. Required for `single_use` sources.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          au_becs_debit: Schema.optionalKey(Stripesource_type_au_becs_debit),
          bancontact: Schema.optionalKey(Stripesource_type_bancontact),
          card: Schema.optionalKey(Stripesource_type_card),
          card_present: Schema.optionalKey(Stripesource_type_card_present),
          client_secret: Schema.String.annotate({
            description:
              "The client secret of the source. Used for client-side retrieval using a publishable key.",
          }).check(Schema.isMaxCodePoints(5000)),
          code_verification: Schema.optionalKey(
            Stripesource_code_verification_flow,
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) associated with the source. This is the currency for which the source will be chargeable once ready. Required for `single_use` sources.",
                format: "currency",
              }),
              Schema.Null,
            ]),
          ),
          customer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the customer to which this source is attached. This will not be present when the source has not been attached to a customer.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          eps: Schema.optionalKey(Stripesource_type_eps),
          flow: Schema.String.annotate({
            description:
              "The authentication `flow` of the source. `flow` is one of `redirect`, `receiver`, `code_verification`, `none`.",
          }).check(Schema.isMaxCodePoints(5000)),
          giropay: Schema.optionalKey(Stripesource_type_giropay),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          ideal: Schema.optionalKey(Stripesource_type_ideal),
          klarna: Schema.optionalKey(Stripesource_type_klarna),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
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
          multibanco: Schema.optionalKey(Stripesource_type_multibanco),
          object: Schema.Literal("source").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          owner: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripesource_owner]).annotate({
                description:
                  "Information about the owner of the payment instrument that may be used or required by particular source types.",
              }),
              Schema.Null,
            ]),
          ),
          p24: Schema.optionalKey(Stripesource_type_p24),
          receiver: Schema.optionalKey(Stripesource_receiver_flow),
          redirect: Schema.optionalKey(Stripesource_redirect_flow),
          sepa_debit: Schema.optionalKey(Stripesource_type_sepa_debit),
          sofort: Schema.optionalKey(Stripesource_type_sofort),
          source_order: Schema.optionalKey(Stripesource_order),
          statement_descriptor: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Extra information about a source. This will appear on your customer's statement every time you charge the source.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.String.annotate({
            description:
              "The status of the source, one of `canceled`, `chargeable`, `consumed`, `failed`, or `pending`. Only `chargeable` sources can be used to create a charge.",
          }).check(Schema.isMaxCodePoints(5000)),
          three_d_secure: Schema.optionalKey(Stripesource_type_three_d_secure),
          type: Schema.Union([
            Schema.Literal("ach_credit_transfer"),
            Schema.Literal("ach_debit"),
            Schema.Literal("acss_debit"),
            Schema.Literal("alipay"),
            Schema.Literal("au_becs_debit"),
            Schema.Literal("bancontact"),
            Schema.Literal("card"),
            Schema.Literal("card_present"),
            Schema.Literal("eps"),
            Schema.Literal("giropay"),
            Schema.Literal("ideal"),
            Schema.Literal("klarna"),
            Schema.Literal("multibanco"),
            Schema.Literal("p24"),
            Schema.Literal("sepa_debit"),
            Schema.Literal("sofort"),
            Schema.Literal("three_d_secure"),
            Schema.Literal("wechat"),
          ]).annotate({
            description:
              "The `type` of the source. The `type` is a payment method, one of `ach_credit_transfer`, `ach_debit`, `alipay`, `bancontact`, `card`, `card_present`, `eps`, `giropay`, `ideal`, `multibanco`, `klarna`, `p24`, `sepa_debit`, `sofort`, `three_d_secure`, or `wechat`. An additional hash is included on the source with a name matching this value. It contains additional information specific to the [payment method](https://docs.stripe.com/sources) used.",
          }),
          usage: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Either `reusable` or `single_use`. Whether this source should be reusable or not. Some source types may or may not be reusable by construction, while others may leave the option at creation. If an incompatible value is passed, an error will be returned.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          wechat: Schema.optionalKey(Stripesource_type_wechat),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesource",
        title: "Source",
        description:
          "`Source` objects allow you to accept a variety of payment methods. They\nrepresent a customer's payment instrument, and can be used with the Stripe API\njust like a `Card` object: once chargeable, they can be charged, or can be\nattached to customers.\n\nThis API is deprecated. Use the [PaymentMethods API](https://docs.stripe.com/api/payment_methods) instead.\n\nRelated guides: [Sources API](https://docs.stripe.com/sources) and [Sources & Customers](https://docs.stripe.com/sources/customers).",
      }),
  );
export type Stripesource = {
  readonly ach_credit_transfer?: Stripesource_type_ach_credit_transfer;
  readonly ach_debit?: Stripesource_type_ach_debit;
  readonly acss_debit?: Stripesource_type_acss_debit;
  readonly alipay?: Stripesource_type_alipay;
  readonly allow_redisplay?:
    | ("always" | "limited" | "unspecified")
    | typeof Schema.Null.Type;
  readonly amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly au_becs_debit?: Stripesource_type_au_becs_debit;
  readonly bancontact?: Stripesource_type_bancontact;
  readonly card?: Stripesource_type_card;
  readonly card_present?: Stripesource_type_card_present;
  readonly client_secret: typeof Schema.String.Type;
  readonly code_verification?: Stripesource_code_verification_flow;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer?: typeof Schema.String.Type;
  readonly eps?: Stripesource_type_eps;
  readonly flow: typeof Schema.String.Type;
  readonly giropay?: Stripesource_type_giropay;
  readonly id: typeof Schema.String.Type;
  readonly ideal?: Stripesource_type_ideal;
  readonly klarna?: Stripesource_type_klarna;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly multibanco?: Stripesource_type_multibanco;
  readonly object: "source";
  readonly owner?: Stripesource_owner | typeof Schema.Null.Type;
  readonly p24?: Stripesource_type_p24;
  readonly receiver?: Stripesource_receiver_flow;
  readonly redirect?: Stripesource_redirect_flow;
  readonly sepa_debit?: Stripesource_type_sepa_debit;
  readonly sofort?: Stripesource_type_sofort;
  readonly source_order?: Stripesource_order;
  readonly statement_descriptor?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly status: typeof Schema.String.Type;
  readonly three_d_secure?: Stripesource_type_three_d_secure;
  readonly type:
    | "ach_credit_transfer"
    | "ach_debit"
    | "acss_debit"
    | "alipay"
    | "au_becs_debit"
    | "bancontact"
    | "card"
    | "card_present"
    | "eps"
    | "giropay"
    | "ideal"
    | "klarna"
    | "multibanco"
    | "p24"
    | "sepa_debit"
    | "sofort"
    | "three_d_secure"
    | "wechat";
  readonly usage?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly wechat?: Stripesource_type_wechat;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripesource_mandate_notification: Schema.Codec<Stripesource_mandate_notification> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripesource_mandate_notification> =>
      Schema.StructWithRest(
        Schema.Struct({
          acss_debit: Schema.optionalKey(
            Stripesource_mandate_notification_acss_debit_data,
          ),
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "A positive integer in the smallest currency unit (that is, 100 cents for $1.00, or 1 for \u00A51, Japanese Yen being a zero-decimal currency) representing the amount associated with the mandate notification. The amount is expressed in the currency of the underlying source. Required if the notification type is `debit_initiated`.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          bacs_debit: Schema.optionalKey(
            Stripesource_mandate_notification_bacs_debit_data,
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          object: Schema.Literal("source_mandate_notification").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          reason: Schema.String.annotate({
            description:
              "The reason of the mandate notification. Valid reasons are `mandate_confirmed` or `debit_initiated`.",
          }).check(Schema.isMaxCodePoints(5000)),
          sepa_debit: Schema.optionalKey(
            Stripesource_mandate_notification_sepa_debit_data,
          ),
          source: Stripesource,
          status: Schema.String.annotate({
            description:
              "The status of the mandate notification. Valid statuses are `pending` or `submitted`.",
          }).check(Schema.isMaxCodePoints(5000)),
          type: Schema.String.annotate({
            description:
              "The type of source this mandate notification is attached to. Should be the source type identifier code for the payment method, such as `three_d_secure`.",
          }).check(Schema.isMaxCodePoints(5000)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripesource_mandate_notification",
        title: "Source Mandate Notification",
        description:
          "Source mandate notifications should be created when a notification related to\na source mandate must be sent to the payer. They will trigger a webhook or\ndeliver an email to the customer.",
      }),
  );
export type Stripesource_mandate_notification = {
  readonly acss_debit?: Stripesource_mandate_notification_acss_debit_data;
  readonly amount?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly bacs_debit?: Stripesource_mandate_notification_bacs_debit_data;
  readonly created: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly object: "source_mandate_notification";
  readonly reason: typeof Schema.String.Type;
  readonly sepa_debit?: Stripesource_mandate_notification_sepa_debit_data;
  readonly source: Stripesource;
  readonly status: typeof Schema.String.Type;
  readonly type: typeof Schema.String.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
