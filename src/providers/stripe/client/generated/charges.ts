// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripecharge, Stripedispute, Striperefund } from "./models/charges.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_9 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetChargesInput = /* @__PURE__ */ initializeSchema(() =>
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
    customer: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    ending_before: Schema.optionalKey(Schema.String),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    payment_intent: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    starting_after: Schema.optionalKey(Schema.String),
    transfer_group: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetChargesInput = typeof GetChargesInput.Type;
export const PostChargesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Amount intended to be collected by this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge \u00A5100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    application_fee: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(999999999999).annotate({
          expected: "a value less than or equal to 999999999999",
        }),
      ),
    ),
    application_fee_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A fee in cents (or local equivalent) that will be applied to the charge and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the `Stripe-Account` header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/connect/direct-charges#collect-fees).",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    capture: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to immediately capture the charge. Defaults to `true`. When `false`, the charge issues an authorization (or pre-authorization), and will need to be [captured](https://docs.stripe.com/api#capture_charge) later. Uncaptured charges expire after a set number of days (7 by default). For more information, see the [authorizing charges and settling later](https://docs.stripe.com/charges/placing-a-hold) documentation.",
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
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
    ),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an existing customer that will be charged in this request.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string which you can attach to a `Charge` object. It is displayed when in the web interface alongside the charge. Note that if you use Stripe to send automatic email receipts to your customers, your receipt emails will include the `description` of the charge(s) that they are describing.",
      }).check(Schema.isMaxCodePoints(40000)),
    ),
    destination: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            account: Schema.String.check(Schema.isMaxCodePoints(5000)),
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "destination_specs" }),
        Schema.String,
      ]),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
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
    on_behalf_of: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Stripe account ID for which these funds are intended. You can specify the business of record as the connected account using the `on_behalf_of` attribute on the charge. For details, see [Creating Separate Charges and Transfers](https://docs.stripe.com/connect/separate-charges-and-transfers#settlement-merchant).",
      }).check(Schema.isMaxCodePoints(5000)),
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
      ).annotate({
        title: "radar_options_with_hidden_options",
        description:
          "Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.",
      }),
    ),
    receipt_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The email address to which this charge's [receipt](https://docs.stripe.com/dashboard/receipts) will be sent. The receipt will not be sent until the charge is paid, and receipts are only sent for payments in live mode. If this charge is for a [Customer](https://docs.stripe.com/api/customers/object), the email address specified here will override the customer's email address. If `receipt_email` is specified for a charge in live mode, a receipt will be sent regardless of your [email settings](https://dashboard.stripe.com/account/emails).",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(800)),
    ),
    shipping: Schema.optionalKey(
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
          ).annotate({ title: "optional_fields_address" }),
          carrier: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          phone: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          tracking_number: Schema.optionalKey(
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
        title: "optional_fields_shipping",
        description:
          "Shipping information for the charge. Helps prevent fraud on charges for physical goods.",
      }),
    ),
    source: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A payment source to be charged. This can be the ID of a [card](https://docs.stripe.com/api#cards) (i.e., credit or debit card), a [bank account](https://docs.stripe.com/api#bank_accounts), a [source](https://docs.stripe.com/api#sources), a [token](https://docs.stripe.com/api#tokens), or a [connected account](https://docs.stripe.com/connect/account-debits#charging-a-connected-account). For certain sources---namely, [cards](https://docs.stripe.com/api#cards), [bank accounts](https://docs.stripe.com/api#bank_accounts), and attached [sources](https://docs.stripe.com/api#sources)---you must also pass the ID of the associated customer.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    statement_descriptor: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For a non-card charge, text that appears on the customer's statement as the statement descriptor. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nFor a card charge, this value is ignored unless you don't specify a `statement_descriptor_suffix`, in which case this value is used as the suffix.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    statement_descriptor_suffix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. If the account has no prefix value, the suffix is concatenated to the account's statement descriptor.",
      }).check(Schema.isMaxCodePoints(22)),
    ),
    transfer_data: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          destination: Schema.String.check(Schema.isMaxCodePoints(5000)),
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
          "An optional dictionary including the account to automatically transfer to as part of a destination charge. [See the Connect documentation](https://docs.stripe.com/connect/destination-charges) for details.",
      }),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies this transaction as part of a group. For details, see [Grouping transactions](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options).",
      }),
    ),
  }),
);
export type PostChargesInput = typeof PostChargesInput.Type;
export const GetChargesSearchInput = /* @__PURE__ */ initializeSchema(() =>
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
export type GetChargesSearchInput = typeof GetChargesSearchInput.Type;
export const GetChargesChargeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
  }),
);
export type GetChargesChargeInput = typeof GetChargesChargeInput.Type;
export const PostChargesChargeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an existing customer that will be associated with this request. This field may only be updated if there is no existing associated customer with this charge.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string which you can attach to a charge object. It is displayed when in the web interface alongside the charge. Note that if you use Stripe to send automatic email receipts to your customers, your receipt emails will include the `description` of the charge(s) that they are describing.",
      }).check(Schema.isMaxCodePoints(40000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    fraud_details: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          user_report: Schema.Union([
            Schema.Literal(""),
            Schema.Literal("fraudulent"),
            Schema.Literal("safe"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "fraud_details",
        description:
          "A set of key-value pairs you can attach to a charge giving information about its riskiness. If you believe a charge is fraudulent, include a `user_report` key with a value of `fraudulent`. If you believe a charge is safe, include a `user_report` key with a value of `safe`. Stripe will use the information you send to improve our fraud detection algorithms.",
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
    receipt_email: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This is the email address that the receipt for this charge will be sent to. If this field is updated, then a new email receipt will be sent to the updated address.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    shipping: Schema.optionalKey(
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
          ).annotate({ title: "optional_fields_address" }),
          carrier: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          phone: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          tracking_number: Schema.optionalKey(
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
        title: "optional_fields_shipping",
        description:
          "Shipping information for the charge. Helps prevent fraud on charges for physical goods.",
      }),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not been set. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.",
      }),
    ),
    charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostChargesChargeInput = typeof PostChargesChargeInput.Type;
export const PostChargesChargeCaptureInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The amount to capture, which must be less than or equal to the original amount.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      application_fee: Schema.optionalKey(
        Schema.Number.annotate({
          description: "An application fee to add on to this charge.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      application_fee_amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "An application fee amount to add on to this charge, which must be less than or equal to the original amount.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      receipt_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The email address to send this charge's receipt to. This will override the previously-specified email address for this charge, if one was set. Receipts are only sent for payments in live mode.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(800)),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For a non-card charge, text that appears on the customer's statement as the statement descriptor. This value overrides the account's default statement descriptor. For information about requirements, including the 22-character limit, see [the Statement Descriptor docs](https://docs.stripe.com/get-started/account/statement-descriptors).\n\nFor a card charge, this value is ignored unless you don't specify a `statement_descriptor_suffix`, in which case this value is used as the suffix.",
        }).check(Schema.isMaxCodePoints(22)),
      ),
      statement_descriptor_suffix: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provides information about a card charge. Concatenated to the account's [statement descriptor prefix](https://docs.stripe.com/get-started/account/statement-descriptors#static) to form the complete statement descriptor that appears on the customer's statement. If the account has no prefix value, the suffix is concatenated to the account's statement descriptor.",
        }).check(Schema.isMaxCodePoints(22)),
      ),
      transfer_data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0).annotate({
                  expected: "a value greater than or equal to 0",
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
          title: "transfer_data_specs",
          description:
            "An optional dictionary including the account to automatically transfer to as part of a destination charge. [See the Connect documentation](https://docs.stripe.com/connect/destination-charges) for details.",
        }),
      ),
      transfer_group: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A string that identifies this transaction as part of a group. `transfer_group` may only be provided if it has not been set. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.",
        }),
      ),
      charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostChargesChargeCaptureInput =
  typeof PostChargesChargeCaptureInput.Type;
