// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Function as Fn, Schema } from "effect";
import { Stripeaccount } from "./accounts.js";
import { Stripetax_deducted_at_source } from "./catalog.js";
import { Stripecharge, Stripedispute, Striperefund } from "./charges.js";
import {
  Stripeapplication_fee,
  Stripeconnect_collection_transfer,
  Stripedeleted_bank_account,
  Stripedeleted_card,
  Stripefee,
  Stripefee_refund,
  Stripereserve_transaction,
  Stripetopup,
} from "./common.js";
import { Stripecustomer_cash_balance_transaction } from "./customers.js";
import {
  Stripeissuing_authorization,
  Stripeissuing_dispute,
  Stripeissuing_transaction,
} from "./issuing.js";
import { Stripebank_account, Stripecard } from "./paymentSources.js";
import { Stripepayment_data } from "./payments.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const Stripetransfer = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      amount: Schema.Number.annotate({
        description: "Amount in cents (or local equivalent) to be transferred.",
      }).check(Schema.isInt()),
      amount_reversed: Schema.Number.annotate({
        description:
          "Amount in cents (or local equivalent) reversed (can be less than the amount attribute on the transfer if a partial reversal was issued).",
      }).check(Schema.isInt()),
      balance_transaction: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend(
              (): Schema.Codec<Stripebalance_transaction> =>
                Stripebalance_transaction,
            ),
          ]).annotate({
            description:
              "Balance transaction that describes the impact of this transfer on your account balance.",
          }),
          Schema.Null,
        ]),
      ),
      created: Schema.Number.annotate({
        description: "Time that this record of the transfer was first created.",
        format: "unix-time",
      }).check(Schema.isInt()),
      currency: Schema.String.annotate({
        description:
          "Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).",
        format: "currency",
      }),
      description: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "An arbitrary string attached to the object. Often useful for displaying to users.",
          }).check(Schema.isMaxCodePoints(5000)),
          Schema.Null,
        ]),
      ),
      destination: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripeaccount> => Stripeaccount),
          ]).annotate({
            description: "ID of the Stripe account the transfer was sent to.",
          }),
          Schema.Null,
        ]),
      ),
      destination_payment: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
        ]).annotate({
          description:
            "If the destination is a Stripe account, this will be the ID of the payment that the destination account received for the transfer.",
        }),
      ),
      id: Schema.String.annotate({
        description: "Unique identifier for the object.",
      }).check(Schema.isMaxCodePoints(5000)),
      livemode: Schema.Boolean.annotate({
        description:
          "If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.",
      }),
      metadata: Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
      }),
      object: Schema.Literal("transfer").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value.",
      }),
      reversals: Schema.StructWithRest(
        Schema.Struct({
          data: Schema.Array(
            Schema.suspend(
              (): Schema.Codec<Stripetransfer_reversal> =>
                Stripetransfer_reversal,
            ),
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
        title: "TransferReversalList",
        description:
          "A list of reversals that have been applied to the transfer.",
      }),
      reversed: Schema.Boolean.annotate({
        description:
          "Whether the transfer has been fully reversed. If the transfer is only partially reversed, this attribute will still be false.",
      }),
      source_transaction: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
          ]).annotate({
            description:
              "ID of the charge that was used to fund the transfer. If null, the transfer was funded from the available balance.",
          }),
          Schema.Null,
        ]),
      ),
      source_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The source balance this transfer came from. One of `card`, `fpx`, or `bank_account`.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      transfer_group: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.",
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
    identifier: "Stripetransfer",
    title: "Transfer",
    description:
      "A `Transfer` object is created when you move funds between Stripe accounts as\npart of Connect.\n\nBefore April 6, 2017, transfers also represented movement of funds from a\nStripe account to a card or bank account. This behavior has since been split\nout into a [Payout](https://docs.stripe.com/api#payout_object) object, with corresponding payout endpoints. For more\ninformation, read about the\n[transfer/payout split](https://docs.stripe.com/transfer-payout-split).\n\nRelated guide: [Creating separate charges and transfers](https://docs.stripe.com/connect/separate-charges-and-transfers)",
  }),
);
export type Stripetransfer = {
  readonly amount: typeof Schema.Number.Type;
  readonly amount_reversed: typeof Schema.Number.Type;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly destination?:
    | (typeof Schema.String.Type | Stripeaccount)
    | typeof Schema.Null.Type;
  readonly destination_payment?: typeof Schema.String.Type | Stripecharge;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly object: "transfer";
  readonly reversals: {
    readonly data: ReadonlyArray<Stripetransfer_reversal>;
    readonly has_more: typeof Schema.Boolean.Type;
    readonly object: "list";
    readonly url: typeof Schema.String.Type;
  } & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
  readonly reversed: typeof Schema.Boolean.Type;
  readonly source_transaction?:
    | (typeof Schema.String.Type | Stripecharge)
    | typeof Schema.Null.Type;
  readonly source_type?: typeof Schema.String.Type;
  readonly transfer_group?: typeof Schema.String.Type | typeof Schema.Null.Type;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayouts_trace_id = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      status: Schema.String.annotate({
        description:
          "Possible values are `pending`, `supported`, and `unsupported`. When `payout.status` is `pending` or `in_transit`, this will be `pending`. When the payout transitions to `paid`, `failed`, or `canceled`, this status will become `supported` or `unsupported` shortly after in most cases. In some cases, this may appear as `pending` for up to 10 days after `arrival_date` until transitioning to `supported` or `unsupported`.",
      }).check(Schema.isMaxCodePoints(5000)),
      value: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "The trace ID value if `trace_id.status` is `supported`, otherwise `nil`.",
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
    identifier: "Stripepayouts_trace_id",
    title: "PayoutsTraceID",
    description: "",
  }),
);
export type Stripepayouts_trace_id = typeof Stripepayouts_trace_id.Type;
export const Stripetransfer_schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      delay_days: Schema.Number.annotate({
        description:
          "The number of days charges for the account will be held before being paid out.",
      }).check(Schema.isInt()),
      interval: Schema.String.annotate({
        description:
          "How frequently funds will be paid out. One of `manual` (payouts only created via API call), `daily`, `weekly`, or `monthly`.",
      }).check(Schema.isMaxCodePoints(5000)),
      monthly_anchor: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The day of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.",
        }).check(Schema.isInt()),
      ),
      monthly_payout_days: Schema.optionalKey(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          description:
            "The days of the month funds will be paid out. Only shown if `interval` is monthly. Payouts scheduled between the 29th and 31st of the month are sent on the last day of shorter months.",
        }),
      ),
      weekly_anchor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The day of the week funds will be paid out, of the style 'monday', 'tuesday', etc. Only shown if `interval` is weekly.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      weekly_payout_days: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("friday"),
            Schema.Literal("monday"),
            Schema.Literal("thursday"),
            Schema.Literal("tuesday"),
            Schema.Literal("wednesday"),
          ]),
        ).annotate({
          description:
            "The days of the week when available funds are paid out, specified as an array, for example, [`monday`, `tuesday`]. Only shown if `interval` is weekly.",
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
    identifier: "Stripetransfer_schedule",
    title: "TransferSchedule",
    description: "",
  }),
);
export type Stripetransfer_schedule = typeof Stripetransfer_schedule.Type;
export const Stripetransfer_reversal: Schema.Codec<Stripetransfer_reversal> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripetransfer_reversal> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description: "Amount, in cents (or local equivalent).",
          }).check(Schema.isInt()),
          balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebalance_transaction> =>
                    Stripebalance_transaction,
                ),
              ]).annotate({
                description:
                  "Balance transaction that describes the impact on your account balance.",
              }),
              Schema.Null,
            ]),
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
          destination_payment_refund: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Striperefund> => Striperefund),
              ]).annotate({
                description: "Linked payment refund for the transfer reversal.",
              }),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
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
          object: Schema.Literal("transfer_reversal").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          source_refund: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Striperefund> => Striperefund),
              ]).annotate({
                description:
                  "ID of the refund responsible for the transfer reversal.",
              }),
              Schema.Null,
            ]),
          ),
          transfer: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Stripetransfer,
          ]).annotate({ description: "ID of the transfer that was reversed." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripetransfer_reversal",
        title: "Transfer Reversal",
        description:
          "[Stripe Connect](https://docs.stripe.com/connect) platforms can reverse transfers made to a\nconnected account, either entirely or partially, and can also specify whether\nto refund any related application fees. Transfer reversals add to the\nplatform's balance and subtract from the destination account's balance.\n\nReversing a transfer that was made for a [destination\ncharge](/docs/connect/destination-charges) is allowed only up to the amount of\nthe charge. It is possible to reverse a\n[transfer_group](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options)\ntransfer only if the destination account has enough balance to cover the\nreversal.\n\nRelated guide: [Reverse transfers](https://docs.stripe.com/connect/separate-charges-and-transfers#reverse-transfers)",
      }),
  );
