import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type CurrentPosition = {
  readonly "account-number"?: string;
  readonly symbol?: string;
  readonly "instrument-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly quantity?: number;
  readonly "quantity-direction"?: string;
  readonly "close-price"?: string;
  readonly "average-open-price"?: string;
  readonly "average-yearly-market-close-price"?: string;
  readonly "average-daily-market-close-price"?: string;
  readonly mark?: string;
  readonly "mark-price"?: string;
  readonly multiplier?: string;
  readonly "cost-effect"?: string;
  readonly "is-suppressed"?: boolean;
  readonly "is-frozen"?: boolean;
  readonly "restricted-quantity"?: number;
  readonly "expires-at"?: string;
  readonly "fixing-price"?: string;
  readonly "deliverable-type"?: string;
  readonly "realized-day-gain"?: string;
  readonly "realized-day-gain-effect"?: string;
  readonly "realized-day-gain-date"?: string;
  readonly "realized-today"?: string;
  readonly "realized-today-effect"?: string;
  readonly "realized-today-date"?: string;
  readonly "created-at"?: string;
  readonly "updated-at"?: string;
  readonly "order-id"?: number;
} & { readonly [x: string]: Schema.Json };

export const CurrentPosition = Schema.StructWithRest(
  Schema.Struct({
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number that holds this position.",
        examples: ["5WX01234"],
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Symbol of the position in tastytrade symbology. Covers equities (AAPL), OCC options, futures (/ESZ4), future options (./ESZ4 EW3U4 240920P5650), and crypto pairs.",
        examples: ["AAPL"],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument type of the position, for example Equity, Equity Option, Future, Future Option, or Cryptocurrency.",
        examples: ["Equity"],
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "The symbol of the underlying instrument, if applicable.",
        examples: ["AAPL"],
      }),
    ),
    quantity: Schema.optionalKey(Schema.Finite),
    "quantity-direction": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The side of the position. Zero means the position is closed.",
        examples: ["Long"],
      }),
    ),
    "close-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Price of the instrument at market close yesterday. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["282.48"],
        format: "decimal",
      }),
    ),
    "average-open-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A running average of the open price of the position. Cost basis for the unrealized gain since open calculation. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["288.7"],
        format: "decimal",
      }),
    ),
    "average-yearly-market-close-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cost basis for the unrealized year gain calculation (one unit since the end of last year). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["123.18"],
        format: "decimal",
      }),
    ),
    "average-daily-market-close-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cost basis for the unrealized day gain calculation (one unit since yesterday). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["282.48"],
        format: "decimal",
      }),
    ),
    mark: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Current quote mark. Populated when the include-marks query parameter is set. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["285.10"],
        format: "decimal",
      }),
    ),
    "mark-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Current quote mark price. Populated when the include-marks query parameter is set. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["285.10"],
        format: "decimal",
      }),
    ),
    multiplier: Schema.optionalKey(Schema.String),
    "cost-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A tastytrade-specific value categorizing the cost of the position: Credit, Debit, or None.",
        examples: ["Credit"],
      }),
    ),
    "is-suppressed": Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "This field is no longer in use and can be ignored.",
        examples: [false],
      }),
    ),
    "is-frozen": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates the rare case where an admin has frozen this position to protect a compromised account. Frozen positions are not adjustable or tradeable.",
        examples: [false],
      }),
    ),
    "restricted-quantity": Schema.optionalKey(Schema.Finite),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date and time at which the position expires. Applies to futures and options.",
        examples: ["2024-12-20T21:15:00.000+00:00"],
        format: "date-time",
      }),
    ),
    "fixing-price": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The fixing price for the instrument, where applicable. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "deliverable-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of deliverable for the position, where applicable.",
        examples: ["Equity"],
      }),
    ),
    "realized-day-gain": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Aggregate profit or loss on a realized (already closed) position for the current trading day, based on the position\'s opening mark for the day. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "realized-day-gain-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Direction of the realized day gain. Credit means positive gain, Debit means loss, None means neither.",
        examples: ["None"],
      }),
    ),
    "realized-day-gain-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date of the realized day gain. If it is not today's date, ignore realized-day-gain.",
        examples: ["2026-06-08"],
        format: "date",
      }),
    ),
    "realized-today": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total profit or loss realized from the position since it was opened. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "realized-today-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Direction of the realized today value. Credit means positive gain, Debit means loss, None means neither.",
        examples: ["None"],
      }),
    ),
    "realized-today-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date the realized today value occurred. If it is not today's date, ignore realized-today.",
        examples: ["2026-06-08"],
        format: "date",
      }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when the position was created.",
        examples: ["2022-08-22T17:56:51.872+00:00"],
        format: "date-time",
      }),
    ),
    "updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when the position was last updated.",
        examples: ["2026-06-08T21:49:54.095+00:00"],
        format: "date-time",
      }),
    ),
    "order-id": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Identifier of an associated order, where applicable.",
        examples: [123456],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
    "A single holding in an account. A quantity of 0 means the position is closed; closed positions are purged overnight. The model carries cost-basis fields (average-open-price, average-daily-market-close-price, average-yearly-market-close-price) used to compute profit/loss against a live mark, but no live P/L figure itself.",
  identifier: "CurrentPosition",
});

