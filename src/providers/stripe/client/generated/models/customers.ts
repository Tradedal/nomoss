// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripetax_id } from "./catalog.js";
import { Striperefund } from "./charges.js";
import {
  Stripeaddress,
  Stripecash_balance,
  Stripecheckout_session,
  Stripecredit_note,
  Stripediscount,
  Stripeoffline_acceptance,
  Stripeonline_acceptance,
  Stripeshipping,
  Stripetest_helpers_test_clock,
} from "./common.js";
import {
  Stripeinvoice,
  Stripeinvoice_setting_customer_setting,
} from "./invoices.js";
import { Stripepayment_intent } from "./paymentIntents.js";
import { Stripebank_account, Stripecard } from "./paymentSources.js";
import { Stripesource } from "./sources.js";
import { Stripesubscription } from "./subscriptions.js";
import { Stripebalance_transaction } from "./transfers.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripedeleted_customer = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      deleted: Schema.Literal(true).annotate({
        description: "Always true for a deleted object",
      }),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      object: Schema.Literal("customer").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    identifier: "Stripedeleted_customer",
    title: "DeletedCustomer",
    description: "",
  }),
);
export type Stripedeleted_customer = typeof Stripedeleted_customer.Type;
export const Stripecustomer_balance_customer_balance_settings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        reconciliation_mode: Schema.Union([
          Schema.Literal("automatic"),
          Schema.Literal("manual"),
        ]).annotate({
          description:
            "The configuration for how funds that land in the customer cash balance are reconciled.",
        }),
        using_merchant_default: Schema.Boolean.annotate({
          description:
            "A flag to indicate if reconciliation mode returned is the user's default or is specific to this customer cash balance",
        }),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      identifier: "Stripecustomer_balance_customer_balance_settings",
      title: "CustomerBalanceCustomerBalanceSettings",
      description: "",
    }),
  );
export type Stripecustomer_balance_customer_balance_settings =
  typeof Stripecustomer_balance_customer_balance_settings.Type;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        balance_transaction: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend(
            (): Schema.Codec<Stripebalance_transaction> =>
              Stripebalance_transaction,
          ),
        ]).annotate({
          description:
            "The [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) that corresponds to funds taken out of your Stripe balance.",
        }),
        linked_transaction: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend(
            (): Schema.Codec<Stripecustomer_cash_balance_transaction> =>
              Stripecustomer_cash_balance_transaction,
          ),
        ]).annotate({
          description:
            "The [Cash Balance Transaction](https://docs.stripe.com/api/cash_balance_transactions/object) that brought the customer balance negative, triggering the clawback of funds.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceAdjustedForOverdraft",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft =
  {
    readonly balance_transaction:
      | typeof Schema.String.Type
      | Stripebalance_transaction;
    readonly linked_transaction:
      | typeof Schema.String.Type
      | Stripecustomer_cash_balance_transaction;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payment_intent: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend(
            (): Schema.Codec<Stripepayment_intent> => Stripepayment_intent,
          ),
        ]).annotate({
          description:
            "The [Payment Intent](https://docs.stripe.com/api/payment_intents/object) that funds were applied to.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceAppliedToPaymentTransaction",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction =
  {
    readonly payment_intent: typeof Schema.String.Type | Stripepayment_intent;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_transferred_to_balance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        balance_transaction: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend(
            (): Schema.Codec<Stripebalance_transaction> =>
              Stripebalance_transaction,
          ),
        ]).annotate({
          description:
            "The [Balance Transaction](https://docs.stripe.com/api/balance_transactions/object) that corresponds to funds transferred to your Stripe balance.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_transferred_to_balance",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceTransferredToBalance",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_transferred_to_balance =
  {
    readonly balance_transaction:
      | typeof Schema.String.Type
      | Stripebalance_transaction;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        payment_intent: Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend(
            (): Schema.Codec<Stripepayment_intent> => Stripepayment_intent,
          ),
        ]).annotate({
          description:
            "The [Payment Intent](https://docs.stripe.com/api/payment_intents/object) that funds were unapplied from.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceUnappliedFromPaymentTransaction",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction =
  {
    readonly payment_intent: typeof Schema.String.Type | Stripepayment_intent;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_tax_location = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        country: Schema.String.annotate({
          description: "The identified tax country of the customer.",
        }).check(Schema.isMaxCodePoints(5000)),
        source: Schema.Union([
          Schema.Literal("billing_address"),
          Schema.Literal("ip_address"),
          Schema.Literal("payment_method"),
          Schema.Literal("shipping_destination"),
        ]).annotate({
          description: "The data source used to infer the customer's location.",
        }),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The identified tax state, county, province, or region of the customer.",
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
      identifier: "Stripecustomer_tax_location",
      title: "CustomerTaxLocation",
      description: "",
    }),
);
export type Stripecustomer_tax_location =
  typeof Stripecustomer_tax_location.Type;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        bic: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The BIC of the bank of the sender of the funding.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        iban_last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The last 4 digits of the IBAN of the sender of the funding.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sender_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The full name of the sender, as supplied by the sending bank.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceEuBankTransfer",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer =
  typeof Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer.Type;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        account_number_last4: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The last 4 digits of the account number of the sender of the funding.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sender_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The full name of the sender, as supplied by the sending bank.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sort_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The sort code of the bank of the sender of the funding",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceGbBankTransfer",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer =
  typeof Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer.Type;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        sender_bank: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: "The name of the bank of the sender of the funding.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sender_branch: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The name of the bank branch of the sender of the funding.",
            }).check(Schema.isMaxCodePoints(5000)),
            Schema.Null,
          ]),
        ),
        sender_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The full name of the sender, as supplied by the sending bank.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceJpBankTransfer",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer =
  typeof Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer.Type;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        network: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("ach"),
            Schema.Literal("domestic_wire_us"),
            Schema.Literal("fednow"),
            Schema.Literal("rtp"),
            Schema.Literal("swift"),
          ]).annotate({
            description: "The banking network used for this funding.",
          }),
        ),
        sender_name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description:
                "The full name of the sender, as supplied by the sending bank.",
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
        "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer",
      title:
        "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransferResourceUsBankTransfer",
      description: "",
    }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer =
  typeof Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer.Type;
