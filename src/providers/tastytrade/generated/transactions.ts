import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type TradeVolumePromotionUsage = {
  readonly "promo-code"?: string;
  readonly "quantity-used"?: number;
  readonly "max-quantity"?: number;
  readonly "ends-at"?: string;
  readonly status?: string;
} & { readonly [x: string]: Schema.Json };

export const TradeVolumePromotionUsage = Schema.StructWithRest(
  Schema.Struct({
    "promo-code": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "quantity-used": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "max-quantity": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "ends-at": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date-time" }),
    ),
    status: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "TradeVolumePromotionUsage model",
  identifier: "TradeVolumePromotionUsage",
});

export type Transaction = {
  readonly id?: number;
  readonly "account-number"?: string;
  readonly action?: string;
  readonly "agency-price"?: string;
  readonly "clearing-fees"?: string;
  readonly "clearing-fees-effect"?: string;
  readonly commission?: string;
  readonly "commission-effect"?: string;
  readonly lots?: {
    readonly id?: string;
    readonly "executed-at"?: string;
    readonly price?: string;
    readonly quantity?: string;
    readonly "quantity-direction"?: string;
    readonly "transaction-date"?: string;
    readonly "transaction-id"?: number;
  } & { readonly [x: string]: Schema.Json };
  readonly "cost-basis-reconciliation-date"?: string;
  readonly "created-at"?: string;
  readonly currency?: string;
  readonly "currency-conversion-fees"?: string;
  readonly "currency-conversion-fees-effect"?: string;
  readonly description?: string;
  readonly "destination-venue"?: string;
  readonly exchange?: string;
  readonly "exchange-affiliation-identifier"?: string;
  readonly "exec-id"?: string;
  readonly "executed-at"?: string;
  readonly "ext-exchange-order-number"?: string;
  readonly "ext-exec-id"?: string;
  readonly "ext-global-order-number"?: number;
  readonly "ext-group-fill-id"?: string;
  readonly "ext-group-id"?: string;
  readonly "instrument-type"?: string;
  readonly "is-estimated-fee"?: boolean;
  readonly "leg-count"?: number;
  readonly "net-value"?: string;
  readonly "net-value-effect"?: string;
  readonly "order-id"?: number;
  readonly "other-charge"?: string;
  readonly "other-charge-description"?: string;
  readonly "other-charge-effect"?: string;
  readonly price?: string;
  readonly "principal-price"?: string;
  readonly "proprietary-index-option-fees"?: string;
  readonly "proprietary-index-option-fees-effect"?: string;
  readonly quantity?: string;
  readonly "regulatory-fees"?: string;
  readonly "regulatory-fees-effect"?: string;
  readonly "reverses-id"?: number;
  readonly symbol?: string;
  readonly "transaction-date"?: string;
  readonly "transaction-sub-type"?: string;
  readonly "transaction-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly value?: string;
  readonly "value-effect"?: string;
} & { readonly [x: string]: Schema.Json };