export type Stripetransfer_reversal = {
  readonly amount: typeof Schema.Number.Type;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly destination_payment_refund?:
    | (typeof Schema.String.Type | Striperefund)
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly object: "transfer_reversal";
  readonly source_refund?:
    | (typeof Schema.String.Type | Striperefund)
    | typeof Schema.Null.Type;
  readonly transfer: typeof Schema.String.Type | Stripetransfer;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripetransfer_data: Schema.Codec<Stripetransfer_data> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripetransfer_data> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The amount transferred to the destination account. This transfer will occur automatically after the payment succeeds. If no amount is specified, by default the entire payment amount is transferred to the destination account.\n The amount must be less than or equal to the [amount](https://docs.stripe.com/api/payment_intents/object#payment_intent_object-amount), and must be a positive integer\n representing how much to transfer in the smallest currency unit (e.g., 100 cents to charge $1.00).",
            }).check(Schema.isInt()),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "An arbitrary string attached to the transfer. Often useful for displaying to users.",
            }).check(Schema.isMaxCodePoints(5000)),
          ),
          destination: Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.suspend((): Schema.Codec<Stripeaccount> => Stripeaccount),
          ]).annotate({
            description:
              "The account (if any) that the payment is attributed to for tax reporting, and where funds from the payment are transferred to after payment success.",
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
          payment_data: Schema.optionalKey(Stripepayment_data),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripetransfer_data",
        title: "transfer_data",
        description: "",
      }),
  );