export type AccountBalance = {
  readonly "account-number"?: string;
  readonly currency?: string;
  readonly "cash-balance"?: string;
  readonly "long-equity-value"?: string;
  readonly "short-equity-value"?: string;
  readonly "long-derivative-value"?: string;
  readonly "short-derivative-value"?: string;
  readonly "long-futures-value"?: string;
  readonly "short-futures-value"?: string;
  readonly "long-futures-derivative-value"?: string;
  readonly "short-futures-derivative-value"?: string;
  readonly "long-margineable-value"?: string;
  readonly "short-margineable-value"?: string;
  readonly "margin-equity"?: string;
  readonly "equity-buying-power"?: string;
  readonly "derivative-buying-power"?: string;
  readonly "day-trading-buying-power"?: string;
  readonly "futures-margin-requirement"?: string;
  readonly "available-trading-funds"?: string;
  readonly "maintenance-requirement"?: string;
  readonly "maintenance-call-value"?: string;
  readonly "reg-t-call-value"?: string;
  readonly "day-trading-call-value"?: string;
  readonly "day-equity-call-value"?: string;
  readonly "net-liquidating-value"?: string;
  readonly "cash-available-to-withdraw"?: string;
  readonly "day-trade-excess"?: string;
  readonly "pending-cash"?: string;
  readonly "pending-cash-effect"?: string;
  readonly "long-cryptocurrency-value"?: string;
  readonly "short-cryptocurrency-value"?: string;
  readonly "cryptocurrency-margin-requirement"?: string;
  readonly "unsettled-cryptocurrency-fiat-amount"?: string;
  readonly "unsettled-cryptocurrency-fiat-effect"?: string;
  readonly "closed-loop-available-balance"?: string;
  readonly "equity-offering-margin-requirement"?: string;
  readonly "long-bond-value"?: string;
  readonly "bond-margin-requirement"?: string;
  readonly "used-derivative-buying-power"?: string;
  readonly "special-memorandum-account-value"?: string;
  readonly "special-memorandum-account-apex-adjustment"?: string;
  readonly "total-settle-balance"?: string;
  readonly "margin-settle-balance"?: string;
  readonly "cash-settle-balance"?: string;
  readonly "sma-equity-option-buying-power"?: string;
  readonly "snapshot-date"?: string;
  readonly "time-of-day"?: string;
  readonly "reg-t-margin-requirement"?: string;
  readonly "futures-overnight-margin-requirement"?: string;
  readonly "futures-intraday-margin-requirement"?: string;
  readonly "maintenance-excess"?: string;
  readonly "pending-margin-interest"?: string;
  readonly "apex-starting-day-margin-equity"?: string;
  readonly "buying-power-adjustment"?: string;
  readonly "buying-power-adjustment-effect"?: string;
  readonly "effective-cryptocurrency-buying-power"?: string;
  readonly "updated-at"?: string;
} & { readonly [x: string]: Schema.Json };