export const Transaction = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Unique numeric identifier of the transaction within tastytrade.",
        examples: [252640963],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number the transaction belongs to.",
        examples: ["5WX01234"],
      }),
    ),
    action: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The trade action, when applicable. One of `Allocate`, `Buy`, `Buy to Close`, `Buy to Open`, `Sell`, `Sell to Close`, or `Sell to Open`.",
        examples: ["Buy to Open"],
      }),
    ),
    "agency-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "clearing-fees": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Clearing fees charged on the transaction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.02"],
        format: "decimal",
      }),
    ),
    "clearing-fees-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of `clearing-fees`: `Credit`, `Debit`, or `None`.",
        examples: ["Debit"],
      }),
    ),
    commission: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Commission charged on the transaction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.0"],
        format: "decimal",
      }),
    ),
    "commission-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of `commission`: `Credit`, `Debit`, or `None`.",
        examples: ["Debit"],
      }),
    ),
    lots: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
          "executed-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          price: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Decimal value serialized as a JSON string (e.g. "150.25").',
              format: "decimal",
            }),
          ),
          "quantity-direction": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "transaction-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "transaction-id": Schema.optionalKey(
            Schema.Number.annotate({ description: "", format: "int32" }).check(
              Schema.isInt().annotate({ expected: "an integer" }),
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
        description:
          "Cost-basis lot detail associated with the transaction, when available.",
      }),
    ),
    "cost-basis-reconciliation-date": Schema.optionalKey(
      Schema.String.annotate({ description: "", format: "date" }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The full date-time at which the transaction record was created (ISO-8601).",
        examples: ["2024-01-12T21:00:01.000+00:00"],
        format: "date-time",
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: "The currency of the transaction's monetary amounts.",
        examples: ["USD"],
      }),
    ),
    "currency-conversion-fees": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "currency-conversion-fees-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Human-readable description of the transaction.",
        examples: ["Received 1.68074 Long KBWD via Dividend"],
      }),
    ),
    "destination-venue": Schema.optionalKey(
      Schema.String.annotate({
        description: "The venue to which the order was routed.",
        examples: ["TEST_A"],
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.String.annotate({
        description: "The exchange on which the trade executed.",
        examples: ["CBOE"],
      }),
    ),
    "exchange-affiliation-identifier": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "exec-id": Schema.optionalKey(Schema.String.annotate({ description: "" })),
    "executed-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The full date-time at which the transaction executed (ISO-8601).",
        examples: ["2024-01-12T21:00:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "ext-exchange-order-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "ext-exec-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "ext-global-order-number": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "ext-group-fill-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "ext-group-id": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument type, such as `Bond`, `Cryptocurrency`, `Equity`, `Equity Offering`, `Equity Option`, `Future`, `Future Option`, `Index`, `Unknown`, or `Warrant`.",
        examples: ["Equity"],
      }),
    ),
    "is-estimated-fee": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the fees on this transaction are estimated rather than final.",
        examples: [true],
      }),
    ),
    "leg-count": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of legs in the originating order, when the transaction stems from a trade.",
        examples: [1],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "net-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The net monetary value of the transaction after fees and commissions, returned as a string decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["27.74"],
        format: "decimal",
      }),
    ),
    "net-value-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of `net-value`: `Credit`, `Debit`, or `None`.",
        examples: ["Credit"],
      }),
    ),
    "order-id": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The identifier of the order that produced this transaction, when applicable.",
        examples: [987654321],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "other-charge": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "other-charge-description": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "other-charge-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The per-unit price of the instrument for this transaction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["16.46"],
        format: "decimal",
      }),
    ),
    "principal-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "proprietary-index-option-fees": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "proprietary-index-option-fees-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    quantity: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The quantity of the instrument involved in the transaction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.68074"],
        format: "decimal",
      }),
    ),
    "regulatory-fees": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Regulatory fees charged on the transaction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.03"],
        format: "decimal",
      }),
    ),
    "regulatory-fees-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The direction of `regulatory-fees`: `Credit`, `Debit`, or `None`.",
        examples: ["Debit"],
      }),
    ),
    "reverses-id": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument symbol associated with the transaction (e.g. equity ticker, OCC option symbol, or future/future-option symbol).",
        examples: ["AAPL"],
      }),
    ),
    "transaction-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The ledger date of the transaction (ISO-8601 date).",
        examples: ["2024-01-12"],
        format: "date",
      }),
    ),
    "transaction-sub-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The finer-grained sub-type, such as `Dividend`, `Deposit`, `Withdrawal`, `Credit Interest`, `Debit Interest`, `Assignment`, `Exercise`, `Expiration`, `Fee`, or `Transfer`.",
        examples: ["Dividend"],
      }),
    ),
    "transaction-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The high-level category of the transaction: `Administrative Transfer`, `Money Movement`, `Receive Deliver`, or `Trade`.",
        examples: ["Trade"],
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The underlying symbol for the transaction's instrument — the ticker for equities/options, or the future contract code for futures.",
        examples: ["AAPL"],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The gross monetary value of the transaction before fees and commissions, returned as a string decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["27.74"],
        format: "decimal",
      }),
    ),
    "value-effect": Schema.optionalKey(
      Schema.String.annotate({
        description: "The direction of `value`: `Credit`, `Debit`, or `None`.",
        examples: ["Credit"],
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
  description:
    "A single event in an account's history that changed its balances or positions — for example a trade fill, cash deposit or withdrawal, position transfer, dividend, or interest credit. Monetary amounts are returned as string decimals paired with a separate `*-effect` field indicating Debit, Credit, or None.",
  identifier: "Transaction",
});

export type GetAccountsAccountNumberTradeVolumePromotionsPromoCodePathParams = {
  readonly account_number: string;
  readonly promo_code: string;
};

export const GetAccountsAccountNumberTradeVolumePromotionsPromoCodePathParams =
  Schema.Struct({ account_number: Schema.String, promo_code: Schema.String });

export type GetAccountsAccountNumberTradeVolumePromotionsPromoCode200 = {
  readonly data: TradeVolumePromotionUsage;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradeVolumePromotionsPromoCode200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: TradeVolumePromotionUsage,
      context: Schema.String.annotate({
        examples: [
          "/accounts/{account_number}/trade-volume-promotions/{promo_code}",
        ],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetAccountsAccountNumberTradeVolumePromotionsPromoCode404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTradeVolumePromotionsPromoCode404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    description:
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberTransactionsPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberTransactionsPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberTransactionsQuery = {
  readonly "page-offset"?: number;
  readonly "per-page"?: number;
  readonly currency?: string;
  readonly sort?: "Desc" | "Asc";
  readonly "sub-type"?: globalThis.ReadonlyArray<string>;
  readonly type?: string;
  readonly types?: globalThis.ReadonlyArray<string>;
  readonly action?: string;
  readonly "end-date"?: string;
  readonly "futures-symbol"?: string;
  readonly "instrument-type"?: string;
  readonly "partition-key"?: string;
  readonly "start-date"?: string;
  readonly symbol?: string;
  readonly "underlying-symbol"?: string;
  readonly "end-at"?: string;
  readonly "start-at"?: string;
};

export const GetAccountsAccountNumberTransactionsQuery = Schema.Struct({
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  "per-page": Schema.optionalKey(
    Schema.Number.annotate({ default: 250, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2000).annotate({
          expected: "a value less than or equal to 2000",
        }),
      ),
  ),
  currency: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(
    Schema.Literals(["Desc", "Asc"]).annotate({ default: "Desc" }),
  ),
  "sub-type": Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.String),
  types: Schema.optionalKey(Schema.Array(Schema.String)),
  action: Schema.optionalKey(Schema.String),
  "end-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "futures-symbol": Schema.optionalKey(Schema.String),
  "instrument-type": Schema.optionalKey(Schema.String),
  "partition-key": Schema.optionalKey(Schema.String),
  "start-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  symbol: Schema.optionalKey(Schema.String),
  "underlying-symbol": Schema.optionalKey(Schema.String),
  "end-at": Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  "start-at": Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type GetAccountsAccountNumberTransactions200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<Transaction> } & {
    readonly [x: string]: Schema.Json;
  };
  readonly context: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactions200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Transaction) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/transactions"],
    }),
    pagination: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "per-page": Schema.optionalKey(Schema.Int),
          "page-offset": Schema.optionalKey(Schema.Int),
          "item-offset": Schema.optionalKey(Schema.Int),
          "total-items": Schema.optionalKey(Schema.Int),
          "total-pages": Schema.optionalKey(Schema.Int),
          "current-item-count": Schema.optionalKey(Schema.Int),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "Paging metadata, present on paginated list responses.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberTransactions401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactions401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberTransactions403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactions403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberTransactions404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactions404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberTransactions429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactions429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberTransactionsTotalFeesPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberTransactionsTotalFeesPathParams =
  Schema.Struct({ account_number: Schema.String });

export type GetAccountsAccountNumberTransactionsTotalFeesQuery = {
  readonly date?: string;
};

export const GetAccountsAccountNumberTransactionsTotalFeesQuery = Schema.Struct(
  { date: Schema.optionalKey(Schema.String.annotate({ format: "date" })) },
);

export type GetAccountsAccountNumberTransactionsTotalFees200 = {
  readonly data: {
    readonly "total-fees"?: string;
    readonly "total-fees-effect"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsTotalFees200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.StructWithRest(
        Schema.Struct({
          "total-fees": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The total fees charged on the account for the requested day, returned as a string decimal.",
              examples: ["100.0"],
              format: "decimal",
            }),
          ),
          "total-fees-effect": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The direction of `total-fees`: `Credit`, `Debit`, or `None`.",
              examples: ["Debit"],
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/transactions/total-fees"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetAccountsAccountNumberTransactionsTotalFees401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsTotalFees401 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    description:
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: {
          code: "unauthorized",
          message:
            "No valid access token was provided; access tokens expire after 15 minutes.",
        },
      },
    ],
  });