export const GetChargesChargeDisputeInput = GetChargesChargeInput;
export type GetChargesChargeDisputeInput =
  typeof GetChargesChargeDisputeInput.Type;
export const PostChargesChargeDisputeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      evidence: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            access_activity_log: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            appeal: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    card: Schema.optionalKey(
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            reason_for_filing: Schema.optionalKey(
                              Schema.Union([
                                Schema.String.check(
                                  Schema.isMaxCodePoints(20000),
                                ),
                                Schema.Literal(""),
                              ]),
                            ),
                            supporting_files: Schema.optionalKey(
                              Schema.Union([
                                Schema.Array(Schema.String).check(
                                  Schema.isMaxLength(5),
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
                        ).annotate({ title: "appeal_evidence_card_params" }),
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
                ).annotate({ title: "appeal_evidence_params" }),
                Schema.Literal(""),
              ]),
            ),
            billing_address: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            cancellation_policy: Schema.optionalKey(Schema.String),
            cancellation_policy_disclosure: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            cancellation_rebuttal: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            customer_communication: Schema.optionalKey(Schema.String),
            customer_email_address: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            customer_name: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            customer_purchase_ip: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            customer_signature: Schema.optionalKey(Schema.String),
            duplicate_charge_documentation: Schema.optionalKey(Schema.String),
            duplicate_charge_explanation: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            duplicate_charge_id: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            enhanced_evidence: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    mastercard_compliance: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          fee_acknowledged: Schema.optionalKey(Schema.Boolean),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "mastercard_compliance" }),
                    ),
                    visa_compelling_evidence_3: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          disputed_transaction: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                customer_account_id: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                customer_device_fingerprint: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                customer_device_id: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                customer_email_address: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                customer_purchase_ip: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                merchandise_or_services: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("merchandise"),
                                    Schema.Literal("services"),
                                  ]),
                                ),
                                product_description: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.String.check(
                                      Schema.isMaxCodePoints(5000),
                                    ),
                                    Schema.Literal(""),
                                  ]),
                                ),
                                shipping_address: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      city: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
                                        ]),
                                      ),
                                      country: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
                                        ]),
                                      ),
                                      line1: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
                                        ]),
                                      ),
                                      line2: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
                                        ]),
                                      ),
                                      postal_code: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
                                        ]),
                                      ),
                                      state: Schema.optionalKey(
                                        Schema.Union([
                                          Schema.String.check(
                                            Schema.isMaxCodePoints(5000),
                                          ),
                                          Schema.Literal(""),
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
                                  ).annotate({ title: "shipping_address" }),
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
                                "visa_compelling_evidence3_disputed_transaction",
                            }),
                          ),
                          prior_undisputed_transactions: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  charge: Schema.String.check(
                                    Schema.isMaxCodePoints(5000),
                                  ),
                                  customer_account_id: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  customer_device_fingerprint:
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.String.check(
                                          Schema.isMaxCodePoints(5000),
                                        ),
                                        Schema.Literal(""),
                                      ]),
                                    ),
                                  customer_device_id: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  customer_email_address: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  customer_purchase_ip: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  product_description: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.String.check(
                                        Schema.isMaxCodePoints(5000),
                                      ),
                                      Schema.Literal(""),
                                    ]),
                                  ),
                                  shipping_address: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        city: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
                                          ]),
                                        ),
                                        country: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
                                          ]),
                                        ),
                                        line1: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
                                          ]),
                                        ),
                                        line2: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
                                          ]),
                                        ),
                                        postal_code: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
                                          ]),
                                        ),
                                        state: Schema.optionalKey(
                                          Schema.Union([
                                            Schema.String.check(
                                              Schema.isMaxCodePoints(5000),
                                            ),
                                            Schema.Literal(""),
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
                                    ).annotate({ title: "shipping_address" }),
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
                                  "visa_compelling_evidence3_prior_undisputed_transaction",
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
                      ).annotate({ title: "visa_compelling_evidence3" }),
                    ),
                    visa_compliance: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          fee_acknowledged: Schema.optionalKey(Schema.Boolean),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ title: "visa_compliance" }),
                    ),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "enhanced_evidence" }),
                Schema.Literal(""),
              ]),
            ),
            product_description: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            receipt: Schema.optionalKey(Schema.String),
            refund_policy: Schema.optionalKey(Schema.String),
            refund_policy_disclosure: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            refund_refusal_explanation: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
            service_date: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            service_documentation: Schema.optionalKey(Schema.String),
            shipping_address: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            shipping_carrier: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            shipping_date: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            shipping_documentation: Schema.optionalKey(Schema.String),
            shipping_tracking_number: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            uncategorized_file: Schema.optionalKey(Schema.String),
            uncategorized_text: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(20000)),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "dispute_evidence_params",
          description:
            "Evidence to upload, to respond to a dispute. Updating any field in the hash will submit all fields in the hash for review. The combined character count of all fields is limited to 150,000.",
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
      intended_submission_method: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("manual"),
          Schema.Literal("prefer_manual"),
          Schema.Literal("prefer_smart_disputes"),
          Schema.Literal("smart_disputes"),
        ]).annotate({
          description: "Intended submission method for the dispute.",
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
      submit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether to immediately submit evidence to the bank. If `false`, evidence is staged on the dispute. Staged evidence is visible in the API and Dashboard, and can be submitted to the bank by making another request with this attribute set to `true` (the default).",
        }),
      ),
      charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostChargesChargeDisputeInput =
  typeof PostChargesChargeDisputeInput.Type;