export const AccountBalance = Schema.StructWithRest(
  Schema.Struct({
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number this balance belongs to.",
        examples: ["5WX01234"],
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: "The currency of the balance. Defaults to USD.",
        examples: ["USD"],
      }),
    ),
    "cash-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Settled cash in the account. May be positive or negative. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["7218.997"],
        format: "decimal",
      }),
    ),
    "long-equity-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of long equity positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["24629.746"],
        format: "decimal",
      }),
    ),
    "short-equity-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of short equity positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "long-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of long derivative (options) positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "short-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of short derivative (options) positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "long-futures-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of long futures positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "short-futures-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of short futures positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "long-futures-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-futures-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-margineable-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-margineable-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "margin-equity": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The account\'s margin equity. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["32520.734"],
        format: "decimal",
      }),
    ),
    "equity-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Funds available to open equity positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["45657.048"],
        format: "decimal",
      }),
    ),
    "derivative-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Funds available to open derivative (options) positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["22828.524"],
        format: "decimal",
      }),
    ),
    "day-trading-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Funds available for day trades. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "futures-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "available-trading-funds": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "maintenance-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Margin the account must maintain against its current positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["9692.211"],
        format: "decimal",
      }),
    ),
    "maintenance-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "reg-t-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "day-trading-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "day-equity-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "net-liquidating-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total current value of the account, roughly the cash you would end up with if you closed every position. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["32520.734"],
        format: "decimal",
      }),
    ),
    "cash-available-to-withdraw": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cash that can be withdrawn right now. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["22828.53"],
        format: "decimal",
      }),
    ),
    "day-trade-excess": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "pending-cash": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cash mid-transfer that has not cleared. Usually 0.0. Check pending-cash-effect for direction. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "pending-cash-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Direction of pending-cash. Credit is an incoming deposit, Debit is an outgoing withdrawal, None means no pending cash.",
        examples: ["None"],
      }),
    ),
    "long-cryptocurrency-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of long cryptocurrency positions. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["671.991"],
        format: "decimal",
      }),
    ),
    "short-cryptocurrency-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "cryptocurrency-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "unsettled-cryptocurrency-fiat-amount": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "unsettled-cryptocurrency-fiat-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "closed-loop-available-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "equity-offering-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-bond-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "bond-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "used-derivative-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "special-memorandum-account-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "special-memorandum-account-apex-adjustment": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "total-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "margin-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "cash-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "sma-equity-option-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "snapshot-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The date this balance reflects.",
        examples: ["2026-06-08"],
        format: "date",
      }),
    ),
    "time-of-day": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "reg-t-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "futures-overnight-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "futures-intraday-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "maintenance-excess": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "pending-margin-interest": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "apex-starting-day-margin-equity": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "buying-power-adjustment": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "buying-power-adjustment-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "effective-cryptocurrency-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp when the balance was last updated.",
        examples: ["2026-06-08T01:10:30.928+00:00"],
        format: "date-time",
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
    "The single current balance object for an account. Describes monetary values such as cash-balance, net-liquidating-value, buying power, position values broken out by instrument type and side, and margin requirements.",
  identifier: "AccountBalance",
});

export type AccountBalanceSnapshot = {
  readonly "account-number"?: string;
  readonly currency?: string;
  readonly "cash-balance"?: string;
  readonly "long-equity-value"?: string;
  readonly "short-equity-value"?: string;
  readonly "long-derivative-value"?: string;
  readonly "short-derivative-value"?: string;
  readonly "long-futures-value"?: string;
  readonly "short-futures-value"?: string;
  readonly "long-futures-derivative-value"?: string;
  readonly "short-futures-derivative-value"?: string;
  readonly "long-margineable-value"?: string;
  readonly "short-margineable-value"?: string;
  readonly "margin-equity"?: string;
  readonly "equity-buying-power"?: string;
  readonly "derivative-buying-power"?: string;
  readonly "day-trading-buying-power"?: string;
  readonly "futures-margin-requirement"?: string;
  readonly "available-trading-funds"?: string;
  readonly "maintenance-requirement"?: string;
  readonly "maintenance-call-value"?: string;
  readonly "reg-t-call-value"?: string;
  readonly "day-trading-call-value"?: string;
  readonly "day-equity-call-value"?: string;
  readonly "net-liquidating-value"?: string;
  readonly "cash-available-to-withdraw"?: string;
  readonly "day-trade-excess"?: string;
  readonly "pending-cash"?: string;
  readonly "pending-cash-effect"?: string;
  readonly "long-cryptocurrency-value"?: string;
  readonly "short-cryptocurrency-value"?: string;
  readonly "cryptocurrency-margin-requirement"?: string;
  readonly "unsettled-cryptocurrency-fiat-amount"?: string;
  readonly "unsettled-cryptocurrency-fiat-effect"?: string;
  readonly "closed-loop-available-balance"?: string;
  readonly "equity-offering-margin-requirement"?: string;
  readonly "long-bond-value"?: string;
  readonly "bond-margin-requirement"?: string;
  readonly "used-derivative-buying-power"?: string;
  readonly "special-memorandum-account-value"?: string;
  readonly "special-memorandum-account-apex-adjustment"?: string;
  readonly "total-settle-balance"?: string;
  readonly "margin-settle-balance"?: string;
  readonly "cash-settle-balance"?: string;
  readonly "sma-equity-option-buying-power"?: string;
  readonly "snapshot-date"?: string;
  readonly "time-of-day"?: string;
} & { readonly [x: string]: Schema.Json };