export const Stripecustomer_tax: Schema.Codec<Stripecustomer_tax> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_tax> =>
      Schema.StructWithRest(
        Schema.Struct({
          automatic_tax: Schema.Union([
            Schema.Literal("failed"),
            Schema.Literal("not_collecting"),
            Schema.Literal("supported"),
            Schema.Literal("unrecognized_location"),
          ]).annotate({
            description:
              "Surfaces if automatic tax computation is possible given the current customer location information.",
          }),
          ip_address: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "A recent IP address of the customer used for tax reporting and tax location inference.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          location: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecustomer_tax_location]).annotate({
                description: "The identified tax location of the customer.",
              }),
              Schema.Null,
            ]),
          ),
          provider: Schema.Union([
            Schema.Literal("anrok"),
            Schema.Literal("avalara"),
            Schema.Literal("sphere"),
            Schema.Literal("stripe"),
          ]).annotate({
            description:
              "The tax calculation provider used for location resolution. Defaults to `stripe` when not using a [third-party provider](/tax/third-party-apps).",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecustomer_tax",
        title: "CustomerTax",
        description: "",
      }),
  );
export type Stripecustomer_tax = {
  readonly automatic_tax:
    | "failed"
    | "not_collecting"
    | "supported"
    | "unrecognized_location";
  readonly ip_address?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly location?: Stripecustomer_tax_location | typeof Schema.Null.Type;
  readonly provider: "anrok" | "avalara" | "sphere" | "stripe";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer: Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer> =>
      Schema.StructWithRest(
        Schema.Struct({
          eu_bank_transfer: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer,
          ),
          gb_bank_transfer: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer,
          ),
          jp_bank_transfer: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer,
          ),
          reference: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The user-supplied reference field on the bank transfer.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          type: Schema.Union([
            Schema.Literal("eu_bank_transfer"),
            Schema.Literal("gb_bank_transfer"),
            Schema.Literal("jp_bank_transfer"),
            Schema.Literal("mx_bank_transfer"),
            Schema.Literal("us_bank_transfer"),
          ]).annotate({
            description:
              "The funding method type used to fund the customer balance. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.",
          }),
          us_bank_transfer: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer,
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
          "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer",
        title:
          "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransactionResourceBankTransfer",
        description: "",
      }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer =
  {
    readonly eu_bank_transfer?: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_eu_bank_transfer;
    readonly gb_bank_transfer?: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_gb_bank_transfer;
    readonly jp_bank_transfer?: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_jp_bank_transfer;
    readonly reference?: typeof Schema.String.Type | typeof Schema.Null.Type;
    readonly type:
      | "eu_bank_transfer"
      | "gb_bank_transfer"
      | "jp_bank_transfer"
      | "mx_bank_transfer"
      | "us_bank_transfer";
    readonly us_bank_transfer?: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer_resource_us_bank_transfer;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_acceptance: Schema.Codec<Stripecustomer_acceptance> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_acceptance> =>
      Schema.StructWithRest(
        Schema.Struct({
          accepted_at: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description: "The time that the customer accepts the mandate.",
                format: "unix-time",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          offline: Schema.optionalKey(Stripeoffline_acceptance),
          online: Schema.optionalKey(Stripeonline_acceptance),
          type: Schema.Union([
            Schema.Literal("offline"),
            Schema.Literal("online"),
          ]).annotate({
            description:
              "The mandate includes the type of customer acceptance information, such as: `online` or `offline`.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecustomer_acceptance",
        title: "customer_acceptance",
        description: "",
      }),
  );
export type Stripecustomer_acceptance = {
  readonly accepted_at?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly offline?: Stripeoffline_acceptance;
  readonly online?: Stripeonline_acceptance;
  readonly type: "offline" | "online";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction: Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          bank_transfer:
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer,
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier:
          "Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction",
        title:
          "CustomerBalanceResourceCashBalanceTransactionResourceFundedTransaction",
        description: "",
      }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction =
  {
    readonly bank_transfer: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction_resource_bank_transfer;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction: Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          refund: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Striperefund,
          ]).annotate({
            description:
              "The [Refund](https://docs.stripe.com/api/refunds/object) that moved these funds into the customer's cash balance.",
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
          "Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction",
        title:
          "CustomerBalanceResourceCashBalanceTransactionResourceRefundedFromPaymentTransaction",
        description: "",
      }),
  );
export type Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction =
  {
    readonly refund: typeof Schema.String.Type | Striperefund;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_cash_balance_transaction: Schema.Codec<Stripecustomer_cash_balance_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_cash_balance_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          adjusted_for_overdraft: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft,
          ),
          applied_to_payment: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction,
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
          }).check(Schema.isMaxCodePoints(5000)),
          customer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripecustomer> => Stripecustomer),
          ]).annotate({
            description:
              "The customer whose available cash balance changed as a result of this transaction.",
          }),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of an Account representing a customer whose available cash balance changed as a result of this transaction.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          ending_balance: Schema.Number.annotate({
            description:
              "The total available cash balance for the specified currency after this transaction was applied. Represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).",
          }).check(Schema.isInt()),
          funded: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction,
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          net_amount: Schema.Number.annotate({
            description:
              "The amount by which the cash balance changed, represented in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). A positive value represents funds being added to the cash balance, a negative value represents funds being removed from the cash balance.",
          }).check(Schema.isInt()),
          object: Schema.Literal("customer_cash_balance_transaction").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          refunded_from_payment: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction,
          ),
          transferred_to_balance: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_transferred_to_balance,
          ),
          type: Schema.Union([
            Schema.Literal("adjusted_for_overdraft"),
            Schema.Literal("applied_to_payment"),
            Schema.Literal("funded"),
            Schema.Literal("funding_reversed"),
            Schema.Literal("refunded_from_payment"),
            Schema.Literal("return_canceled"),
            Schema.Literal("return_initiated"),
            Schema.Literal("transferred_to_balance"),
            Schema.Literal("unapplied_from_payment"),
          ]).annotate({
            description:
              "The type of the cash balance transaction. New types may be added in future. See [Customer Balance](https://docs.stripe.com/payments/customer-balance#types) to learn more about these types.",
          }),
          unapplied_from_payment: Schema.optionalKey(
            Stripecustomer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction,
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecustomer_cash_balance_transaction",
        title: "Cash Balance Transaction",
        description:
          "Customers with certain payments enabled have a cash balance, representing funds that were paid\nby the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions\nrepresent when funds are moved into or out of this balance. This includes funding by the customer, allocation\nto payments, and refunds to the customer.",
      }),
  );
