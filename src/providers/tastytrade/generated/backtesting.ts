import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type EntryConditions = {
  readonly frequency?:
    | "every day"
    | "on specific days of the week"
    | "on exact days to expiration match";
  readonly specificDays?: globalThis.ReadonlyArray<number> | null;
  readonly maximumActiveTrials?: number | null;
  readonly maximumActiveTrialsBehavior?: "don't enter" | "close oldest";
  readonly minimumVIX?: number | null;
  readonly maximumVIX?: number | null;
} & { readonly [x: string]: Schema.Json };

export const EntryConditions = Schema.StructWithRest(
  Schema.Struct({
    frequency: Schema.optionalKey(
      Schema.Literals([
        "every day",
        "on specific days of the week",
        "on exact days to expiration match",
      ]).annotate({
        description:
          "How often to open new trials: `every day`, `on specific days of the week`, or `on exact days to expiration match`.",
        examples: ["every day"],
      }),
    ),
    specificDays: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.Int), Schema.Null]).annotate({
        description:
          "Days of the week on which to enter, used when `frequency` is `on specific days of the week`.",
      }),
    ),
    maximumActiveTrials: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description: "Maximum number of trials allowed open simultaneously.",
        examples: [5],
      }),
    ),
    maximumActiveTrialsBehavior: Schema.optionalKey(
      Schema.Literals(["don't enter", "close oldest"]).annotate({
        description:
          "What to do when the active-trial limit is reached: `don't enter` to skip the entry, or `close oldest` to free a slot.",
        examples: ["don't enter"],
      }),
    ),
    minimumVIX: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description: "Only open trials when the VIX is at or above this value.",
        examples: [15],
      }),
    ),
    maximumVIX: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description: "Only open trials when the VIX is at or below this value.",
        examples: [30],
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
    "Optional rules controlling when new trials are opened during the backtest, such as entry frequency, concurrency limits, and VIX bounds.",
  identifier: "EntryConditions",
});

export type ExitConditions = {
  readonly takeProfitPercentage?: number | null;
  readonly stopLossPercentage?: number | null;
  readonly afterDaysInTrade?: number | null;
  readonly atDaysToExpiration?: number | null;
  readonly minimumVIX?: number | null;
} & { readonly [x: string]: Schema.Json };