export const PostChargesChargeDisputeCloseInput =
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
      charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostChargesChargeDisputeCloseInput =
  typeof PostChargesChargeDisputeCloseInput.Type;
export const PostChargesChargeRefundInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A positive integer in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) representing how much of this charge to refund. Can refund only up to the remaining, unrefunded amount of the charge.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      instructions_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For payment methods without native refund support (e.g., Konbini, PromptPay), use this email from the customer to receive refund instructions.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(800)),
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
      payment_intent: Schema.optionalKey(
        Schema.String.annotate({
          description: "The identifier of the PaymentIntent to refund.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("duplicate"),
          Schema.Literal("fraudulent"),
          Schema.Literal("requested_by_customer"),
        ]).annotate({
          description:
            "String indicating the reason for the refund. If set, possible values are `duplicate`, `fraudulent`, and `requested_by_customer`. If you believe the charge to be fraudulent, specifying `fraudulent` as the reason will add the associated card and email to your [block lists](https://docs.stripe.com/radar/lists), and will also help us improve our fraud detection algorithms.",
        }),
      ),
      refund_application_fee: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.",
        }),
      ),
      reverse_transfer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount).<br><br>A transfer can be reversed only by the application that created the charge.",
        }),
      ),
      charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostChargesChargeRefundInput =
  typeof PostChargesChargeRefundInput.Type;