export const AccountBalanceSnapshot = Schema.StructWithRest(
  Schema.Struct({
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account number this snapshot belongs to.",
        examples: ["5WX01234"],
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: "The currency of the snapshot. Defaults to USD.",
        examples: ["USD"],
      }),
    ),
    "cash-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Settled cash in the account at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["7218.997"],
        format: "decimal",
      }),
    ),
    "long-equity-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total value of long equity positions at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["24629.746"],
        format: "decimal",
      }),
    ),
    "short-equity-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-futures-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-futures-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-futures-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-futures-derivative-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-margineable-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-margineable-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "margin-equity": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The account\'s margin equity at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["32520.734"],
        format: "decimal",
      }),
    ),
    "equity-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Funds available to open equity positions at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["45657.048"],
        format: "decimal",
      }),
    ),
    "derivative-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Funds available to open derivative (options) positions at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["22828.524"],
        format: "decimal",
      }),
    ),
    "day-trading-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "futures-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "available-trading-funds": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "maintenance-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Margin the account must maintain against its positions at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["9692.211"],
        format: "decimal",
      }),
    ),
    "maintenance-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "reg-t-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "day-trading-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "day-equity-call-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "net-liquidating-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Total current value of the account at the time of the snapshot. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["32520.734"],
        format: "decimal",
      }),
    ),
    "cash-available-to-withdraw": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "day-trade-excess": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "pending-cash": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Cash mid-transfer that had not cleared at the time of the snapshot. Usually 0.0. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0"],
        format: "decimal",
      }),
    ),
    "pending-cash-effect": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Direction of pending-cash. Credit is an incoming deposit, Debit is an outgoing withdrawal, None means no pending cash.",
        examples: ["None"],
      }),
    ),
    "long-cryptocurrency-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-cryptocurrency-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "cryptocurrency-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "unsettled-cryptocurrency-fiat-amount": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "unsettled-cryptocurrency-fiat-effect": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "closed-loop-available-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "equity-offering-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-bond-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "bond-margin-requirement": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "used-derivative-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "special-memorandum-account-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "special-memorandum-account-apex-adjustment": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "total-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "margin-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "cash-settle-balance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "sma-equity-option-buying-power": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "snapshot-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The date on which the snapshot was captured.",
        examples: ["2026-06-08"],
        format: "date",
      }),
    ),
    "time-of-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Which daily snapshot this is: BOD (beginning of day) or EOD (end of day).",
        examples: ["EOD"],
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
    "A point-in-time copy of an account's balance. Captured twice a day: once in the morning (time-of-day BOD) and once after the equities market closes (EOD). Carries a subset of AccountBalance's monetary fields, identified by snapshot-date and time-of-day.",
  identifier: "AccountBalanceSnapshot",
});

export type GetAccountsAccountNumberPositionsPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberPositionsPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberPositionsQuery = {
  readonly "underlying-symbol"?: globalThis.ReadonlyArray<string>;
  readonly symbol?: string;
  readonly "instrument-type"?:
    | "Bond"
    | "Cryptocurrency"
    | "Currency Pair"
    | "Equity"
    | "Equity Offering"
    | "Equity Option"
    | "Future"
    | "Future Option"
    | "Index"
    | "Unknown"
    | "Warrant";
  readonly "include-closed-positions"?: boolean;
  readonly "underlying-product-code"?: string;
  readonly "partition-keys"?: globalThis.ReadonlyArray<string>;
  readonly "net-positions"?: boolean;
  readonly "include-marks"?: boolean;
};