export const ExitConditions = Schema.StructWithRest(
  Schema.Struct({
    takeProfitPercentage: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Profit threshold for closing a trial, expressed as a percentage.",
        examples: [50],
      }),
    ),
    stopLossPercentage: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "Loss threshold for closing a trial, expressed as a percentage.",
        examples: [100],
      }),
    ),
    afterDaysInTrade: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description: "Close a trial after it has been open this many days.",
        examples: [21],
      }),
    ),
    atDaysToExpiration: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description: "Close a trial when this many days to expiration remain.",
        examples: [7],
      }),
    ),
    minimumVIX: Schema.optionalKey(
      Schema.Union([Schema.Int, Schema.Null]).annotate({
        description:
          "VIX threshold used as an exit condition for closing trials.",
        examples: [12],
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
    "Optional rules controlling when trials are closed during the backtest, such as profit/loss targets, time in trade, and days to expiration.",
  identifier: "ExitConditions",
});

export type BacktestPost = {
  readonly symbol?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly type: "equity" | "equity-option";
      readonly direction: "long" | "short";
      readonly side?: "call" | "put";
      readonly quantity: number;
      readonly strikeSelection:
        | "delta"
        | "percentageOTM"
        | "percentageOTMRelative"
        | "currentPriceOffset"
        | "currentPriceOffsetRelative"
        | "currentPriceExactOffsetRelative"
        | "premium";
      readonly strikeRelativeLeg?: number;
      readonly delta?: number;
      readonly percentageOTM?: number;
      readonly currentPriceOffset?: number;
      readonly premium?: number;
      readonly daysUntilExpiration: number;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly entryConditions?: EntryConditions;
  readonly exitConditions?: ExitConditions;
} & { readonly [x: string]: Schema.Json };

export const BacktestPost = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Underlying symbol the strategy trades. Confirm history exists for your date range via `GET /available-dates`.",
        examples: ["SPY"],
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "First date of the historical window to backtest, in ISO 8601 `YYYY-MM-DD` format.",
        examples: ["2022-01-01"],
        format: "date",
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Last date of the historical window to backtest, in ISO 8601 `YYYY-MM-DD` format.",
        examples: ["2022-12-31"],
        format: "date",
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals(["equity", "equity-option"]).annotate({
              description:
                "The instrument type for this leg: `equity` for shares or `equity-option` for an option contract.",
              examples: ["equity-option"],
            }),
            direction: Schema.Literals(["long", "short"]).annotate({
              description:
                "The position direction: `long` to buy, `short` to sell.",
              examples: ["short"],
            }),
            side: Schema.optionalKey(
              Schema.Literals(["call", "put"]).annotate({
                description:
                  "The option side, `call` or `put`. Only applicable when `type` is `equity-option`.",
                examples: ["put"],
              }),
            ),
            quantity: Schema.Number.annotate({
              description:
                "Number of contracts or shares (1-10 for options, 1-100 for stocks).",
              examples: [1],
            })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            strikeSelection: Schema.Literals([
              "delta",
              "percentageOTM",
              "percentageOTMRelative",
              "currentPriceOffset",
              "currentPriceOffsetRelative",
              "currentPriceExactOffsetRelative",
              "premium",
            ]).annotate({
              description:
                "How the strike is chosen for this leg. The accompanying value field depends on this: for example `delta` reads `delta`, `premium` reads `premium`.",
              examples: ["delta"],
            }),
            strikeRelativeLeg: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Index of the leg to use as reference when strike selection is relative to another leg.",
                examples: [0],
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            delta: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Delta value used when `strikeSelection` is `delta`, expressed as an integer from 1 to 100.",
                examples: [16],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(100).annotate({
                    expected: "a value less than or equal to 100",
                  }),
                ),
            ),
            percentageOTM: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Percentage out-of-the-money when `strikeSelection` is `percentageOTM` or `percentageOTMRelative` (for example 0.1 for 10% OTM, -0.1 for 10% ITM).",
                examples: [0.1],
              }).check(
                Schema.isFinite().annotate({ expected: "a finite number" }),
              ),
            ),
            currentPriceOffset: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Offset from current price when `strikeSelection` is a currentPriceOffset variant (max 50000).",
                examples: [5],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(50000).annotate({
                    expected: "a value less than or equal to 50000",
                  }),
                ),
            ),
            premium: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Target premium when `strikeSelection` is `premium` (max 50000).",
                examples: [2.5],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(50000).annotate({
                    expected: "a value less than or equal to 50000",
                  }),
                ),
            ),
            daysUntilExpiration: Schema.Number.annotate({
              description:
                "Number of days until expiration to target for this leg.",
              examples: [45],
            }).check(Schema.isInt().annotate({ expected: "an integer" })),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "One position in the strategy. The required fields are `type`, `direction`, `quantity`, `strikeSelection`, and `daysUntilExpiration`; `side` applies only to `equity-option` legs. The strike-related field you supply depends on `strikeSelection`.",
        }),
      ),
    ),
    entryConditions: Schema.optionalKey(EntryConditions),
    exitConditions: Schema.optionalKey(ExitConditions),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "The definition of a backtest to run: an underlying `symbol`, a historical `startDate`/`endDate` window, one or more strategy `legs`, and optional `entryConditions`/`exitConditions` controlling when trials open and close.",
  identifier: "BacktestPost",
});

export type Trial = {
  readonly openDateTime?: string;
  readonly closeDateTime?: string;
  readonly profitLoss?: number;
} & { readonly [x: string]: Schema.Json };

export const Trial = Schema.StructWithRest(
  Schema.Struct({
    openDateTime: Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp the trial opened, in ISO 8601 format.",
        examples: ["2022-01-03T14:30:00Z"],
      }),
    ),
    closeDateTime: Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp the trial closed, in ISO 8601 format.",
        examples: ["2022-01-20T20:00:00Z"],
      }),
    ),
    profitLoss: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Realized profit or loss for this trial.",
        examples: [128.5],
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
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
    "A single simulated trade within the backtest, with its open and close times and realized profit/loss.",
  identifier: "Trial",
});