export type Stripetransfer_data = {
  readonly amount?: typeof Schema.Number.Type;
  readonly description?: typeof Schema.String.Type;
  readonly destination: typeof Schema.String.Type | Stripeaccount;
  readonly metadata?: Readonly<
    Record<typeof Schema.String.Type, typeof Schema.String.Type>
  >;
  readonly payment_data?: Stripepayment_data;
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripepayout: Schema.Codec<Stripepayout> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripepayout> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "The amount (in cents (or local equivalent)) that transfers to your bank account or debit card.",
          }).check(Schema.isInt()),
          application_fee: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripeapplication_fee> =>
                    Stripeapplication_fee,
                ),
              ]).annotate({
                description:
                  "The application fee (if any) for the payout. [See the Connect documentation](https://docs.stripe.com/connect/instant-payouts#monetization-and-fees) for details.",
              }),
              Schema.Null,
            ]),
          ),
          application_fee_amount: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The amount of the application fee (if any) requested for the payout. [See the Connect documentation](https://docs.stripe.com/connect/instant-payouts#monetization-and-fees) for details.",
              }).check(Schema.isInt()),
              Schema.Null,
            ]),
          ),
          arrival_date: Schema.Number.annotate({
            description:
              "Date that you can expect the payout to arrive in the bank. This factors in delays to account for weekends or bank holidays.",
            format: "unix-time",
          }).check(Schema.isInt()),
          automatic: Schema.Boolean.annotate({
            description:
              "Returns `true` if the payout is created by an [automated payout schedule](https://docs.stripe.com/payouts#payout-schedule) and `false` if it's [requested manually](https://stripe.com/docs/payouts#manual-payouts).",
          }),
          balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebalance_transaction> =>
                    Stripebalance_transaction,
                ),
              ]).annotate({
                description:
                  "ID of the balance transaction that describes the impact of this payout on your account balance.",
              }),
              Schema.Null,
            ]),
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
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          destination: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebank_account> => Stripebank_account,
                ),
                Stripecard,
                Stripedeleted_bank_account,
                Stripedeleted_card,
              ]).annotate({
                description:
                  "ID of the bank account or card the payout is sent to.",
              }),
              Schema.Null,
            ]),
          ),
          failure_balance_transaction: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripebalance_transaction> =>
                    Stripebalance_transaction,
                ),
              ]).annotate({
                description:
                  "If the payout fails or cancels, this is the ID of the balance transaction that reverses the initial balance transaction and returns the funds from the failed payout back in your balance.",
              }),
              Schema.Null,
            ]),
          ),
          failure_code: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Error code that provides a reason for a payout failure, if available.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          failure_message: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Message that provides the reason for a payout failure, if available.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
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
          method: Schema.String.annotate({
            description:
              "The method used to send this payout, which can be `standard` or `instant`. `instant` is supported for payouts to debit cards and bank accounts in certain countries. Learn more about [bank support for Instant Payouts](https://stripe.com/docs/payouts/instant-payouts-banks).",
          }).check(Schema.isMaxCodePoints(5000)),
          object: Schema.Literal("payout").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          original_payout: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Stripepayout> => Stripepayout),
              ]).annotate({
                description:
                  "If the payout reverses another, this is the ID of the original payout.",
              }),
              Schema.Null,
            ]),
          ),
          payout_method: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "ID of the v2 FinancialAccount the funds are sent to.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          reconciliation_status: Schema.Union([
            Schema.Literal("completed"),
            Schema.Literal("in_progress"),
            Schema.Literal("not_applicable"),
          ]).annotate({
            description:
              "If `completed`, you can use the [Balance Transactions API](https://docs.stripe.com/api/balance_transactions/list#balance_transaction_list-payout) to list all balance transactions that are paid out in this payout.",
          }),
          reversed_by: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend((): Schema.Codec<Stripepayout> => Stripepayout),
              ]).annotate({
                description:
                  "If the payout reverses, this is the ID of the payout that reverses this payout.",
              }),
              Schema.Null,
            ]),
          ),
          source_type: Schema.String.annotate({
            description:
              "The source balance this payout came from, which can be one of the following: `card`, `fpx`, or `bank_account`.",
          }).check(Schema.isMaxCodePoints(5000)),
          statement_descriptor: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "Extra information about a payout that displays on the user's bank statement.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          status: Schema.String.annotate({
            description:
              "Current status of the payout: `paid`, `pending`, `in_transit`, `canceled` or `failed`. A payout is `pending` until it's submitted to the bank, when it becomes `in_transit`. The status changes to `paid` if the transaction succeeds, or to `failed` or `canceled` (within 5 business days). Some payouts that fail might initially show as `paid`, then change to `failed`.",
          }).check(Schema.isMaxCodePoints(5000)),
          trace_id: Schema.optionalKey(
            Schema.Union([
              Schema.Union([Stripepayouts_trace_id]).annotate({
                description:
                  'A value that generates from the beneficiary\'s bank that allows users to track payouts with their bank. Banks might call this a "reference number" or something similar.',
              }),
              Schema.Null,
            ]),
          ),
          type: Schema.Union([
            Schema.Literal("bank_account"),
            Schema.Literal("card"),
          ]).annotate({ description: "Can be `bank_account` or `card`." }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripepayout",
        title: "Payout",
        description:
          "A `Payout` object is created when you receive funds from Stripe, or when you\ninitiate a payout to either a bank account or debit card of a [connected\nStripe account](/docs/connect/bank-debit-card-payouts). You can retrieve individual payouts,\nand list all payouts. Payouts are made on [varying\nschedules](/docs/connect/manage-payout-schedule), depending on your country and\nindustry.\n\nRelated guide: [Receiving payouts](https://docs.stripe.com/payouts)",
      }),
  );
