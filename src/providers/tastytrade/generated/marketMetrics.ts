import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type MarketMetricInfo = {
  readonly symbol?: string;
  readonly "implied-volatility-index"?: string;
  readonly "implied-volatility-index-5-day-change"?: string;
  readonly "implied-volatility-percentile"?: string;
  readonly "liquidity-rank"?: string;
  readonly "liquidity-rating"?: number;
  readonly "option-expiration-implied-volatilities"?: globalThis.ReadonlyArray<
    {
      readonly "expiration-date"?: string;
      readonly "settlement-type"?: string;
      readonly "option-chain-type"?: string;
      readonly "implied-volatility"?: string;
      readonly "option-root-symbol"?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "implied-volatility-index-15-day"?: string;
  readonly "implied-volatility-index-rank"?: string;
  readonly "tos-implied-volatility-index-rank"?: string;
  readonly "tw-implied-volatility-index-rank"?: string;
  readonly "tos-implied-volatility-index-rank-updated-at"?: string;
  readonly "implied-volatility-index-rank-source"?: string;
  readonly "implied-volatility-updated-at"?: string;
  readonly "liquidity-value"?: string;
  readonly "created-at"?: string;
  readonly "updated-at"?: string;
  readonly "liquidity-running-state"?: {
    readonly sum?: string;
    readonly count?: number;
    readonly "started-at"?: string;
    readonly "updated-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly beta?: string;
  readonly "beta-updated-at"?: string;
  readonly "corr-spy-3month"?: string;
  readonly "dividend-rate-per-share"?: string;
  readonly "annual-dividend-per-share"?: string;
  readonly "dividend-yield"?: string;
  readonly "dividend-ex-date"?: string;
  readonly "dividend-next-date"?: string;
  readonly "dividend-pay-date"?: string;
  readonly "dividend-updated-at"?: string;
  readonly earnings?: {
    readonly visible?: boolean;
    readonly "expected-report-date"?: string;
    readonly estimated?: boolean;
    readonly "time-of-day"?: string;
    readonly "late-flag"?: number;
    readonly "quarter-end-date"?: string;
    readonly "actual-eps"?: string;
    readonly "consensus-estimate"?: string;
    readonly "updated-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "listed-market"?: string;
  readonly lendability?: string;
  readonly "borrow-rate"?: string;
  readonly "market-cap"?: number;
  readonly "implied-volatility-30-day"?: string;
  readonly "historical-volatility-30-day"?: string;
  readonly "historical-volatility-60-day"?: string;
  readonly "historical-volatility-90-day"?: string;
  readonly "iv-hv-30-day-difference"?: string;
  readonly "price-earnings-ratio"?: string;
  readonly "earnings-per-share"?: string;
  readonly sector?: string;
  readonly industry?: string;
} & { readonly [x: string]: Schema.Json };

export const MarketMetricInfo = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The underlying symbol these metrics describe, in tastytrade symbology.",
        examples: ["AAPL"],
      }),
    ),
    "implied-volatility-index": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The implied-volatility index of the underlying, as a decimal (0.3125 is 31.25%). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.3125"],
        format: "decimal",
      }),
    ),
    "implied-volatility-index-5-day-change": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 5-day change of the underlying\'s implied-volatility index, as a signed decimal difference (negative when the index fell). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["-0.0182"],
        format: "decimal",
      }),
    ),
    "implied-volatility-percentile": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The implied-volatility percentile of the underlying, as a decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.5210"],
        format: "decimal",
      }),
    ),
    "liquidity-rank": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The underlying\'s average `liquidity-value` divided by the `liquidity-value` of SPY, as a decimal. It is a ratio to that basis symbol and is not capped at 1. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.8123"],
        format: "decimal",
      }),
    ),
    "liquidity-rating": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The liquidity rating of the underlying, an integer from 1 to 4 where a higher number means more liquid. It is derived from `liquidity-rank`: below 0.0001 is 1, below 0.005 is 2, below 0.05 is 3, and anything higher is 4.",
        examples: [4],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "option-expiration-implied-volatilities": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            "expiration-date": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Option expiration date, in ISO-8601 (`YYYY-MM-DD`) format.",
                examples: ["2025-02-14"],
                format: "date",
              }),
            ),
            "settlement-type": Schema.optionalKey(
              Schema.String.annotate({
                description: "`AM` or `PM` settlement.",
                examples: ["PM"],
              }),
            ),
            "option-chain-type": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Option chain type: `Standard`, or a non-standard chain code such as `1` to `9`.",
                examples: ["Standard"],
              }),
            ),
            "implied-volatility": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Implied volatility of the option expiration, as a decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
                examples: ["0.3011"],
                format: "decimal",
              }),
            ),
            "option-root-symbol": Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Futures option series root (e.g. `EX3`), which tells apart futures series that share an expiration date and settlement type. Omitted for equities.",
                examples: ["EX3"],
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
      ).annotate({
        description:
          "Per-expiration implied-volatility data for the underlying's option chain, one entry per expiration date.",
      }),
    ),
    "implied-volatility-index-15-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 15-day implied-volatility index of the underlying, as a decimal. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.2980"],
        format: "decimal",
      }),
    ),
    "implied-volatility-index-rank": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The implied-volatility rank of the underlying, as a decimal. When `implied-volatility-index-rank-source` is `tos` this equals `tos-implied-volatility-index-rank`; otherwise it is the rank tastytrade calculated (also returned as `tw-implied-volatility-index-rank`). Replaces the older `implied-volatility-rank` name, which the service never returns. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.4567"],
        format: "decimal",
      }),
    ),
    "tos-implied-volatility-index-rank": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An externally supplied implied-volatility rank, as a decimal. It is the value `implied-volatility-index-rank` carries when `implied-volatility-index-rank-source` is `tos`. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.4567"],
        format: "decimal",
      }),
    ),
    "tw-implied-volatility-index-rank": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The implied-volatility rank calculated by tastytrade, as a decimal. Unlike `implied-volatility-index-rank`, it is not replaced by the `tos-` value. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.4021"],
        format: "decimal",
      }),
    ),
    "tos-implied-volatility-index-rank-updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "When `tos-implied-volatility-index-rank` was last updated, in ISO-8601 format.",
        examples: ["2025-02-10T15:36:32.792Z"],
        format: "date-time",
      }),
    ),
    "implied-volatility-index-rank-source": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Where `implied-volatility-index-rank` came from. The value `tos` means it was taken from `tos-implied-volatility-index-rank`.",
        examples: ["tos"],
      }),
    ),
    "implied-volatility-updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "When the implied-volatility figures were last updated, in ISO-8601 format.",
        examples: ["2025-02-10T14:48:43.831Z"],
        format: "date-time",
      }),
    ),
    "liquidity-value": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A measure of the underlying\'s liquidity. Replaces the older `liquidity` name, which the service never returns. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["12345.67"],
        format: "decimal",
      }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "When the metrics record was created, in ISO-8601 format.",
        examples: ["2025-01-20T18:02:42.831Z"],
        format: "date-time",
      }),
    ),
    "updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "When the metrics record was last updated, in ISO-8601 format.",
        examples: ["2025-02-10T15:36:32.971Z"],
        format: "date-time",
      }),
    ),
    "liquidity-running-state": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          sum: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sum of the `liquidity-value` readings recorded since `started-at`. Decimal value serialized as a JSON string (e.g. "150.25").',
              examples: ["234567.73"],
              format: "decimal",
            }),
          ),
          count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Number of readings in `sum`. Always present, `0` when none have been recorded.",
              examples: [19],
            }).check(Schema.isInt().annotate({ expected: "an integer" })),
          ),
          "started-at": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When the current accumulation started, in ISO-8601 format.",
              examples: ["2025-02-03T10:00:17.388Z"],
              format: "date-time",
            }),
          ),
          "updated-at": Schema.optionalKey(
            Schema.String.annotate({
              description: "When a reading was last added, in ISO-8601 format.",
              examples: ["2025-02-10T14:48:43.831Z"],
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
          "Running total of the underlying's `liquidity-value` readings since `started-at`. `sum` divided by `count` is the average that `liquidity-rank` uses; the service resets the state to zero when it recomputes the rank and rating.",
      }),
    ),
    beta: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The underlying\'s beta. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.2544"],
        format: "decimal",
      }),
    ),
    "beta-updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "When `beta` was last updated, in ISO-8601 format.",
        examples: ["2025-02-04T17:00:47.320Z"],
        format: "date-time",
      }),
    ),
    "corr-spy-3month": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The underlying\'s 3-month correlation to SPY. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.55"],
        format: "decimal",
      }),
    ),
    "dividend-rate-per-share": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The dividend rate per share. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
      }),
    ),
    "annual-dividend-per-share": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The annual dividend per share. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.00"],
        format: "decimal",
      }),
    ),
    "dividend-yield": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The dividend yield, as a decimal (0.0045 is 0.45%). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.0045"],
        format: "decimal",
      }),
    ),
    "dividend-ex-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The dividend ex-date, in ISO-8601 (`YYYY-MM-DD`) format.",
        examples: ["2025-02-10"],
        format: "date",
      }),
    ),
    "dividend-next-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The next dividend date, in ISO-8601 (`YYYY-MM-DD`) format.",
        examples: ["2025-05-12"],
        format: "date",
      }),
    ),
    "dividend-pay-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The dividend pay date, in ISO-8601 (`YYYY-MM-DD`) format.",
        examples: ["2025-02-13"],
        format: "date",
      }),
    ),
    "dividend-updated-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "When the dividend fields were last updated, in ISO-8601 format.",
        examples: ["2025-02-10T09:00:00.000Z"],
        format: "date-time",
      }),
    ),
    earnings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the earnings data is visible. Always present inside `earnings`.",
              examples: [true],
            }),
          ),
          "expected-report-date": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The expected earnings report date, in ISO-8601 (`YYYY-MM-DD`) format.",
              examples: ["2025-04-24"],
              format: "date",
            }),
          ),
          estimated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the report date is an estimate. Always present inside `earnings`.",
              examples: [false],
            }),
          ),
          "time-of-day": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When in the trading day the report is released: `BTO` (before the open), `DMT` (during market time) or `AMC` (after market close).",
              examples: ["AMC"],
            }),
          ),
          "late-flag": Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "Late-report indicator, as an integer. Always present inside `earnings`.",
              examples: [0],
            }).check(Schema.isInt().annotate({ expected: "an integer" })),
          ),
          "quarter-end-date": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The end date of the reported quarter, in ISO-8601 (`YYYY-MM-DD`) format.",
              examples: ["2025-03-29"],
              format: "date",
            }),
          ),
          "actual-eps": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reported earnings per share. Decimal value serialized as a JSON string (e.g. "150.25").',
              examples: ["1.64"],
              format: "decimal",
            }),
          ),
          "consensus-estimate": Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The consensus earnings-per-share estimate. Decimal value serialized as a JSON string (e.g. "150.25").',
              examples: ["1.60"],
              format: "decimal",
            }),
          ),
          "updated-at": Schema.optionalKey(
            Schema.String.annotate({
              description:
                "When the earnings data was last updated, in ISO-8601 format.",
              examples: ["2025-01-30T13:00:16.249Z"],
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
        description: "The underlying's next or most recent earnings report.",
      }),
    ),
    "listed-market": Schema.optionalKey(
      Schema.String.annotate({
        description: "A market code for where the underlying is listed.",
        examples: ["XNAS"],
      }),
    ),
    lendability: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The borrow status of the underlying: `Easy To Borrow`, `Locate Required` or `Preborrow`.",
        examples: ["Easy To Borrow"],
      }),
    ),
    "borrow-rate": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The borrow rate, as a percentage (0.25 is 0.25%). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
      }),
    ),
    "market-cap": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The underlying's market capitalization, as an integer in whole units (for example `2000000000000` for two trillion). Always present: `0` means no market capitalization has been recorded for the underlying.",
        examples: [3400000000000],
        format: "int64",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "implied-volatility-30-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 30-day implied volatility, as a percentage (31.40 is 31.40%). Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["31.40"],
        format: "decimal",
      }),
    ),
    "historical-volatility-30-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 30-day historical volatility, as a percentage. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["24.17"],
        format: "decimal",
      }),
    ),
    "historical-volatility-60-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 60-day historical volatility, as a percentage. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["26.82"],
        format: "decimal",
      }),
    ),
    "historical-volatility-90-day": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 90-day historical volatility, as a percentage. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["27.08"],
        format: "decimal",
      }),
    ),
    "iv-hv-30-day-difference": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The 30-day implied volatility minus the 30-day historical volatility, as a percentage-point difference. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["7.23"],
        format: "decimal",
      }),
    ),
    "price-earnings-ratio": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The price-to-earnings ratio. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["34.20"],
        format: "decimal",
      }),
    ),
    "earnings-per-share": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The underlying\'s earnings per share. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["6.43"],
        format: "decimal",
      }),
    ),
    sector: Schema.optionalKey(
      Schema.String.annotate({
        description: "The underlying's sector classification.",
        examples: ["Technology"],
      }),
    ),
    industry: Schema.optionalKey(
      Schema.String.annotate({
        description: "The underlying's industry classification.",
        examples: ["Consumer Electronics"],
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
    "Volatility and liquidity metrics for a single underlying, including the underlying's implied-volatility index and rank/percentile, liquidity measures, per-expiration option implied volatilities, and beta, dividend, earnings and fundamentals data. Returned by `GET /market-metrics`. Decimal values are JSON strings. Fields described as a decimal carry a percentage divided by 100 (`0.3125` is 31.25%) and are not limited to the 0-1 range; fields described as a percentage carry the percent number itself (`6.14` is 6.14%). A field the service has no value for is normally omitted rather than sent as `null`, but a few are always written even with no data: `market-cap` (`0` when none is recorded), `liquidity-running-state.count`, and `earnings.visible`, `earnings.estimated` and `earnings.late-flag`.",
  identifier: "MarketMetricInfo",
});

export type DividendInfo = {
  readonly "occurred-date"?: string;
  readonly amount?: string;
} & { readonly [x: string]: Schema.Json };

export const DividendInfo = Schema.StructWithRest(
  Schema.Struct({
    "occurred-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date the dividend occurred, in ISO-8601 (`YYYY-MM-DD`) format.",
        examples: ["2025-02-10"],
        format: "date",
      }),
    ),
    amount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The dividend amount paid per share. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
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
    "A single historical dividend record for an underlying — the date the dividend occurred and the per-share amount. Returned as an array by `GET /market-metrics/historic-corporate-events/dividends/{symbol}`.",
  identifier: "DividendInfo",
});