export const GetAccountsAccountNumberPositionsQuery = Schema.Struct({
  "underlying-symbol": Schema.optionalKey(Schema.Array(Schema.String)),
  symbol: Schema.optionalKey(Schema.String),
  "instrument-type": Schema.optionalKey(
    Schema.Literals([
      "Bond",
      "Cryptocurrency",
      "Currency Pair",
      "Equity",
      "Equity Offering",
      "Equity Option",
      "Future",
      "Future Option",
      "Index",
      "Unknown",
      "Warrant",
    ]),
  ),
  "include-closed-positions": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  "underlying-product-code": Schema.optionalKey(Schema.String),
  "partition-keys": Schema.optionalKey(Schema.Array(Schema.String)),
  "net-positions": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  "include-marks": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetAccountsAccountNumberPositions200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<CurrentPosition>;
  } & { readonly [x: string]: Schema.Json };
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

export const GetAccountsAccountNumberPositions200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(CurrentPosition) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/positions"],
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

export type GetAccountsAccountNumberPositions401 = {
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

export const GetAccountsAccountNumberPositions401 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositions403 = {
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

export const GetAccountsAccountNumberPositions403 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositions404 = {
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

export const GetAccountsAccountNumberPositions404 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositions429 = {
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

export const GetAccountsAccountNumberPositions429 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberBalancesPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberBalancesPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberBalancesQuery = {
  readonly currency?: string;
};

export const GetAccountsAccountNumberBalancesQuery = Schema.Struct({
  currency: Schema.optionalKey(Schema.String.annotate({ default: "USD" })),
});

export type GetAccountsAccountNumberBalances200 = {
  readonly data: AccountBalance;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberBalances200 = Schema.StructWithRest(
  Schema.Struct({
    data: AccountBalance,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/balances"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberBalances401 = {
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

export const GetAccountsAccountNumberBalances401 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberBalances403 = {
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

export const GetAccountsAccountNumberBalances403 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberBalances404 = {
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

export const GetAccountsAccountNumberBalances404 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberBalances429 = {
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

export const GetAccountsAccountNumberBalances429 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberBalancesCurrencyPathParams = {
  readonly currency: string;
  readonly account_number: string;
};

export const GetAccountsAccountNumberBalancesCurrencyPathParams = Schema.Struct(
  { currency: Schema.String, account_number: Schema.String },
);

export type GetAccountsAccountNumberBalancesCurrency200 = {
  readonly data: AccountBalance;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberBalancesCurrency200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: AccountBalance,
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/balances/{currency}"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetAccountsAccountNumberBalancesCurrency401 = {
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

export const GetAccountsAccountNumberBalancesCurrency401 =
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

export type GetAccountsAccountNumberBalancesCurrency403 = {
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

export const GetAccountsAccountNumberBalancesCurrency403 =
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

export type GetAccountsAccountNumberBalancesCurrency404 = {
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

export const GetAccountsAccountNumberBalancesCurrency404 =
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

export type GetAccountsAccountNumberBalancesCurrency429 = {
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

export const GetAccountsAccountNumberBalancesCurrency429 =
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

export type GetAccountsAccountNumberBalanceSnapshotsPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberBalanceSnapshotsPathParams = Schema.Struct(
  { account_number: Schema.String },
);

export type GetAccountsAccountNumberBalanceSnapshotsQuery = {
  readonly "per-page"?: number;
  readonly "page-offset"?: number;
  readonly currency?: string;
  readonly "snapshot-date"?: string;
  readonly "time-of-day": "EOD" | "BOD";
  readonly "start-date"?: string;
  readonly "end-date"?: string;
};

export const GetAccountsAccountNumberBalanceSnapshotsQuery = Schema.Struct({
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
  "page-offset": Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ default: "USD" })),
  "snapshot-date": Schema.optionalKey(
    Schema.String.annotate({ format: "date" }),
  ),
  "time-of-day": Schema.Literals(["EOD", "BOD"]),
  "start-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
  "end-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
});

export type GetAccountsAccountNumberBalanceSnapshots200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<AccountBalanceSnapshot>;
  } & { readonly [x: string]: Schema.Json };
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

export const GetAccountsAccountNumberBalanceSnapshots200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.StructWithRest(
        Schema.Struct({ items: Schema.Array(AccountBalanceSnapshot) }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
      context: Schema.String.annotate({
        examples: ["/accounts/{account_number}/balance-snapshots"],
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

export type GetAccountsAccountNumberBalanceSnapshots401 = {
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

export const GetAccountsAccountNumberBalanceSnapshots401 =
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

export type GetAccountsAccountNumberBalanceSnapshots403 = {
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

export const GetAccountsAccountNumberBalanceSnapshots403 =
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

export type GetAccountsAccountNumberBalanceSnapshots404 = {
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

export const GetAccountsAccountNumberBalanceSnapshots404 =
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

export type GetAccountsAccountNumberBalanceSnapshots422 = {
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

export const GetAccountsAccountNumberBalanceSnapshots422 =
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
          code: "preflight_check_failure",
          message: "One or more preflight checks failed",
          errors: [
            {
              code: "preflight_check_failure",
              message: "A specific validation failed for this order.",
            },
          ],
        },
      },
    ],
  });

export type GetAccountsAccountNumberBalanceSnapshots429 = {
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

export const GetAccountsAccountNumberBalanceSnapshots429 =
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

class PositionsGroup extends HttpApiGroup.make("positions").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberPositions",
    "/accounts/:account_number/positions",
    {
      params: GetAccountsAccountNumberPositionsPathParams,
      query: GetAccountsAccountNumberPositionsQuery,
      success: GetAccountsAccountNumberPositions200,
      error: [
        GetAccountsAccountNumberPositions401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberPositions403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberPositions404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberPositions429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberPositions")
    .annotate(OpenApi.Summary, "List Account Positions")
    .annotate(
      OpenApi.Description,
      "Returns the account's positions. A position with a quantity of 0 is considered closed and is purged overnight, so by default only open positions are returned; pass include-closed-positions to include them. Filter by symbol, underlying-symbol, instrument-type, or underlying-product-code, and use net-positions to group by instrument type and symbol. The endpoint does not return live profit/loss or a mark unless include-marks is set; for up-to-date P/L, combine the cost-basis fields here with live quote data from streaming market data.",
    ),
) {}

class AccountsGroup extends HttpApiGroup.make("accounts").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberBalances",
    "/accounts/:account_number/balances",
    {
      params: GetAccountsAccountNumberBalancesPathParams,
      query: GetAccountsAccountNumberBalancesQuery,
      success: GetAccountsAccountNumberBalances200,
      error: [
        GetAccountsAccountNumberBalances401.pipe(HttpApiSchema.status(401)),
        GetAccountsAccountNumberBalances403.pipe(HttpApiSchema.status(403)),
        GetAccountsAccountNumberBalances404.pipe(HttpApiSchema.status(404)),
        GetAccountsAccountNumberBalances429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberBalances")
    .annotate(OpenApi.Summary, "Get Account Balances")
    .annotate(
      OpenApi.Description,
      "Returns the single current balance object for an account: cash, position values broken out by instrument type and side (for example long-equity-value, long-derivative-value, long-futures-value, long-cryptocurrency-value), buying power, margin requirements, and net-liquidating-value. Defaults to USD; pass currency to request a different currency balance.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberBalancesCurrency",
    "/accounts/:account_number/balances/:currency",
    {
      params: GetAccountsAccountNumberBalancesCurrencyPathParams,
      success: GetAccountsAccountNumberBalancesCurrency200,
      error: [
        GetAccountsAccountNumberBalancesCurrency401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberBalancesCurrency403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberBalancesCurrency404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberBalancesCurrency429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberBalancesCurrency")
    .annotate(OpenApi.Summary, "Get Account Balance By Currency")
    .annotate(
      OpenApi.Description,
      "Returns the current balance object for an account in a specific currency. Use this when an account holds more than one currency and you need the balance for one of them; for the default USD balance, the plural balances endpoint is sufficient.",
    ),
) {}

class BalanceSnapshotsGroup extends HttpApiGroup.make("balance-snapshots").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberBalanceSnapshots",
    "/accounts/:account_number/balance-snapshots",
    {
      params: GetAccountsAccountNumberBalanceSnapshotsPathParams,
      query: GetAccountsAccountNumberBalanceSnapshotsQuery,
      success: GetAccountsAccountNumberBalanceSnapshots200,
      error: [
        GetAccountsAccountNumberBalanceSnapshots401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberBalanceSnapshots403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberBalanceSnapshots404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberBalanceSnapshots422.pipe(
          HttpApiSchema.status(422),
        ),
        GetAccountsAccountNumberBalanceSnapshots429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberBalanceSnapshots")
    .annotate(OpenApi.Summary, "List Account Balance Snapshots")
    .annotate(
      OpenApi.Description,
      "Returns balance snapshots for an account; the response also includes the account's current balance object alongside the historical snapshots. A snapshot is captured twice a day: once in the morning (BOD) and once after the equities market closes (EOD). The required time-of-day parameter selects which snapshot. Optionally pass snapshot-date for a specific day, or start-date and end-date for a range; if no dates are given, the most recent snapshot is returned. Results are paginated via per-page and page-offset.",
    ),
) {}

export class TastytradeBalancesAndPositionsApi extends HttpApi.make(
  "TastytradeBalancesAndPositionsApi",
)
  .annotate(OpenApi.Title, "Balances and Positions")
  .annotate(OpenApi.Version, "4.38.2")
  .annotate(OpenApi.Description, "tastytrade Balances and Positions API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(PositionsGroup, AccountsGroup, BalanceSnapshotsGroup) {}