export type Stripepayout = {
  readonly amount: typeof Schema.Number.Type;
  readonly application_fee?:
    | (typeof Schema.String.Type | Stripeapplication_fee)
    | typeof Schema.Null.Type;
  readonly application_fee_amount?:
    | typeof Schema.Number.Type
    | typeof Schema.Null.Type;
  readonly arrival_date: typeof Schema.Number.Type;
  readonly automatic: typeof Schema.Boolean.Type;
  readonly balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly destination?:
    | (
        | typeof Schema.String.Type
        | Stripebank_account
        | Stripecard
        | Stripedeleted_bank_account
        | Stripedeleted_card
      )
    | typeof Schema.Null.Type;
  readonly failure_balance_transaction?:
    | (typeof Schema.String.Type | Stripebalance_transaction)
    | typeof Schema.Null.Type;
  readonly failure_code?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly failure_message?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly id: typeof Schema.String.Type;
  readonly livemode: typeof Schema.Boolean.Type;
  readonly metadata?:
    | Readonly<Record<typeof Schema.String.Type, typeof Schema.String.Type>>
    | typeof Schema.Null.Type;
  readonly method: typeof Schema.String.Type;
  readonly object: "payout";
  readonly original_payout?:
    | (typeof Schema.String.Type | Stripepayout)
    | typeof Schema.Null.Type;
  readonly payout_method?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly reconciliation_status:
    | "completed"
    | "in_progress"
    | "not_applicable";
  readonly reversed_by?:
    | (typeof Schema.String.Type | Stripepayout)
    | typeof Schema.Null.Type;
  readonly source_type: typeof Schema.String.Type;
  readonly statement_descriptor?:
    | typeof Schema.String.Type
    | typeof Schema.Null.Type;
  readonly status: typeof Schema.String.Type;
  readonly trace_id?: Stripepayouts_trace_id | typeof Schema.Null.Type;
  readonly type: "bank_account" | "card";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
export const Stripebalance_transaction: Schema.Codec<Stripebalance_transaction> =
  /* @__PURE__ */ Schema.suspend(
    (): Schema.Codec<Stripebalance_transaction> =>
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              "Gross amount of this transaction (in cents (or local equivalent)). A positive value represents funds charged to another party, and a negative value represents funds sent to another party.",
          }).check(Schema.isInt()),
          available_on: Schema.Number.annotate({
            description:
              "The date that the transaction's net funds become available in the Stripe balance.",
            format: "unix-time",
          }).check(Schema.isInt()),
          balance_type: Schema.Union([
            Schema.Literal("issuing"),
            Schema.Literal("payments"),
            Schema.Literal("refund_and_dispute_prefunding"),
            Schema.Literal("risk_reserved"),
          ]).annotate({
            description: "The balance that this transaction impacts.",
          }),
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
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description:
                  "An arbitrary string attached to the object. Often useful for displaying to users.",
              }).check(Schema.isMaxCodePoints(5000)),
              Schema.Null,
            ]),
          ),
          exchange_rate: Schema.optionalKey(
            Schema.Union([
              Schema.Number.annotate({
                description:
                  "The exchange rate used for this transaction, if applicable. Multiplying the source `amount` by the `exchange_rate` gives the destination `amount`, both in their currencies' smallest units. For example, `1000` EUR cents converts to `1234` USD cents at `1.234`. For a zero-decimal currency such as JPY, `1000` JPY converts to `640` USD cents (6.40 USD) at `0.64`, equivalent to `0.0064` USD per JPY. For JPY to USD, the API multiplier is 100 times the whole-unit rate because JPY amounts use yen and USD amounts use cents.",
              }).check(Schema.isFinite()),
              Schema.Null,
            ]),
          ),
          fee: Schema.Number.annotate({
            description:
              "Fees (in cents (or local equivalent)) paid for this transaction. Represented as a positive integer when assessed.",
          }).check(Schema.isInt()),
          fee_details: Schema.Array(Stripefee).annotate({
            description:
              "Detailed breakdown of fees (in cents (or local equivalent)) paid for this transaction.",
          }),
          id: Schema.String.annotate({
            description: "Unique identifier for the object.",
          }).check(Schema.isMaxCodePoints(5000)),
          net: Schema.Number.annotate({
            description:
              "Net impact to a Stripe balance (in cents (or local equivalent)). A positive value represents incrementing a Stripe balance, and a negative value decrementing a Stripe balance. You can calculate the net impact of a transaction on a balance by `amount` - `fee`",
          }).check(Schema.isInt()),
          object: Schema.Literal("balance_transaction").annotate({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          }),
          reporting_category: Schema.String.annotate({
            description:
              "Learn more about how [reporting categories](https://stripe.com/docs/reports/reporting-categories) can help you understand balance transactions from an accounting perspective.",
          }).check(Schema.isMaxCodePoints(5000)),
          source: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(5000)),
                Schema.suspend(
                  (): Schema.Codec<Stripeapplication_fee> =>
                    Stripeapplication_fee,
                ),
                Schema.suspend((): Schema.Codec<Stripecharge> => Stripecharge),
                Stripeconnect_collection_transfer,
                Stripecustomer_cash_balance_transaction,
                Stripedispute,
                Stripefee_refund,
                Stripeissuing_authorization,
                Stripeissuing_dispute,
                Stripeissuing_transaction,
                Stripepayout,
                Striperefund,
                Stripereserve_transaction,
                Stripetax_deducted_at_source,
                Stripetopup,
                Stripetransfer,
                Stripetransfer_reversal,
              ]).annotate({
                description: "This transaction relates to the Stripe object.",
              }),
              Schema.Null,
            ]),
          ),
          status: Schema.String.annotate({
            description:
              "The transaction's net funds status in the Stripe balance, which are either `available` or `pending`.",
          }).check(Schema.isMaxCodePoints(5000)),
          type: Schema.Union([
            Schema.Literal("adjustment"),
            Schema.Literal("advance"),
            Schema.Literal("advance_funding"),
            Schema.Literal("anticipation_repayment"),
            Schema.Literal("application_fee"),
            Schema.Literal("application_fee_refund"),
            Schema.Literal("charge"),
            Schema.Literal("climate_order_purchase"),
            Schema.Literal("climate_order_refund"),
            Schema.Literal("connect_collection_transfer"),
            Schema.Literal("contribution"),
            Schema.Literal("fee_credit_funding"),
            Schema.Literal("inbound_transfer"),
            Schema.Literal("inbound_transfer_reversal"),
            Schema.Literal("issuing_authorization_hold"),
            Schema.Literal("issuing_authorization_release"),
            Schema.Literal("issuing_dispute"),
            Schema.Literal("issuing_dispute_provisional_credit"),
            Schema.Literal("issuing_dispute_provisional_credit_reversal"),
            Schema.Literal("issuing_transaction"),
            Schema.Literal("obligation_outbound"),
            Schema.Literal("obligation_reversal_inbound"),
            Schema.Literal("payment"),
            Schema.Literal("payment_failure_refund"),
            Schema.Literal("payment_network_reserve_hold"),
            Schema.Literal("payment_network_reserve_release"),
            Schema.Literal("payment_refund"),
            Schema.Literal("payment_reversal"),
            Schema.Literal("payment_unreconciled"),
            Schema.Literal("payout"),
            Schema.Literal("payout_cancel"),
            Schema.Literal("payout_failure"),
            Schema.Literal("payout_minimum_balance_hold"),
            Schema.Literal("payout_minimum_balance_release"),
            Schema.Literal("refund"),
            Schema.Literal("refund_failure"),
            Schema.Literal("reserve_hold"),
            Schema.Literal("reserve_release"),
            Schema.Literal("reserve_transaction"),
            Schema.Literal("reserved_funds"),
            Schema.Literal("stripe_balance_payment_debit"),
            Schema.Literal("stripe_balance_payment_debit_reversal"),
            Schema.Literal("stripe_fee"),
            Schema.Literal("stripe_fx_fee"),
            Schema.Literal("tax_fee"),
            Schema.Literal("tax_fund"),
            Schema.Literal("topup"),
            Schema.Literal("topup_reversal"),
            Schema.Literal("transfer"),
            Schema.Literal("transfer_cancel"),
            Schema.Literal("transfer_failure"),
            Schema.Literal("transfer_refund"),
          ]).annotate({
            description:
              "Transaction type: `tax_fund`, `adjustment`, `advance`, `advance_funding`, `anticipation_repayment`, `application_fee`, `application_fee_refund`, `charge`, `climate_order_purchase`, `climate_order_refund`, `connect_collection_transfer`, `contribution`, `inbound_transfer`, `inbound_transfer_reversal`, `issuing_authorization_hold`, `issuing_authorization_release`, `issuing_dispute`, `issuing_dispute_provisional_credit`, `issuing_dispute_provisional_credit_reversal`, `issuing_transaction`, `obligation_outbound`, `obligation_reversal_inbound`, `payment`, `payment_failure_refund`, `payment_network_reserve_hold`, `payment_network_reserve_release`, `payment_refund`, `payment_reversal`, `payment_unreconciled`, `payout`, `payout_cancel`, `payout_failure`, `payout_minimum_balance_hold`, `payout_minimum_balance_release`, `refund`, `refund_failure`, `reserve_transaction`, `reserved_funds`, `reserve_hold`, `reserve_release`, `stripe_fee`, `stripe_fx_fee`, `stripe_balance_payment_debit`, `stripe_balance_payment_debit_reversal`, `tax_fee`, `topup`, `topup_reversal`, `transfer`, `transfer_cancel`, `transfer_failure`, `transfer_refund`, or `fee_credit_funding`. Learn more about [balance transaction types and what they represent](https://stripe.com/docs/reports/balance-transaction-types). To classify transactions for accounting purposes, consider `reporting_category` instead.",
          }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        identifier: "Stripebalance_transaction",
        title: "Balance Transaction",
        description:
          "Balance transactions represent funds moving through your Stripe account.\nStripe creates them for every type of transaction that enters or leaves your Stripe account balance.\n\nRelated guide: [Balance transaction types](https://docs.stripe.com/reports/balance-transaction-types)",
      }),
  );