export const GetChargesChargeRefundsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      charge: Schema.String,
      ending_before: Schema.optionalKey(Schema.String),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(Schema.String),
    }),
);
export type GetChargesChargeRefundsInput =
  typeof GetChargesChargeRefundsInput.Type;
export const PostChargesChargeRefundsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      currency: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          format: "currency",
        }),
      ),
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description: "Customer whose customer balance to refund from.",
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
      instructions_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For payment methods without native refund support (e.g., Konbini, PromptPay), use this email from the customer to receive refund instructions.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(800)),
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
      origin: Schema.optionalKey(
        Schema.Literal("customer_balance").annotate({
          description: "Origin of the refund",
        }),
      ),
      payment_intent: Schema.optionalKey(
        Schema.String.annotate({
          description: "The identifier of the PaymentIntent to refund.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      reason: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("duplicate"),
          Schema.Literal("fraudulent"),
          Schema.Literal("requested_by_customer"),
        ]).annotate({
          description:
            "String indicating the reason for the refund. If set, possible values are `duplicate`, `fraudulent`, and `requested_by_customer`. If you believe the charge to be fraudulent, specifying `fraudulent` as the reason will add the associated card and email to your [block lists](https://docs.stripe.com/radar/lists), and will also help us improve our fraud detection algorithms.",
        }),
      ),
      refund_application_fee: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the application fee should be refunded when refunding this charge. If a full charge refund is given, the full application fee will be refunded. Otherwise, the application fee will be refunded in an amount proportional to the amount of the charge refunded. An application fee can be refunded only by the application that created the charge.",
        }),
      ),
      reverse_transfer: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the transfer should be reversed when refunding this charge. The transfer will be reversed proportionally to the amount being refunded (either the entire or partial amount).<br><br>A transfer can be reversed only by the application that created the charge.",
        }),
      ),
      charge: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostChargesChargeRefundsInput =
  typeof PostChargesChargeRefundsInput.Type;
export const GetChargesChargeRefundsRefundInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      charge: Schema.String,
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      refund: Schema.String,
    }),
  );
export type GetChargesChargeRefundsRefundInput =
  typeof GetChargesChargeRefundsRefundInput.Type;