export type Stripecustomer_cash_balance_transaction = {
  readonly adjusted_for_overdraft?: Stripecustomer_balance_resource_cash_balance_transaction_resource_adjusted_for_overdraft;
  readonly applied_to_payment?: Stripecustomer_balance_resource_cash_balance_transaction_resource_applied_to_payment_transaction;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly customer: typeof Schema.String.Type | Stripecustomer;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly ending_balance: typeof Schema.Number.Type;
  readonly funded?: Stripecustomer_balance_resource_cash_balance_transaction_resource_funded_transaction;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly net_amount: typeof Schema.Number.Type;
  readonly object: "customer_cash_balance_transaction";
  readonly refunded_from_payment?: Stripecustomer_balance_resource_cash_balance_transaction_resource_refunded_from_payment_transaction;
  readonly transferred_to_balance?: Stripecustomer_balance_resource_cash_balance_transaction_resource_transferred_to_balance;
  readonly type:
    | "adjusted_for_overdraft"
    | "applied_to_payment"
    | "funded"
    | "funding_reversed"
    | "refunded_from_payment"
    | "return_canceled"
    | "return_initiated"
    | "transferred_to_balance"
    | "unapplied_from_payment";
  readonly unapplied_from_payment?: Stripecustomer_balance_resource_cash_balance_transaction_resource_unapplied_from_payment_transaction;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer: Schema.Codec<Stripecustomer> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer> =>
      Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeaddress, Schema.Null]).annotate({
                description: "The customer's billing address.",
              }),
              Schema.Null,
            ]),
          ),
          balance: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Stripe hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see [invoice_credit_balance](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance).",
            }).check(Schema.isInt()),
          ),
          business_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The customer's business name.",
            }).check(Schema.isMaxCodePoints(150)),
          ),
          cash_balance: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripecash_balance, Schema.Null]).annotate({
                description:
                  'The current funds being held by Stripe on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The `settings[reconciliation_mode]` field describes if these funds apply to these payment intents manually or automatically.',
              }),
              Schema.Null,
            ]),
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
                  "Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) the customer can be charged in for recurring billing purposes.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.",
              }).check(Schema.isMaxCodePoints(5000)),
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
                Schema.Null,
              ]).annotate({
                description:
                  "ID of the default payment source for the customer.\n\nIf you use payment methods created through the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) field instead.",
              }),
              Schema.Null,
            ]),
          ),
          delinquent: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  "Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the `invoice.due_date` will set this field to `true`.\n\nIf an invoice becomes uncollectible by [dunning](https://docs.stripe.com/billing/automatic-collection), `delinquent` doesn't reset to `false`.\n\nIf you care whether the customer has paid their most recent subscription invoice, use `subscription.status` instead. Paying or marking uncollectible any customer invoice regardless of whether it is the latest invoice for a subscription will always set this field to `false`.",
              }),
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
          discount: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripediscount, Schema.Null]).annotate({
                description:
                  "Describes the current discount active on the customer, if there is one.",
              }),
              Schema.Null,
            ]),
          ),
          email: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The customer's email address.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          individual_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "The customer's individual name.",
            }).check(Schema.isMaxCodePoints(150)),
          ),
          invoice_credit_balance: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(Schema.isInt()),
            ).annotate({
              description:
                "The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. These balances don't apply to unpaid invoices. They solely track amounts that Stripe hasn't successfully applied to any invoice. Stripe only applies a balance in a specific currency to an invoice after that invoice (which is in the same currency) finalizes.",
            }),
          ),
          invoice_prefix: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The prefix for the customer used to generate unique invoice numbers.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          invoice_settings: Schema.optionalKey(
            Stripeinvoice_setting_customer_setting,
          ),
          livemode: Schema.Boolean.annotate({
            description:
              "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
          }),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(Schema.isMaxCodePoints(500)),
            ).annotate({
              description:
                "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The customer's full name or business name.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          next_invoice_sequence: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.",
            }).check(Schema.isInt()),
          ),
          object: Schema.Literal("customer").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          phone: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: "The customer's phone number.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          preferred_locales: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isMaxCodePoints(5000)),
              ).annotate({
                description:
                  "The customer's preferred locales (languages), ordered by preference.",
              }),
              Schema.Null,
            ]),
          ),
          shipping: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripeshipping, Schema.Null]).annotate({
                description:
                  "Mailing and shipping address for the customer. Appears on invoices emailed to this customer.",
              }),
              Schema.Null,
            ]),
          ),
          sources: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(
                  Schema.Union([
                    Schema.suspend(
                      (): Schema.Codec<Stripebank_account> =>
                        Stripebank_account,
                    ),
                    Stripecard,
                    Stripesource,
                  ]).annotate({ title: "Polymorphic" }),
                ).annotate({ description: "Details about each object." }),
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
              title: "ApmsSourcesSourceList",
              description: "The customer's payment sources, if any.",
            }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                data: Schema.Array(Stripesubscription).annotate({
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
              title: "SubscriptionList",
              description: "The customer's current subscriptions, if any.",
            }),
          ),
          tax: Schema.optionalKey(Stripecustomer_tax),
          tax_exempt: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Literal("exempt"),
                Schema.Literal("none"),
                Schema.Literal("reverse"),
              ]).annotate({
                description:
                  'Describes the customer\'s tax exemption status, which is `none`, `exempt`, or `reverse`. When set to `reverse`, invoice and receipt PDFs include the following text: **"Reverse charge"**.',
              }),
              Schema.Null,
            ]),
          ),
          tax_ids: Schema.optionalKey(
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
            ).annotate({
              title: "TaxIDsList",
              description: "The customer's tax IDs.",
            }),
          ),
          test_clock: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripetest_helpers_test_clock,
                Schema.Null,
              ]).annotate({
                description:
                  "ID of the test clock that this customer belongs to.",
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
        identifier: "Stripecustomer",
        title: "Customer",
        description:
          "This object represents a customer of your business. Use it to [create recurring charges](https://docs.stripe.com/invoicing/customer), [save payment](https://docs.stripe.com/payments/save-during-payment) and contact information,\nand track payments that belong to the same customer.",
      }),
  );