export type Snapshot = {
  readonly dateTime?: string;
  readonly profitLoss?: number;
  readonly underlyingPrice?: number;
} & { readonly [x: string]: Schema.Json };

export const Snapshot = Schema.StructWithRest(
  Schema.Struct({
    dateTime: Schema.optionalKey(
      Schema.String.annotate({
        description: "Timestamp of this snapshot in ISO 8601 format.",
        examples: ["2022-01-03T14:30:00Z"],
      }),
    ),
    profitLoss: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Cumulative strategy profit or loss at this point in the run.",
        examples: [128.5],
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    underlyingPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Price of the underlying symbol at this point in the run.",
        examples: [477.71],
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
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
    "A single point in the backtest's time series, capturing strategy profit/loss and the underlying price at a given moment.",
  identifier: "Snapshot",
});

export type BacktestGet = {
  readonly id?: string;
  readonly symbol?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly type: "equity" | "equity-option";
      readonly direction: "long" | "short";
      readonly side?: "call" | "put";
      readonly quantity: number;
      readonly strikeSelection:
        | "delta"
        | "percentageOTM"
        | "percentageOTMRelative"
        | "currentPriceOffset"
        | "currentPriceOffsetRelative"
        | "currentPriceExactOffsetRelative"
        | "premium";
      readonly strikeRelativeLeg?: number;
      readonly delta?: number;
      readonly percentageOTM?: number;
      readonly currentPriceOffset?: number;
      readonly premium?: number;
      readonly daysUntilExpiration: number;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly entryConditions?: EntryConditions;
  readonly exitConditions?: ExitConditions;
  readonly ETA?: number;
  readonly progress?: number;
  readonly status?: "pending" | "running" | "completed";
  readonly statistics?: globalThis.ReadonlyArray<{
    readonly [x: string]: Schema.Json;
  }>;
  readonly trials?: globalThis.ReadonlyArray<Trial>;
  readonly snapshots?: globalThis.ReadonlyArray<Snapshot>;
  readonly notices?: globalThis.ReadonlyArray<string>;
} & { readonly [x: string]: Schema.Json };

export const BacktestGet = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Unique identifier for this backtest. Use it with `GET /backtests/{id}` to poll status and read results.",
        examples: ["b1f8c2a4-9e7d-4a31-8c6f-2d5e1a0b3c7e"],
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "Underlying symbol the strategy trades.",
        examples: ["SPY"],
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "First date of the backtested historical window, in ISO 8601 `YYYY-MM-DD` format.",
        examples: ["2022-01-01"],
        format: "date",
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Last date of the backtested historical window, in ISO 8601 `YYYY-MM-DD` format.",
        examples: ["2022-12-31"],
        format: "date",
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals(["equity", "equity-option"]).annotate({
              description:
                "The instrument type for this leg: `equity` for shares or `equity-option` for an option contract.",
              examples: ["equity-option"],
            }),
            direction: Schema.Literals(["long", "short"]).annotate({
              description:
                "The position direction: `long` to buy, `short` to sell.",
              examples: ["short"],
            }),
            side: Schema.optionalKey(
              Schema.Literals(["call", "put"]).annotate({
                description:
                  "The option side, `call` or `put`. Only applicable when `type` is `equity-option`.",
                examples: ["put"],
              }),
            ),
            quantity: Schema.Number.annotate({
              description:
                "Number of contracts or shares (1-10 for options, 1-100 for stocks).",
              examples: [1],
            })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(100).annotate({
                  expected: "a value less than or equal to 100",
                }),
              ),
            strikeSelection: Schema.Literals([
              "delta",
              "percentageOTM",
              "percentageOTMRelative",
              "currentPriceOffset",
              "currentPriceOffsetRelative",
              "currentPriceExactOffsetRelative",
              "premium",
            ]).annotate({
              description:
                "How the strike is chosen for this leg. The accompanying value field depends on this: for example `delta` reads `delta`, `premium` reads `premium`.",
              examples: ["delta"],
            }),
            strikeRelativeLeg: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Index of the leg to use as reference when strike selection is relative to another leg.",
                examples: [0],
              }).check(Schema.isInt().annotate({ expected: "an integer" })),
            ),
            delta: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Delta value used when `strikeSelection` is `delta`, expressed as an integer from 1 to 100.",
                examples: [16],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(100).annotate({
                    expected: "a value less than or equal to 100",
                  }),
                ),
            ),
            percentageOTM: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Percentage out-of-the-money when `strikeSelection` is `percentageOTM` or `percentageOTMRelative` (for example 0.1 for 10% OTM, -0.1 for 10% ITM).",
                examples: [0.1],
              }).check(
                Schema.isFinite().annotate({ expected: "a finite number" }),
              ),
            ),
            currentPriceOffset: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Offset from current price when `strikeSelection` is a currentPriceOffset variant (max 50000).",
                examples: [5],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(50000).annotate({
                    expected: "a value less than or equal to 50000",
                  }),
                ),
            ),
            premium: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Target premium when `strikeSelection` is `premium` (max 50000).",
                examples: [2.5],
              })
                .check(
                  Schema.isFinite().annotate({ expected: "a finite number" }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(50000).annotate({
                    expected: "a value less than or equal to 50000",
                  }),
                ),
            ),
            daysUntilExpiration: Schema.Number.annotate({
              description:
                "Number of days until expiration to target for this leg.",
              examples: [45],
            }).check(Schema.isInt().annotate({ expected: "an integer" })),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "One position in the strategy. The required fields are `type`, `direction`, `quantity`, `strikeSelection`, and `daysUntilExpiration`; `side` applies only to `equity-option` legs. The strike-related field you supply depends on `strikeSelection`.",
        }),
      ),
    ),
    entryConditions: Schema.optionalKey(EntryConditions),
    exitConditions: Schema.optionalKey(ExitConditions),
    ETA: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Estimated time remaining until the run completes. Use it to space out polls while the backtest is still running.",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    progress: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Completion progress of the run.",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    status: Schema.optionalKey(
      Schema.Literals(["pending", "running", "completed"]).annotate({
        description:
          "Current run state. Moves through `pending`, `running`, and `completed`; read results once it is `completed`.",
        examples: ["completed"],
      }),
    ),
    statistics: Schema.optionalKey(
      Schema.Array(
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ).annotate({
        description:
          "Aggregate performance metrics for the run, populated once the backtest completes.",
      }),
    ),
    trials: Schema.optionalKey(Schema.Array(Trial)),
    snapshots: Schema.optionalKey(Schema.Array(Snapshot)),
    notices: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "Conditional annotations appearing if specific conditions are met (for example overlapping ranges due to a stock split).",
        examples: [[]],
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
    "A backtest object returned when creating or polling a backtest. Includes the original definition plus run state (`status`, `progress`, `ETA`) and, once completed, the results in `statistics`, `trials`, `snapshots`, and `notices`.",
  identifier: "BacktestGet",
});