export const PostChargesChargeRefundsRefundInput =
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
      metadata: Schema.optionalKey(
        Schema.Union([
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ),
          Schema.Literal(""),
        ]),
      ),
      charge: Schema.String,
      refund: Schema.String,
    }),
  );
export type PostChargesChargeRefundsRefundInput =
  typeof PostChargesChargeRefundsRefundInput.Type;
export const GetChargesChargeRefundsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Striperefund).annotate({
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
    ).annotate({ title: "RefundList", description: "" }),
);
export type GetChargesChargeRefundsOutput =
  typeof GetChargesChargeRefundsOutput.Type;
export const PostChargesChargeRefundsOutput = /* @__PURE__ */ initializeSchema(
  () => Striperefund,
);
export type PostChargesChargeRefundsOutput =
  typeof PostChargesChargeRefundsOutput.Type;
export const GetChargesChargeRefundsRefundOutput =
  PostChargesChargeRefundsOutput;
export type GetChargesChargeRefundsRefundOutput =
  typeof GetChargesChargeRefundsRefundOutput.Type;
export const PostChargesChargeRefundsRefundOutput =
  PostChargesChargeRefundsOutput;
export type PostChargesChargeRefundsRefundOutput =
  typeof PostChargesChargeRefundsRefundOutput.Type;
export const GetChargesChargeDisputeOutput = /* @__PURE__ */ initializeSchema(
  () => Stripedispute,
);
export type GetChargesChargeDisputeOutput =
  typeof GetChargesChargeDisputeOutput.Type;
export const PostChargesChargeDisputeOutput = GetChargesChargeDisputeOutput;
export type PostChargesChargeDisputeOutput =
  typeof PostChargesChargeDisputeOutput.Type;
export const PostChargesChargeDisputeCloseOutput =
  GetChargesChargeDisputeOutput;
export type PostChargesChargeDisputeCloseOutput =
  typeof PostChargesChargeDisputeCloseOutput.Type;
export const GetChargesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecharge),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_9),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "ChargeList", description: "" }),
);
export type GetChargesOutput = typeof GetChargesOutput.Type;
export const PostChargesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripecharge,
);
export type PostChargesOutput = typeof PostChargesOutput.Type;
export const GetChargesSearchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripecharge),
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
export type GetChargesSearchOutput = typeof GetChargesSearchOutput.Type;
export const GetChargesChargeOutput = PostChargesOutput;
export type GetChargesChargeOutput = typeof GetChargesChargeOutput.Type;
export const PostChargesChargeOutput = PostChargesOutput;
export type PostChargesChargeOutput = typeof PostChargesChargeOutput.Type;
export const PostChargesChargeCaptureOutput = PostChargesOutput;
export type PostChargesChargeCaptureOutput =
  typeof PostChargesChargeCaptureOutput.Type;
export const PostChargesChargeRefundOutput = PostChargesOutput;
export type PostChargesChargeRefundOutput =
  typeof PostChargesChargeRefundOutput.Type;
export const GetChargesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetChargesError = typeof GetChargesError.Type;
export const PostChargesError = GetChargesError;
export type PostChargesError = typeof PostChargesError.Type;
export const GetChargesSearchError = GetChargesError;
export type GetChargesSearchError = typeof GetChargesSearchError.Type;
export const GetChargesChargeError = GetChargesError;
export type GetChargesChargeError = typeof GetChargesChargeError.Type;
export const PostChargesChargeError = GetChargesError;
export type PostChargesChargeError = typeof PostChargesChargeError.Type;
export const PostChargesChargeCaptureError = GetChargesError;
export type PostChargesChargeCaptureError =
  typeof PostChargesChargeCaptureError.Type;
export const GetChargesChargeDisputeError = GetChargesError;
export type GetChargesChargeDisputeError =
  typeof GetChargesChargeDisputeError.Type;
export const PostChargesChargeDisputeError = GetChargesError;
export type PostChargesChargeDisputeError =
  typeof PostChargesChargeDisputeError.Type;
export const PostChargesChargeDisputeCloseError = GetChargesError;
export type PostChargesChargeDisputeCloseError =
  typeof PostChargesChargeDisputeCloseError.Type;
export const PostChargesChargeRefundError = GetChargesError;
export type PostChargesChargeRefundError =
  typeof PostChargesChargeRefundError.Type;