export type Stripecustomer = {
  readonly address?:
    | (Stripeaddress | typeof Schema.Null.Type)
    | typeof Schema.Null.Type;
  readonly balance?: typeof Schema.Number.Type;
  readonly business_name?: typeof Schema.String.Type;
  readonly cash_balance?:
    | (Stripecash_balance | typeof Schema.Null.Type)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly default_source?:
    | (
        | typeof Schema.String.Type
        | Stripebank_account
        | Stripecard
        | Stripesource
        | typeof Schema.Null.Type
      )
    | typeof Schema.Null.Type;
  readonly delinquent?: typeof Schema.Boolean.Type | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly discount?:
    | (Stripediscount | typeof Schema.Null.Type)
    | typeof Schema.Null.Type;
  readonly email?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly individual_name?: typeof Schema.String.Type;
  readonly invoice_credit_balance?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.Number.Type>
  >;
  readonly invoice_prefix?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly invoice_settings?: Stripeinvoice_setting_customer_setting;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly name?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly next_invoice_sequence?: typeof Schema.Number.Type;
  readonly object: "customer";
  readonly phone?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly preferred_locales?:
    | ReadonlyArray<typeof Schema.String.Type>
    | typeof Schema.Null.Type;
  readonly shipping?:
    | (Stripeshipping | typeof Schema.Null.Type)
    | typeof Schema.Null.Type;
  readonly sources?: {
    readonly data: ReadonlyArray<
      Stripebank_account | Stripecard | Stripesource
    >;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly subscriptions?: {
    readonly data: ReadonlyArray<Stripesubscription>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly tax?: Stripecustomer_tax;
  readonly tax_exempt?:
    | ("exempt" | "none" | "reverse")
    | typeof Schema.Null.Type;
  readonly tax_ids?: {
    readonly data: ReadonlyArray<Stripetax_id>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly test_clock?:
    | (
        | typeof Schema.String.Type
        | Stripetest_helpers_test_clock
        | typeof Schema.Null.Type
      )
    | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripecustomer_balance_transaction: Schema.Codec<Stripecustomer_balance_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripecustomer_balance_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The amount of the transaction. A negative value is a credit for the customer's balance, and a positive value is a debit to the customer's `balance`.",
          }).check(Schema.isInt()),
          checkout_session: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Stripecheckout_session,
              ]).annotate({
                description:
                  "The ID of the checkout session (if any) that created the transaction.",
              }),
              Schema.Null,
            ]),
          ),
          created: Schema.Number.annotate({
            description:
              "Time at which the object was created. Measured in seconds since the Unix epoch.",
            format: "unix-time",
          }).check(Schema.isInt()),
          credit_note: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripecredit_note> => Stripecredit_note,
                ),
              ]).annotate({
                description:
                  "The ID of the credit note (if any) related to the transaction.",
              }),
              Schema.Null,
            ]),
          ),
          currency: Schema.String.annotate({
            description:
              "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
            format: "currency",
          }),
          customer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripecustomer,
          ]).annotate({
            description: "The ID of the customer the transaction belongs to.",
          }),
          customer_account: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "The ID of an Account representing a customer that the transaction belongs to.",
              }).check(Schema.isMaxCodePoints(5000)),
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
          ending_balance: Schema.Number.annotate({
            description:
              "The customer's `balance` after the transaction was applied. A negative value decreases the amount due on the customer's next invoice. A positive value increases the amount due on the customer's next invoice.",
          }).check(Schema.isInt()),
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
                  "The ID of the invoice (if any) related to the transaction.",
              }),
              Schema.Null,
            ]),
          ),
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
          object: Schema.Literal("customer_balance_transaction").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          type: Schema.Union([
            Schema.Literal("adjustment"),
            Schema.Literal("applied_to_invoice"),
            Schema.Literal("checkout_session_subscription_payment"),
            Schema.Literal("checkout_session_subscription_payment_canceled"),
            Schema.Literal("credit_note"),
            Schema.Literal("initial"),
            Schema.Literal("invoice_overpaid"),
            Schema.Literal("invoice_too_large"),
            Schema.Literal("invoice_too_small"),
            Schema.Literal("migration"),
            Schema.Literal("unapplied_from_invoice"),
            Schema.Literal("unspent_receiver_credit"),
          ]).annotate({
            description:
              "Transaction type: `adjustment`, `applied_to_invoice`, `credit_note`, `initial`, `invoice_overpaid`, `invoice_too_large`, `invoice_too_small`, `unspent_receiver_credit`, `unapplied_from_invoice`, `checkout_session_subscription_payment`, or `checkout_session_subscription_payment_canceled`. See the [Customer Balance page](https://docs.stripe.com/billing/customer/balance#types) to learn more about transaction types.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripecustomer_balance_transaction",
        title: "Customer Balance Transaction",
        description:
          "Each customer has a [Balance](https://docs.stripe.com/api/customers/object#customer_object-balance) value,\nwhich denotes a debit or credit that's automatically applied to their next invoice upon finalization.\nYou may modify the value directly by using the [update customer API](https://docs.stripe.com/api/customers/update),\nor by creating a Customer Balance Transaction, which increments or decrements the customer's `balance` by the specified `amount`.\n\nRelated guide: [Customer balance](https://docs.stripe.com/billing/customer/balance)",
      }),
  );
export type Stripecustomer_balance_transaction = {
  readonly amount: typeof Schema.Number.Type;
  readonly checkout_session?:
    | (typeof Schema.String.Type | Stripecheckout_session)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly credit_note?:
    | (typeof Schema.String.Type | Stripecredit_note)
    | typeof Schema.Null.Type;
  readonly currency: typeof Schema.String.Type;
  readonly customer: typeof Schema.String.Type | Stripecustomer;
  readonly customer_account?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly ending_balance: typeof Schema.Number.Type;
  readonly id: typeof Schema.String.Type;
  readonly invoice?:
    | (typeof Schema.String.Type | Stripeinvoice)
    | typeof Schema.Null.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "customer_balance_transaction";
  readonly type:
    | "adjustment"
    | "applied_to_invoice"
    | "checkout_session_subscription_payment"
    | "checkout_session_subscription_payment_canceled"
    | "credit_note"
    | "initial"
    | "invoice_overpaid"
    | "invoice_too_large"
    | "invoice_too_small"
    | "migration"
    | "unapplied_from_invoice"
    | "unspent_receiver_credit";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