export type AvailableSymbolDates = {
  readonly symbol?: string;
  readonly startDate?: string;
  readonly endDate?: string;
} & { readonly [x: string]: Schema.Json };

export const AvailableSymbolDates = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The symbol with available history.",
        examples: ["SPY"],
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Earliest date with available backtest history for this symbol.",
        examples: ["2012-01-03"],
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Latest date with available backtest history for this symbol.",
        examples: ["2024-12-31"],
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
    "The inclusive range of historical dates available for backtesting a single symbol.",
  identifier: "AvailableSymbolDates",
});

export type GetUsersBacktests200 = globalThis.ReadonlyArray<string>;

export const GetUsersBacktests200 = Schema.Array(Schema.String);

export type PostBacktestsRequestJson = BacktestPost;

export const PostBacktestsRequestJson = BacktestPost;

export type PostBacktests200 = BacktestGet;

export const PostBacktests200 = BacktestGet;

export type PostBacktests201 = BacktestGet;

export const PostBacktests201 = BacktestGet;

export type GetBacktestsPathParams = { readonly id: string };

export const GetBacktestsPathParams = Schema.Struct({ id: Schema.String });

export type GetBacktests200 = BacktestGet;

export const GetBacktests200 = BacktestGet;

export type GetBacktestsLogsPathParams = { readonly id: string };