export const GetChargesChargeRefundsError = GetChargesError;
export type GetChargesChargeRefundsError =
  typeof GetChargesChargeRefundsError.Type;
export const PostChargesChargeRefundsError = GetChargesError;
export type PostChargesChargeRefundsError =
  typeof PostChargesChargeRefundsError.Type;
export const GetChargesChargeRefundsRefundError = GetChargesError;
export type GetChargesChargeRefundsRefundError =
  typeof GetChargesChargeRefundsRefundError.Type;
export const PostChargesChargeRefundsRefundError = GetChargesError;
export type PostChargesChargeRefundsRefundError =
  typeof PostChargesChargeRefundsRefundError.Type;

/**
 * The GetChargesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesOperation: StripeOperation & {
  readonly input: typeof GetChargesInput;
  readonly output: typeof GetChargesOutput;
  readonly error: typeof GetChargesError;
} = {
  name: "GetCharges",
  method: "GET",
  path: "/v1/charges",
  pathParameters: [],
  queryParameters: [
    "created",
    "customer",
    "ending_before",
    "expand",
    "limit",
    "payment_intent",
    "starting_after",
    "transfer_group",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesInput,
  output: GetChargesOutput,
  error: GetChargesError,
};
/**
 * The PostChargesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesOperation: StripeOperation & {
  readonly input: typeof PostChargesInput;
  readonly output: typeof PostChargesOutput;
  readonly error: typeof PostChargesError;
} = {
  name: "PostCharges",
  method: "POST",
  path: "/v1/charges",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesInput,
  output: PostChargesOutput,
  error: PostChargesError,
};
/**
 * The GetChargesSearchOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesSearchOperation: StripeOperation & {
  readonly input: typeof GetChargesSearchInput;
  readonly output: typeof GetChargesSearchOutput;
  readonly error: typeof GetChargesSearchError;
} = {
  name: "GetChargesSearch",
  method: "GET",
  path: "/v1/charges/search",
  pathParameters: [],
  queryParameters: ["expand", "limit", "page", "query"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesSearchInput,
  output: GetChargesSearchOutput,
  error: GetChargesSearchError,
};
/**
 * The GetChargesChargeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesChargeOperation: StripeOperation & {
  readonly input: typeof GetChargesChargeInput;
  readonly output: typeof GetChargesChargeOutput;
  readonly error: typeof GetChargesChargeError;
} = {
  name: "GetChargesCharge",
  method: "GET",
  path: "/v1/charges/{charge}",
  pathParameters: ["charge"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesChargeInput,
  output: GetChargesChargeOutput,
  error: GetChargesChargeError,
};
/**
 * The PostChargesChargeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeInput;
  readonly output: typeof PostChargesChargeOutput;
  readonly error: typeof PostChargesChargeError;
} = {
  name: "PostChargesCharge",
  method: "POST",
  path: "/v1/charges/{charge}",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeInput,
  output: PostChargesChargeOutput,
  error: PostChargesChargeError,
};
/**
 * The PostChargesChargeCaptureOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeCaptureOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeCaptureInput;
  readonly output: typeof PostChargesChargeCaptureOutput;
  readonly error: typeof PostChargesChargeCaptureError;
} = {
  name: "PostChargesChargeCapture",
  method: "POST",
  path: "/v1/charges/{charge}/capture",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeCaptureInput,
  output: PostChargesChargeCaptureOutput,
  error: PostChargesChargeCaptureError,
};
/**
 * The GetChargesChargeDisputeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesChargeDisputeOperation: StripeOperation & {
  readonly input: typeof GetChargesChargeDisputeInput;
  readonly output: typeof GetChargesChargeDisputeOutput;
  readonly error: typeof GetChargesChargeDisputeError;
} = {
  name: "GetChargesChargeDispute",
  method: "GET",
  path: "/v1/charges/{charge}/dispute",
  pathParameters: ["charge"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesChargeDisputeInput,
  output: GetChargesChargeDisputeOutput,
  error: GetChargesChargeDisputeError,
};
/**
 * The PostChargesChargeDisputeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeDisputeOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeDisputeInput;
  readonly output: typeof PostChargesChargeDisputeOutput;
  readonly error: typeof PostChargesChargeDisputeError;
} = {
  name: "PostChargesChargeDispute",
  method: "POST",
  path: "/v1/charges/{charge}/dispute",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeDisputeInput,
  output: PostChargesChargeDisputeOutput,
  error: PostChargesChargeDisputeError,
};
/**
 * The PostChargesChargeDisputeCloseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeDisputeCloseOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeDisputeCloseInput;
  readonly output: typeof PostChargesChargeDisputeCloseOutput;
  readonly error: typeof PostChargesChargeDisputeCloseError;
} = {
  name: "PostChargesChargeDisputeClose",
  method: "POST",
  path: "/v1/charges/{charge}/dispute/close",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeDisputeCloseInput,
  output: PostChargesChargeDisputeCloseOutput,
  error: PostChargesChargeDisputeCloseError,
};
/**
 * The PostChargesChargeRefundOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeRefundOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeRefundInput;
  readonly output: typeof PostChargesChargeRefundOutput;
  readonly error: typeof PostChargesChargeRefundError;
} = {
  name: "PostChargesChargeRefund",
  method: "POST",
  path: "/v1/charges/{charge}/refund",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeRefundInput,
  output: PostChargesChargeRefundOutput,
  error: PostChargesChargeRefundError,
};
/**
 * The GetChargesChargeRefundsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesChargeRefundsOperation: StripeOperation & {
  readonly input: typeof GetChargesChargeRefundsInput;
  readonly output: typeof GetChargesChargeRefundsOutput;
  readonly error: typeof GetChargesChargeRefundsError;
} = {
  name: "GetChargesChargeRefunds",
  method: "GET",
  path: "/v1/charges/{charge}/refunds",
  pathParameters: ["charge"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesChargeRefundsInput,
  output: GetChargesChargeRefundsOutput,
  error: GetChargesChargeRefundsError,
};
/**
 * The PostChargesChargeRefundsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeRefundsOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeRefundsInput;
  readonly output: typeof PostChargesChargeRefundsOutput;
  readonly error: typeof PostChargesChargeRefundsError;
} = {
  name: "PostChargesChargeRefunds",
  method: "POST",
  path: "/v1/charges/{charge}/refunds",
  pathParameters: ["charge"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeRefundsInput,
  output: PostChargesChargeRefundsOutput,
  error: PostChargesChargeRefundsError,
};
/**
 * The GetChargesChargeRefundsRefundOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetChargesChargeRefundsRefundOperation: StripeOperation & {
  readonly input: typeof GetChargesChargeRefundsRefundInput;
  readonly output: typeof GetChargesChargeRefundsRefundOutput;
  readonly error: typeof GetChargesChargeRefundsRefundError;
} = {
  name: "GetChargesChargeRefundsRefund",
  method: "GET",
  path: "/v1/charges/{charge}/refunds/{refund}",
  pathParameters: ["charge", "refund"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetChargesChargeRefundsRefundInput,
  output: GetChargesChargeRefundsRefundOutput,
  error: GetChargesChargeRefundsRefundError,
};
/**
 * The PostChargesChargeRefundsRefundOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostChargesChargeRefundsRefundOperation: StripeOperation & {
  readonly input: typeof PostChargesChargeRefundsRefundInput;
  readonly output: typeof PostChargesChargeRefundsRefundOutput;
  readonly error: typeof PostChargesChargeRefundsRefundError;
} = {
  name: "PostChargesChargeRefundsRefund",
  method: "POST",
  path: "/v1/charges/{charge}/refunds/{refund}",
  pathParameters: ["charge", "refund"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostChargesChargeRefundsRefundInput,
  output: PostChargesChargeRefundsRefundOutput,
  error: PostChargesChargeRefundsRefundError,
};
/**
 * The makeChargesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeChargesClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetCharges function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetCharges = Effect.fn("charges.GetCharges")(function* (
    input: GetChargesInput,
  ) {
    const response: GetChargesOutput = yield* client.invoke(
      GetChargesOperation,
      input,
    );
    return response;
  });
  /**
   * The PostCharges function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostCharges = Effect.fn("charges.PostCharges")(function* (
    input: PostChargesInput,
  ) {
    const response: PostChargesOutput = yield* client.invoke(
      PostChargesOperation,
      input,
    );
    return response;
  });
  /**
   * The GetChargesSearch function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetChargesSearch = Effect.fn("charges.GetChargesSearch")(function* (
    input: GetChargesSearchInput,
  ) {
    const response: GetChargesSearchOutput = yield* client.invoke(
      GetChargesSearchOperation,
      input,
    );
    return response;
  });
  /**
   * The GetChargesCharge function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetChargesCharge = Effect.fn("charges.GetChargesCharge")(function* (
    input: GetChargesChargeInput,
  ) {
    const response: GetChargesChargeOutput = yield* client.invoke(
      GetChargesChargeOperation,
      input,
    );
    return response;
  });
  /**
   * The PostChargesCharge function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesCharge = Effect.fn("charges.PostChargesCharge")(function* (
    input: PostChargesChargeInput,
  ) {
    const response: PostChargesChargeOutput = yield* client.invoke(
      PostChargesChargeOperation,
      input,
    );
    return response;
  });
  /**
   * The PostChargesChargeCapture function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeCapture = Effect.fn(
    "charges.PostChargesChargeCapture",
  )(function* (input: PostChargesChargeCaptureInput) {
    const response: PostChargesChargeCaptureOutput = yield* client.invoke(
      PostChargesChargeCaptureOperation,
      input,
    );
    return response;
  });
  /**
   * The GetChargesChargeDispute function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetChargesChargeDispute = Effect.fn("charges.GetChargesChargeDispute")(
    function* (input: GetChargesChargeDisputeInput) {
      const response: GetChargesChargeDisputeOutput = yield* client.invoke(
        GetChargesChargeDisputeOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostChargesChargeDispute function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeDispute = Effect.fn(
    "charges.PostChargesChargeDispute",
  )(function* (input: PostChargesChargeDisputeInput) {
    const response: PostChargesChargeDisputeOutput = yield* client.invoke(
      PostChargesChargeDisputeOperation,
      input,
    );
    return response;
  });
  /**
   * The PostChargesChargeDisputeClose function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeDisputeClose = Effect.fn(
    "charges.PostChargesChargeDisputeClose",
  )(function* (input: PostChargesChargeDisputeCloseInput) {
    const response: PostChargesChargeDisputeCloseOutput = yield* client.invoke(
      PostChargesChargeDisputeCloseOperation,
      input,
    );
    return response;
  });
  /**
   * The PostChargesChargeRefund function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeRefund = Effect.fn("charges.PostChargesChargeRefund")(
    function* (input: PostChargesChargeRefundInput) {
      const response: PostChargesChargeRefundOutput = yield* client.invoke(
        PostChargesChargeRefundOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetChargesChargeRefunds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetChargesChargeRefunds = Effect.fn("charges.GetChargesChargeRefunds")(
    function* (input: GetChargesChargeRefundsInput) {
      const response: GetChargesChargeRefundsOutput = yield* client.invoke(
        GetChargesChargeRefundsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostChargesChargeRefunds function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeRefunds = Effect.fn(
    "charges.PostChargesChargeRefunds",
  )(function* (input: PostChargesChargeRefundsInput) {
    const response: PostChargesChargeRefundsOutput = yield* client.invoke(
      PostChargesChargeRefundsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetChargesChargeRefundsRefund function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetChargesChargeRefundsRefund = Effect.fn(
    "charges.GetChargesChargeRefundsRefund",
  )(function* (input: GetChargesChargeRefundsRefundInput) {
    const response: GetChargesChargeRefundsRefundOutput = yield* client.invoke(
      GetChargesChargeRefundsRefundOperation,
      input,
    );
    return response;
  });
  /**
   * The PostChargesChargeRefundsRefund function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostChargesChargeRefundsRefund = Effect.fn(
    "charges.PostChargesChargeRefundsRefund",
  )(function* (input: PostChargesChargeRefundsRefundInput) {
    const response: PostChargesChargeRefundsRefundOutput = yield* client.invoke(
      PostChargesChargeRefundsRefundOperation,
      input,
    );
    return response;
  });
  return {
    GetCharges,
    PostCharges,
    GetChargesSearch,
    GetChargesCharge,
    PostChargesCharge,
    PostChargesChargeCapture,
    GetChargesChargeDispute,
    PostChargesChargeDispute,
    PostChargesChargeDisputeClose,
    PostChargesChargeRefund,
    GetChargesChargeRefunds,
    PostChargesChargeRefunds,
    GetChargesChargeRefundsRefund,
    PostChargesChargeRefundsRefund,
  };
});
