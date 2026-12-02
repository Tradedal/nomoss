import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type InstrumentKey = {
  readonly symbol?: string;
  readonly instrumentType?:
    | "Bond"
    | "Cryptocurrency"
    | "Equity"
    | "Equity Offering"
    | "Equity Option"
    | "Fixed Income Security"
    | "Future"
    | "Future Option"
    | "Index"
    | "Liquidity Pool"
    | "Mutual Fund"
    | "Unknown";
} & { readonly [x: string]: Schema.Json };

export const InstrumentKey = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The instrument's symbol in tastytrade symbology.",
        examples: ["AAPL"],
      }),
    ),
    instrumentType: Schema.optionalKey(
      Schema.Literals([
        "Bond",
        "Cryptocurrency",
        "Equity",
        "Equity Offering",
        "Equity Option",
        "Fixed Income Security",
        "Future",
        "Future Option",
        "Index",
        "Liquidity Pool",
        "Mutual Fund",
        "Unknown",
      ]).annotate({
        description: "The type of the instrument.",
        examples: ["Equity"],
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
    "A compact identifier for an instrument, pairing its symbol with its instrument type.",
  identifier: "InstrumentKey",
});

export type Instrument = {
  readonly symbol?: string;
  readonly instrumentType?:
    | "Bond"
    | "Cryptocurrency"
    | "Equity"
    | "Equity Offering"
    | "Equity Option"
    | "Fixed Income Security"
    | "Future"
    | "Future Option"
    | "Index"
    | "Liquidity Pool"
    | "Mutual Fund"
    | "Unknown";
  readonly instrumentKey?: InstrumentKey;
  readonly underlyingInstrument?: Instrument;
  readonly rootSymbol?: string;
  readonly exchange?:
    | "EQUITY"
    | "SMALLS"
    | "CME"
    | "CFE"
    | "CBOED"
    | "BOND"
    | "CRYPTOCURRENCY"
    | "EQUITY_OFFERING"
    | "UNKNOWN";
} & { readonly [x: string]: Schema.Json };

export const Instrument = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The instrument's symbol in tastytrade symbology.",
        examples: ["AAPL"],
      }),
    ),
    instrumentType: Schema.optionalKey(
      Schema.Literals([
        "Bond",
        "Cryptocurrency",
        "Equity",
        "Equity Offering",
        "Equity Option",
        "Fixed Income Security",
        "Future",
        "Future Option",
        "Index",
        "Liquidity Pool",
        "Mutual Fund",
        "Unknown",
      ]).annotate({
        description: "The type of the instrument.",
        examples: ["Equity"],
      }),
    ),
    instrumentKey: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<InstrumentKey> => InstrumentKey).annotate(
        {
          description:
            "Compact key (symbol plus instrument type) uniquely identifying this instrument.",
        },
      ),
    ),
    underlyingInstrument: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<Instrument> => Instrument).annotate({
        description:
          "For derivatives such as options, the underlying instrument the contract derives from.",
      }),
    ),
    rootSymbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Root symbol shared by related contracts (for example, the product root of a future or option).",
        examples: ["/CL"],
      }),
    ),
    exchange: Schema.optionalKey(
      Schema.Literals([
        "EQUITY",
        "SMALLS",
        "CME",
        "CFE",
        "CBOED",
        "BOND",
        "CRYPTOCURRENCY",
        "EQUITY_OFFERING",
        "UNKNOWN",
      ]).annotate({
        description: "The exchange or venue category the instrument trades on.",
        examples: ["EQUITY"],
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
    "Describes a tradable instrument and, for derivatives, its underlying. Used to identify the security a quote applies to.",
  identifier: "Instrument",
});

export type MarketData = {
  readonly symbol?: string;
  readonly instrumentType?:
    | "Bond"
    | "Cryptocurrency"
    | "Equity"
    | "Equity Offering"
    | "Equity Option"
    | "Fixed Income Security"
    | "Future"
    | "Future Option"
    | "Index"
    | "Liquidity Pool"
    | "Mutual Fund"
    | "Unknown";
  readonly updatedAt?: string;
  readonly bid?: string;
  readonly bidSize?: string;
  readonly ask?: string;
  readonly askSize?: string;
  readonly mid?: string;
  readonly mark?: string;
  readonly last?: string;
  readonly lastExt?: string;
  readonly lastMkt?: string;
  readonly beta?: string;
  readonly dividendAmount?: string;
  readonly dividendFrequency?: string;
  readonly open?: string;
  readonly dayHighPrice?: string;
  readonly dayLowPrice?: string;
  readonly close?: string;
  readonly closePriceType?:
    | "Unknown"
    | "Regular"
    | "Indicative"
    | "Preliminary"
    | "Final";
  readonly prevClose?: string;
  readonly prevClosePriceType?:
    | "Unknown"
    | "Regular"
    | "Indicative"
    | "Preliminary"
    | "Final";
  readonly summaryDate?: string;
  readonly prevCloseDate?: string;
  readonly lowLimitPrice?: string;
  readonly highLimitPrice?: string;
  readonly tradingHaltedReason?: string;
  readonly haltStartTime?: number;
  readonly haltEndTime?: number;
  readonly yearLowPrice?: string;
  readonly yearHighPrice?: string;
  readonly volume?: string;
  readonly tradingHalted?: boolean;
  readonly lastTradeTime?: number;
  readonly dayOpen?: string;
  readonly dayHigh?: string;
  readonly dayLow?: string;
  readonly dayClose?: string;
  readonly prevDayClose?: string;
  readonly instrument?: Instrument;
} & { readonly [x: string]: Schema.Json };

export const MarketData = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The security symbol in tastytrade symbology (e.g. `AAPL` for an equity, `BTC/USD` for a crypto pair, `/CLM5` for a future).",
        examples: ["AAPL"],
      }),
    ),
    instrumentType: Schema.optionalKey(
      Schema.Literals([
        "Bond",
        "Cryptocurrency",
        "Equity",
        "Equity Offering",
        "Equity Option",
        "Fixed Income Security",
        "Future",
        "Future Option",
        "Index",
        "Liquidity Pool",
        "Mutual Fund",
        "Unknown",
      ]).annotate({
        description: "The instrument type of the quoted security.",
        examples: ["Equity"],
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 timestamp of when this quote was last updated.",
        examples: ["2025-04-29T21:33:25.535Z"],
        format: "date-time",
      }),
    ),
    bid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Current best bid price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.55"],
        format: "decimal",
      }),
    ),
    bidSize: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Size available at the best bid. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["2.0"],
        format: "decimal",
      }),
    ),
    ask: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Current best ask price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.6"],
        format: "decimal",
      }),
    ),
    askSize: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Size available at the best ask. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.0"],
        format: "decimal",
      }),
    ),
    mid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Midpoint between the best bid and best ask. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.575"],
        format: "decimal",
      }),
    ),
    mark: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Mark price used for valuation. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.55"],
        format: "decimal",
      }),
    ),
    last: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last traded price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.511"],
        format: "decimal",
      }),
    ),
    lastExt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last traded price including extended-hours trading. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["211.05"],
        format: "decimal",
      }),
    ),
    lastMkt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Last price reported by the regular/primary market. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["211.21"],
        format: "decimal",
      }),
    ),
    beta: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Beta of the security relative to the market. Typically present for equities. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["1.260672228"],
        format: "decimal",
      }),
    ),
    dividendAmount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Per-share dividend amount. Typically present for dividend-paying equities. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["0.25"],
        format: "decimal",
      }),
    ),
    dividendFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of dividend payments per year. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["4.0"],
        format: "decimal",
      }),
    ),
    open: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Opening price for the current session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["208.693"],
        format: "decimal",
      }),
    ),
    dayHighPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Highest traded price during the current session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["212.24"],
        format: "decimal",
      }),
    ),
    dayLowPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Lowest traded price during the current session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["208.37"],
        format: "decimal",
      }),
    ),
    close: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Closing price for the most recent completed session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["211.21"],
        format: "decimal",
      }),
    ),
    closePriceType: Schema.optionalKey(
      Schema.Literals([
        "Unknown",
        "Regular",
        "Indicative",
        "Preliminary",
        "Final",
      ]).annotate({
        description:
          "Qualifier indicating how the close price was derived. Values are serialized in title case on the wire (e.g. `Final`, `Regular`).",
        examples: ["Final"],
      }),
    ),
    prevClose: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Closing price of the prior session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["210.14"],
        format: "decimal",
      }),
    ),
    prevClosePriceType: Schema.optionalKey(
      Schema.Literals([
        "Unknown",
        "Regular",
        "Indicative",
        "Preliminary",
        "Final",
      ]).annotate({
        description:
          "Qualifier indicating how the previous close price was derived. Values are serialized in title case on the wire (e.g. `Final`, `Regular`).",
        examples: ["Final"],
      }),
    ),
    summaryDate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Session date the summary (close, day high/low) pricing applies to.",
        examples: ["2025-04-29"],
        format: "date",
      }),
    ),
    prevCloseDate: Schema.optionalKey(
      Schema.String.annotate({
        description: "Session date the previous close applies to.",
        examples: ["2025-04-28"],
        format: "date",
      }),
    ),
    lowLimitPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Lower trading-band limit price for the session, when applicable. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["189.77"],
        format: "decimal",
      }),
    ),
    highLimitPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Upper trading-band limit price for the session, when applicable. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["231.94"],
        format: "decimal",
      }),
    ),
    tradingHaltedReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Reason a trading halt is in effect, when the security is halted.",
        examples: ["News Pending"],
      }),
    ),
    haltStartTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Epoch timestamp when a trading halt began, or `-1` when not halted.",
        examples: [-1],
        format: "int64",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    haltEndTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Epoch timestamp when a trading halt is expected to end, or `-1` when not halted.",
        examples: [-1],
        format: "int64",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    yearLowPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '52-week low price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["169.11"],
        format: "decimal",
      }),
    ),
    yearHighPrice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '52-week high price. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["260.1"],
        format: "decimal",
      }),
    ),
    volume: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Traded volume for the current session. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["35348839.0"],
        format: "decimal",
      }),
    ),
    tradingHalted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether trading in the security is currently halted. Serialized as `is-trading-halted` in JSON responses.",
        examples: [false],
      }),
    ),
    lastTradeTime: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Epoch timestamp of the last trade.",
        examples: [1745962405535],
        format: "int64",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    dayOpen: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    dayHigh: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    dayLow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    dayClose: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    prevDayClose: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    instrument: Schema.optionalKey(
      Schema.suspend((): Schema.Codec<Instrument> => Instrument).annotate({
        description:
          "The instrument definition for the quoted security, when available.",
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
    "A real-time quote snapshot for a single security. Returned within `data.items` by `GET /market-data/by-type`. JSON keys are dasherized and price/size values are serialized as decimal strings. Field availability varies by instrument type; for example equities may carry `beta` and dividend fields, while some fields are omitted for instruments where they do not apply.",
  identifier: "MarketData",
});

export type GetMarketDataByTypeQuery = {
  readonly index?: globalThis.ReadonlyArray<string>;
  readonly equity?: globalThis.ReadonlyArray<string>;
  readonly "equity-option"?: globalThis.ReadonlyArray<string>;
  readonly future?: globalThis.ReadonlyArray<string>;
  readonly "future-option"?: globalThis.ReadonlyArray<string>;
  readonly cryptocurrency?: globalThis.ReadonlyArray<string>;
};

export const GetMarketDataByTypeQuery = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
  equity: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
  "equity-option": Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
  future: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
  "future-option": Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
  cryptocurrency: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ default: [] }),
  ),
});