export const GetBacktestsLogsPathParams = Schema.Struct({ id: Schema.String });

export type CancelBacktestsPathParams = { readonly id: string };

export const CancelBacktestsPathParams = Schema.Struct({ id: Schema.String });

export type GetAvailableDates200 =
  globalThis.ReadonlyArray<AvailableSymbolDates>;

export const GetAvailableDates200 = Schema.Array(AvailableSymbolDates);

export type SimulateTradeRequestJson = {
  readonly underlying?: string;
  readonly startTime?: string;
  readonly endTime?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly symbol?: string;
      readonly direction?: "long" | "short";
      readonly quantity?: number;
    } & { readonly [x: string]: Schema.Json }
  >;
} & { readonly [x: string]: Schema.Json };

export const SimulateTradeRequestJson = Schema.StructWithRest(
  Schema.Struct({
    underlying: Schema.optionalKey(
      Schema.String.annotate({ description: "Underlying symbol of the trade" }),
    ),
    startTime: Schema.optionalKey(
      Schema.String.annotate({
        description: "Optionally, start time of the trade in ISO 8601 format.",
        format: "date-time",
      }),
    ),
    endTime: Schema.optionalKey(
      Schema.String.annotate({
        description: "Optionally, end time of the trade in ISO 8601 format.",
        format: "date-time",
      }),
    ),
    legs: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The leg symbol uses the tastytrade / OCC symbology convention - https://developer.tastytrade.com/api-overview/#tastytrade-symbology",
              }),
            ),
            direction: Schema.optionalKey(Schema.Literals(["long", "short"])),
            quantity: Schema.optionalKey(Schema.Int),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SimulateTrade200 = globalThis.ReadonlyArray<
  {
    readonly dateTime?: string;
    readonly price?: string;
    readonly effect?: "debit" | "credit";
    readonly underlyingPrice?: string;
    readonly delta?: string;
  } & { readonly [x: string]: Schema.Json }
>;

export const SimulateTrade200 = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      dateTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      price: Schema.optionalKey(Schema.String),
      effect: Schema.optionalKey(Schema.Literals(["debit", "credit"])),
      underlyingPrice: Schema.optionalKey(Schema.String),
      delta: Schema.optionalKey(Schema.String),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ),
);