export type EarningsInfo = {
  readonly "occurred-date"?: string;
  readonly eps?: string;
} & { readonly [x: string]: Schema.Json };

export const EarningsInfo = Schema.StructWithRest(
  Schema.Struct({
    "occurred-date": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The date of the earnings announcement, in ISO-8601 (`YYYY-MM-DD`) format.",
        examples: ["2025-01-30"],
        format: "date",
      }),
    ),
    eps: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The reported earnings per share for the announcement. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["2.40"],
        format: "decimal",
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
    "A single historical earnings record for an underlying — the announcement date and reported earnings per share. Returned as an array by `GET /market-metrics/historic-corporate-events/earnings-reports/{symbol}`.",
  identifier: "EarningsInfo",
});

export type GetMarketMetricsIndexQuery = { readonly symbols: string };

export const GetMarketMetricsIndexQuery = Schema.Struct({
  symbols: Schema.String,
});

export type GetMarketMetricsIndex200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<MarketMetricInfo>;
  } & { readonly [x: string]: Schema.Json };
  readonly context?: string;
  readonly pagination?: {
    readonly "per-page"?: number;
    readonly "page-offset"?: number;
    readonly "item-offset"?: number;
    readonly "total-items"?: number;
    readonly "total-pages"?: number;
    readonly "current-item-count"?: number;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const GetMarketMetricsIndex200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(MarketMetricInfo) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.optionalKey(
      Schema.String.annotate({ examples: ["/market-metrics"] }),
    ),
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

export type GetMarketMetricsIndex401 = {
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

export const GetMarketMetricsIndex401 = Schema.StructWithRest(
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

export type GetMarketMetricsIndex403 = {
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

export const GetMarketMetricsIndex403 = Schema.StructWithRest(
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

export type GetMarketMetricsIndex422 = {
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

export const GetMarketMetricsIndex422 = Schema.StructWithRest(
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

export type GetMarketMetricsIndex429 = {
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

export const GetMarketMetricsIndex429 = Schema.StructWithRest(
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

export type GetMarketMetricsDividendsSymbolPathParams = {
  readonly symbol: string;
};

export const GetMarketMetricsDividendsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetMarketMetricsDividendsSymbol200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<DividendInfo> } & {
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

export const GetMarketMetricsDividendsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(DividendInfo) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: [
        "/market-metrics/historic-corporate-events/dividends/{symbol}",
      ],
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

export type GetMarketMetricsDividendsSymbol401 = {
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

export const GetMarketMetricsDividendsSymbol401 = Schema.StructWithRest(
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

export type GetMarketMetricsDividendsSymbol403 = {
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

export const GetMarketMetricsDividendsSymbol403 = Schema.StructWithRest(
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

export type GetMarketMetricsDividendsSymbol404 = {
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

export const GetMarketMetricsDividendsSymbol404 = Schema.StructWithRest(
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

export type GetMarketMetricsDividendsSymbol429 = {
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

export const GetMarketMetricsDividendsSymbol429 = Schema.StructWithRest(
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

export type GetMarketMetricsEarningsSymbolPathParams = {
  readonly symbol: string;
};

export const GetMarketMetricsEarningsSymbolPathParams = Schema.Struct({
  symbol: Schema.String,
});

export type GetMarketMetricsEarningsSymbolQuery = {
  readonly "start-date": string;
  readonly "end-date"?: string;
};

export const GetMarketMetricsEarningsSymbolQuery = Schema.Struct({
  "start-date": Schema.String.annotate({ format: "date" }),
  "end-date": Schema.optionalKey(Schema.String.annotate({ format: "date" })),
});

export type GetMarketMetricsEarningsSymbol200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<EarningsInfo> } & {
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

export const GetMarketMetricsEarningsSymbol200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(EarningsInfo) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: [
        "/market-metrics/historic-corporate-events/earnings-reports/{symbol}",
      ],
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

export type GetMarketMetricsEarningsSymbol401 = {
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

export const GetMarketMetricsEarningsSymbol401 = Schema.StructWithRest(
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

export type GetMarketMetricsEarningsSymbol403 = {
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

export const GetMarketMetricsEarningsSymbol403 = Schema.StructWithRest(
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

export type GetMarketMetricsEarningsSymbol404 = {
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

export const GetMarketMetricsEarningsSymbol404 = Schema.StructWithRest(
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

export type GetMarketMetricsEarningsSymbol422 = {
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

export const GetMarketMetricsEarningsSymbol422 = Schema.StructWithRest(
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

export type GetMarketMetricsEarningsSymbol429 = {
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

export const GetMarketMetricsEarningsSymbol429 = Schema.StructWithRest(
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

class MarketMetricsGroup extends HttpApiGroup.make("market-metrics").add(
  HttpApiEndpoint.get("getMarketMetricsIndex", "/market-metrics", {
    query: GetMarketMetricsIndexQuery,
    success: GetMarketMetricsIndex200,
    error: [
      GetMarketMetricsIndex401.pipe(HttpApiSchema.status(401)),
      GetMarketMetricsIndex403.pipe(HttpApiSchema.status(403)),
      GetMarketMetricsIndex422.pipe(HttpApiSchema.status(422)),
      GetMarketMetricsIndex429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getMarketMetricsIndex")
    .annotate(OpenApi.Summary, "Get Market Metrics By Symbols")
    .annotate(
      OpenApi.Description,
      "Returns volatility and liquidity metrics for one or more underlyings in a single read-only request. Pass a comma-separated `symbols` query list (e.g. `?symbols=AAPL,FB,BRK%2FB`); each underlying is returned as a `MarketMetricInfo` object including IV index, IV rank/percentile, liquidity ratings, and per-expiration option implied volatilities. This is a snapshot endpoint.",
    ),
  HttpApiEndpoint.get(
    "getMarketMetricsDividendsSymbol",
    "/market-metrics/historic-corporate-events/dividends/:symbol",
    {
      params: GetMarketMetricsDividendsSymbolPathParams,
      success: GetMarketMetricsDividendsSymbol200,
      error: [
        GetMarketMetricsDividendsSymbol401.pipe(HttpApiSchema.status(401)),
        GetMarketMetricsDividendsSymbol403.pipe(HttpApiSchema.status(403)),
        GetMarketMetricsDividendsSymbol404.pipe(HttpApiSchema.status(404)),
        GetMarketMetricsDividendsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketMetricsDividendsSymbol")
    .annotate(OpenApi.Summary, "Get Historical Dividends")
    .annotate(
      OpenApi.Description,
      "Returns the historical dividend schedule for a single underlying identified by the `symbol` path parameter. Each entry reports the date the dividend occurred and the per-share amount, useful for reconciling payouts or estimating yield.",
    ),
  HttpApiEndpoint.get(
    "getMarketMetricsEarningsSymbol",
    "/market-metrics/historic-corporate-events/earnings-reports/:symbol",
    {
      params: GetMarketMetricsEarningsSymbolPathParams,
      query: GetMarketMetricsEarningsSymbolQuery,
      success: GetMarketMetricsEarningsSymbol200,
      error: [
        GetMarketMetricsEarningsSymbol401.pipe(HttpApiSchema.status(401)),
        GetMarketMetricsEarningsSymbol403.pipe(HttpApiSchema.status(403)),
        GetMarketMetricsEarningsSymbol404.pipe(HttpApiSchema.status(404)),
        GetMarketMetricsEarningsSymbol422.pipe(HttpApiSchema.status(422)),
        GetMarketMetricsEarningsSymbol429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketMetricsEarningsSymbol")
    .annotate(OpenApi.Summary, "Get Historical Earnings Reports")
    .annotate(
      OpenApi.Description,
      "Returns historical earnings announcements for a single underlying identified by the `symbol` path parameter. Use the required `start-date` query parameter to bound the window from that date until now, and the optional `end-date` to cap the upper bound. Each entry reports the announcement date and reported earnings per share.",
    ),
) {}

export class TastytradeMarketMetricsApi extends HttpApi.make(
  "TastytradeMarketMetricsApi",
)
  .annotate(OpenApi.Title, "Market Metrics")
  .annotate(OpenApi.Version, "1.9.1")
  .annotate(OpenApi.Description, "tastytrade Market Metrics API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(MarketMetricsGroup) {}