export type GetAccountsAccountNumberTransactionsTotalFees403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsTotalFees403 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    description:
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
    examples: [
      {
        error: { code: "not_permitted", message: "User not permitted access" },
      },
    ],
  });

export type GetAccountsAccountNumberTransactionsTotalFees404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsTotalFees404 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    description:
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberTransactionsTotalFees429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsTotalFees429 =
  Schema.StructWithRest(
    Schema.Struct({
      error: Schema.StructWithRest(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              "Machine-readable error code (see the Error reference).",
          }),
          message: Schema.String.annotate({
            description: "Human-readable explanation.",
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  code: Schema.optionalKey(Schema.String),
                  message: Schema.optionalKey(Schema.String),
                  domain: Schema.optionalKey(Schema.String),
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ),
            ).annotate({
              description:
                "Present for multi-error / validation failures; one entry per problem.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    description:
      "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  });

export type GetAccountsAccountNumberTransactionsIdPathParams = {
  readonly account_number: string;
  readonly id: number;
};

export const GetAccountsAccountNumberTransactionsIdPathParams = Schema.Struct({
  account_number: Schema.String,
  id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetAccountsAccountNumberTransactionsId200 = {
  readonly data: Transaction;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsId200 = Schema.StructWithRest(
  Schema.Struct({
    data: Transaction,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/transactions/{id}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberTransactionsId401 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsId401 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    {
      error: {
        code: "unauthorized",
        message:
          "No valid access token was provided; access tokens expire after 15 minutes.",
      },
    },
  ],
});

export type GetAccountsAccountNumberTransactionsId403 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsId403 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
  examples: [
    { error: { code: "not_permitted", message: "User not permitted access" } },
  ],
});

export type GetAccountsAccountNumberTransactionsId404 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsId404 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

export type GetAccountsAccountNumberTransactionsId429 = {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly errors?: globalThis.ReadonlyArray<
      {
        readonly code?: string;
        readonly message?: string;
        readonly domain?: string;
      } & { readonly [x: string]: Schema.Json }
    >;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberTransactionsId429 = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.annotate({
          description: "Machine-readable error code (see the Error reference).",
        }),
        message: Schema.String.annotate({
          description: "Human-readable explanation.",
        }),
        errors: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                code: Schema.optionalKey(Schema.String),
                message: Schema.optionalKey(Schema.String),
                domain: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ),
          ).annotate({
            description:
              "Present for multi-error / validation failures; one entry per problem.",
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Standard tastytrade error envelope. Branch on error.code, not the message text.",
});

class AccountsGroup extends HttpApiGroup.make("accounts").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberTradeVolumePromotionsPromoCode",
    "/accounts/:account_number/trade-volume-promotions/:promo_code",
    {
      params: GetAccountsAccountNumberTradeVolumePromotionsPromoCodePathParams,
      success: [
        GetAccountsAccountNumberTradeVolumePromotionsPromoCode200,
        HttpApiSchema.Empty(204).annotate({
          description:
            "The account is not enrolled in the promotion, or is ineligible",
        }),
      ],
      error: GetAccountsAccountNumberTradeVolumePromotionsPromoCode404.pipe(
        HttpApiSchema.status(404),
      ),
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getAccountsAccountNumberTradeVolumePromotionsPromoCode",
    )
    .annotate(
      OpenApi.Description,
      "Returns the account's usage of a trade volume promotion. quantity-used is updated asynchronously, so may lag a fill by a few seconds, and can decrease after a bust.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberTransactionsTotalFees",
    "/accounts/:account_number/transactions/total-fees",
    {
      params: GetAccountsAccountNumberTransactionsTotalFeesPathParams,
      query: GetAccountsAccountNumberTransactionsTotalFeesQuery,
      success: GetAccountsAccountNumberTransactionsTotalFees200,
      error: [
        GetAccountsAccountNumberTransactionsTotalFees401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberTransactionsTotalFees403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberTransactionsTotalFees404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberTransactionsTotalFees429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getAccountsAccountNumberTransactionsTotalFees",
    )
    .annotate(OpenApi.Summary, "Get Total Fees For A Day")
    .annotate(
      OpenApi.Description,
      "Returns the total fees charged on an account for a single day. Pass `date` to choose the day (defaults to today). The response reports the aggregated fee amount and its direction via `total-fees-effect`.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberTransactionsId",
    "/accounts/:account_number/transactions/:id",
    {
      params: GetAccountsAccountNumberTransactionsIdPathParams,
      success: GetAccountsAccountNumberTransactionsId200,
      error: [
        GetAccountsAccountNumberTransactionsId401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberTransactionsId403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberTransactionsId404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberTransactionsId429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberTransactionsId")
    .annotate(OpenApi.Summary, "Get Transaction By ID")
    .annotate(
      OpenApi.Description,
      "Retrieves a single transaction on the account by its numeric transaction `id`. Use this to fetch the full detail of one ledger event after locating it in the list endpoint.",
    ),
) {}

class TransactionsGroup extends HttpApiGroup.make("transactions").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberTransactions",
    "/accounts/:account_number/transactions",
    {
      params: GetAccountsAccountNumberTransactionsPathParams,
      query: GetAccountsAccountNumberTransactionsQuery,
      success: GetAccountsAccountNumberTransactions200,
      error: [
        GetAccountsAccountNumberTransactions401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberTransactions403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberTransactions404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberTransactions429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberTransactions")
    .annotate(OpenApi.Summary, "List Account Transactions")
    .annotate(
      OpenApi.Description,
      "Returns a paginated list of an account's transactions — orders, cash movements, position transfers, dividends, interest, and other ledger events. Results default to descending order (newest first); use the query parameters to page, sort, and filter by date range, symbol, instrument type, action, or transaction type. Note that `type` and `types` are mutually exclusive — supply one or the other, not both.",
    ),
) {}

export class TastytradeTransactionsApi extends HttpApi.make(
  "TastytradeTransactionsApi",
)
  .annotate(OpenApi.Title, "Transactions")
  .annotate(OpenApi.Version, "11.9.0")
  .annotate(OpenApi.Description, "tastytrade Transactions API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(AccountsGroup, TransactionsGroup) {}