export type Stripebalance_transaction = {
  readonly amount: typeof Schema.Number.Type;
  readonly available_on: typeof Schema.Number.Type;
  readonly balance_type:
    | "issuing"
    | "payments"
    | "refund_and_dispute_prefunding"
    | "risk_reserved";
  readonly created: typeof Schema.Number.Type;
  readonly currency: typeof Schema.String.Type;
  readonly description?: typeof Schema.String.Type | typeof Schema.Null.Type;
  readonly exchange_rate?: typeof Schema.Number.Type | typeof Schema.Null.Type;
  readonly fee: typeof Schema.Number.Type;
  readonly fee_details: ReadonlyArray<Stripefee>;
  readonly id: typeof Schema.String.Type;
  readonly net: typeof Schema.Number.Type;
  readonly object: "balance_transaction";
  readonly reporting_category: typeof Schema.String.Type;
  readonly source?:
    | (
        | typeof Schema.String.Type
        | Stripeapplication_fee
        | Stripecharge
        | Stripeconnect_collection_transfer
        | Stripecustomer_cash_balance_transaction
        | Stripedispute
        | Stripefee_refund
        | Stripeissuing_authorization
        | Stripeissuing_dispute
        | Stripeissuing_transaction
        | Stripepayout
        | Striperefund
        | Stripereserve_transaction
        | Stripetax_deducted_at_source
        | Stripetopup
        | Stripetransfer
        | Stripetransfer_reversal
      )
    | typeof Schema.Null.Type;
  readonly status: typeof Schema.String.Type;
  readonly type:
    | "adjustment"
    | "advance"
    | "advance_funding"
    | "anticipation_repayment"
    | "application_fee"
    | "application_fee_refund"
    | "charge"
    | "climate_order_purchase"
    | "climate_order_refund"
    | "connect_collection_transfer"
    | "contribution"
    | "fee_credit_funding"
    | "inbound_transfer"
    | "inbound_transfer_reversal"
    | "issuing_authorization_hold"
    | "issuing_authorization_release"
    | "issuing_dispute"
    | "issuing_dispute_provisional_credit"
    | "issuing_dispute_provisional_credit_reversal"
    | "issuing_transaction"
    | "obligation_outbound"
    | "obligation_reversal_inbound"
    | "payment"
    | "payment_failure_refund"
    | "payment_network_reserve_hold"
    | "payment_network_reserve_release"
    | "payment_refund"
    | "payment_reversal"
    | "payment_unreconciled"
    | "payout"
    | "payout_cancel"
    | "payout_failure"
    | "payout_minimum_balance_hold"
    | "payout_minimum_balance_release"
    | "refund"
    | "refund_failure"
    | "reserve_hold"
    | "reserve_release"
    | "reserve_transaction"
    | "reserved_funds"
    | "stripe_balance_payment_debit"
    | "stripe_balance_payment_debit_reversal"
    | "stripe_fee"
    | "stripe_fx_fee"
    | "tax_fee"
    | "tax_fund"
    | "topup"
    | "topup_reversal"
    | "transfer"
    | "transfer_cancel"
    | "transfer_failure"
    | "transfer_refund";
} & Readonly<Record<typeof Schema.String.Type, typeof Schema.Json.Type>>;