class BacktestingGroup extends HttpApiGroup.make("backtesting").add(
  HttpApiEndpoint.get("getUsersBacktests", "/backtests", {
    success: GetUsersBacktests200,
    error: [
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "getUsersBacktests")
    .annotate(OpenApi.Summary, "List Your Backtests")
    .annotate(
      OpenApi.Description,
      "Returns the IDs of every backtest the authenticated user has submitted. Use an ID with `GET /backtests/{id}` to poll status or read results.",
    ),
  HttpApiEndpoint.post("postBacktests", "/backtests", {
    payload: [HttpApiSchema.NoContent, PostBacktestsRequestJson],
    success: [
      PostBacktests200,
      PostBacktests201.pipe(HttpApiSchema.status(201)),
    ],
    error: [
      HttpApiSchema.Empty(400).annotate({
        description:
          "The request body was malformed or did not match the backtest schema (for example a missing required leg field or an invalid `strikeSelection` value).",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(404).annotate({ description: "Backtest not found." }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
      HttpApiSchema.Empty(500).annotate({
        description: "Failed to process request",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "postBacktests")
    .annotate(OpenApi.Summary, "Create A Backtest")
    .annotate(
      OpenApi.Description,
      "Submits a backtest definition (underlying `symbol`, a `startDate`/`endDate` window, and one or more `legs`) and starts the run. A `201` means the backtest is pending and still running; a `200` means it is already completed. Either way the body includes an `id` to poll with `GET /backtests/{id}`.",
    ),
  HttpApiEndpoint.get("getBacktests", "/backtests/:id", {
    params: GetBacktestsPathParams,
    success: GetBacktests200,
    error: [
      HttpApiSchema.Empty(400).annotate({
        description: "The supplied backtest ID was malformed.",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(404).annotate({
        description: "No backtest exists with the supplied ID for this user.",
      }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Poll on an interval rather than tightly looping, and back off on 429.",
      }),
      HttpApiSchema.Empty(500).annotate({
        description: "Failed to process request",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "getBacktests")
    .annotate(OpenApi.Summary, "Get Backtest By ID")
    .annotate(
      OpenApi.Description,
      "Fetches a single backtest by its ID. Poll this endpoint to watch `status` move through `pending`, `running`, and `completed`; while it runs the object reports `progress` and an `ETA` you can use to space out polls. Once `completed`, read `statistics`, `trials`, `snapshots`, and `notices`.",
    ),
  HttpApiEndpoint.get("getBacktestsLogs", "/backtests/:id/logs", {
    params: GetBacktestsLogsPathParams,
    success: HttpApiSchema.Empty(200).annotate({
      description: "The execution log for the backtest.",
    }),
    error: [
      HttpApiSchema.Empty(400).annotate({
        description: "The supplied backtest ID was malformed.",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(404).annotate({
        description: "No backtest exists with the supplied ID for this user.",
      }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "getBacktestsLogs")
    .annotate(OpenApi.Summary, "Get Backtest Logs")
    .annotate(
      OpenApi.Description,
      "Returns the step-by-step execution logs for the specified backtest, useful for understanding how trials were opened and closed during the run.",
    ),
  HttpApiEndpoint.post("cancelBacktests", "/backtests/:id/cancel", {
    params: CancelBacktestsPathParams,
    success: HttpApiSchema.Empty(204).annotate({
      description: "The backtest was cancelled. No response body is returned.",
    }),
    error: [
      HttpApiSchema.Empty(400).annotate({
        description: "The supplied backtest ID was malformed.",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(404).annotate({
        description: "No backtest exists with the supplied ID for this user.",
      }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "cancelBacktests")
    .annotate(OpenApi.Summary, "Cancel A Running Backtest")
    .annotate(
      OpenApi.Description,
      "Stops a `pending` or `running` backtest early. Returns `204 No Content` on success. Useful for aborting a long run you no longer need.",
    ),
  HttpApiEndpoint.get("getAvailableDates", "/available-dates", {
    success: GetAvailableDates200,
    error: [
      HttpApiSchema.Empty(400).annotate({
        description: "The request was malformed.",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
      HttpApiSchema.Empty(500).annotate({
        description: "Failed to process request",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "getAvailableDates")
    .annotate(OpenApi.Summary, "List Available Date Ranges")
    .annotate(
      OpenApi.Description,
      "Returns each symbol with historical backtest data alongside the `startDate` and `endDate` of its available coverage. Call this before creating a backtest to confirm a symbol has history for your requested window.",
    ),
  HttpApiEndpoint.post("simulateTrade", "/simulate-trade", {
    payload: [HttpApiSchema.NoContent, SimulateTradeRequestJson],
    success: SimulateTrade200,
    error: [
      HttpApiSchema.Empty(400).annotate({
        description:
          "The request body was malformed, for example an invalid leg `symbol` or `direction`.",
      }),
      HttpApiSchema.Empty(401).annotate({ description: "Unauthorized." }),
      HttpApiSchema.Empty(404).annotate({
        description:
          "No history is available for the requested underlying or time range.",
      }),
      HttpApiSchema.Empty(429).annotate({
        description:
          "Request rate exceeded reasonable thresholds. Back off exponentially before retrying.",
      }),
    ],
  })
    .annotate(OpenApi.Identifier, "simulateTrade")
    .annotate(OpenApi.Summary, "Simulate A Single Trade")
    .annotate(
      OpenApi.Description,
      "Returns historical pricing for one trade without defining a full backtest. Supply an `underlying` and one or more `legs` (each leg uses tastytrade/OCC symbology), optionally bounded by `startTime`/`endTime`. The response is a time series of price points with the trade `effect` (debit or credit), `underlyingPrice`, and `delta`.",
    ),
) {}

export class TastytradeBacktestingApi extends HttpApi.make(
  "TastytradeBacktestingApi",
)
  .annotate(OpenApi.Title, "Backtesting")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Description, "tastytrade options backtester")
  .annotate(OpenApi.Servers, [
    {
      url: "https://backtester.vast.tastyworks.com",
      description: "Backtester API",
    },
  ])
  .add(BacktestingGroup) {}