export type GetMarketDataByType200 = {
  readonly data: { readonly items: globalThis.ReadonlyArray<MarketData> } & {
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

export const GetMarketDataByType200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(MarketData) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/market-data/by-type"] }),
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

export type GetMarketDataByType400 = {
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

export const GetMarketDataByType400 = Schema.StructWithRest(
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

export type GetMarketDataByType401 = {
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

export const GetMarketDataByType401 = Schema.StructWithRest(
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

export type GetMarketDataByType403 = {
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

export const GetMarketDataByType403 = Schema.StructWithRest(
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

export type GetMarketDataByType429 = {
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

export const GetMarketDataByType429 = Schema.StructWithRest(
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

class MarketDataControllerGroup extends HttpApiGroup.make(
  "market-data-controller",
).add(
  HttpApiEndpoint.get("getMarketDataByType", "/market-data/by-type", {
    query: GetMarketDataByTypeQuery,
    success: GetMarketDataByType200,
    error: [
      GetMarketDataByType400.pipe(HttpApiSchema.status(400)),
      GetMarketDataByType401.pipe(HttpApiSchema.status(401)),
      GetMarketDataByType403.pipe(HttpApiSchema.status(403)),
      GetMarketDataByType429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getMarketDataByType")
    .annotate(OpenApi.Summary, "Get Quotes By Instrument Type")
    .annotate(
      OpenApi.Description,
      "Fetches real-time REST quotes for multiple securities at once. Pass each instrument type as a query parameter (`equity`, `equity-option`, `index`, `future`, `future-option`, `cryptocurrency`) whose value is a comma-delimited list of symbols in tastytrade symbology. The combined number of symbols across all type parameters is capped at 100 per request; split larger sets across multiple calls or use the DXLink streaming feed instead. Available to funded account holders only; no delayed quotes are served over REST. For continuous, low-latency updates prefer streaming over polling.",
    ),
) {}

export class TastytradeMarketDataApi extends HttpApi.make(
  "TastytradeMarketDataApi",
)
  .annotate(OpenApi.Title, "Market Data")
  .annotate(OpenApi.Version, "v0")
  .annotate(OpenApi.Description, "tastytrade Market Data API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(MarketDataControllerGroup) {}
