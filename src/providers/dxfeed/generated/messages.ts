import { Schema } from "effect";
import { bindProtocol } from "../transport.js";

export type ErrorMessage = {
  readonly type: "ERROR";
  readonly channel: number;
  readonly error:
    | "UNSUPPORTED_PROTOCOL"
    | "TIMEOUT"
    | "UNAUTHORIZED"
    | "INVALID_MESSAGE"
    | "BAD_ACTION"
    | "UNKNOWN";
  readonly message: string;
} & { readonly [x: string]: Schema.Json };

export const ErrorMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("ERROR").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    error: Schema.Literals([
      "UNSUPPORTED_PROTOCOL",
      "TIMEOUT",
      "UNAUTHORIZED",
      "INVALID_MESSAGE",
      "BAD_ACTION",
      "UNKNOWN",
    ]).annotate({
      description:
        "Error type. Possible values:\n- UNSUPPORTED_PROTOCOL - does not support the protocol version\n- TIMEOUT - did not receive the expected message within the allotted time period and considered that the connection was lost\n- UNAUTHORIZED - the client was not authorized\n- INVALID_MESSAGE - when trying to process a received message(s), was unable to parse it correctly\n- BAD_ACTION - the server has detected a protocol violation in the previously received message(s).\n- UNKNOWN - an error occurred that does not fit into any of the previously described types.\n",
    }),
    message: Schema.String.annotate({
      description: "Contains the description or reason for the error.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Supertype message.", identifier: "ErrorMessage" });

export type SetupMessage = {
  readonly type: "SETUP";
  readonly channel: 0;
  readonly keepaliveTimeout?: number;
  readonly acceptKeepaliveTimeout?: number;
  readonly version: string;
} & { readonly [x: string]: Schema.Json };

export const SetupMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("SETUP").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Literal(0).annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }),
    keepaliveTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Time to disconnect the sender if no messages are received (in seconds).",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    acceptKeepaliveTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The desired time to disconnect the receiver if no messages are received (in seconds).",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    version: Schema.String.annotate({ description: "Protocol version." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Supertype message.", identifier: "SetupMessage" });

export type AuthMessage = {
  readonly type: "AUTH";
  readonly channel: 0;
  readonly token: string;
} & { readonly [x: string]: Schema.Json };

export const AuthMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("AUTH").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Literal(0).annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }),
    token: Schema.String.annotate({ description: "Authorization token." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Supertype message.", identifier: "AuthMessage" });

export type KeepaliveMessage = {
  readonly type: "KEEPALIVE";
  readonly channel: 0;
} & { readonly [x: string]: Schema.Json };

export const KeepaliveMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("KEEPALIVE").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Literal(0).annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "KeepaliveMessage",
});

export type FeedContract = "HISTORY" | "TICKER" | "STREAM" | "AUTO";

export const FeedContract = Schema.Literals([
  "HISTORY",
  "TICKER",
  "STREAM",
  "AUTO",
]).annotate({
  description:
    "Subscription contract of the `FEED` service. Possible values:\n- `HISTORY` - real-time history of events with snapshots (like Candles)\n- `TICKER` - real-time ticker of events (like Quotes)\n- `STREAM` - real-time stream of events (like Orders)\n- `AUTO` - automatic selection of contract type depending on event type:\n  - `HISTORY` - for `Candle` event type and others\n  - `TICKER` - for `Quote` event type and others\n  - `STREAM` - for `Order` event type and others\n",
  identifier: "FeedContract",
});

export type FeedChannelRequestMessage = {
  readonly type: "CHANNEL_REQUEST";
  readonly channel: number;
  readonly service: "FEED";
  readonly parameters: { readonly contract: FeedContract } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };

export const FeedChannelRequestMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("CHANNEL_REQUEST").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    service: Schema.Literal("FEED").annotate({
      description:
        "Operated service. Possible values:\n- `FEED` - the feed service offers the ability to receive real-time updates about the trading information such as quotes, last traded price, volumes, and others.\n",
    }),
    parameters: Schema.StructWithRest(
      Schema.Struct({ contract: FeedContract }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ description: "Parameters of the feed service." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "FeedChannelRequestMessage",
});

export type DomChannelRequestMessage = {
  readonly type: "CHANNEL_REQUEST";
  readonly channel: number;
  readonly service: "DOM";
  readonly parameters: {
    readonly symbol: string;
    readonly sources: globalThis.ReadonlyArray<string>;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const DomChannelRequestMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("CHANNEL_REQUEST").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    service: Schema.Literal("DOM").annotate({
      description:
        "Operated service. Possible values:\n- `DOM` - the dom service offers the ability to receive real-time updates about the depth of market.\n",
    }),
    parameters: Schema.StructWithRest(
      Schema.Struct({
        symbol: Schema.String,
        sources: Schema.Array(
          Schema.String.annotate({
            description: "Order source.",
            examples: ["ntv"],
          }),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ description: "Parameters of the dom service." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "DomChannelRequestMessage",
});

export type ChannelCancelMessage = {
  readonly type: "CHANNEL_CANCEL";
  readonly channel: number;
} & { readonly [x: string]: Schema.Json };

export const ChannelCancelMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("CHANNEL_CANCEL").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "ChannelCancelMessage",
});

export type FeedEventFields = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const FeedEventFields = Schema.Record(
  Schema.String,
  Schema.Array(
    Schema.String.annotate({
      description: "Event field name.",
      examples: [
        "eventSymbol",
        "eventType",
        "eventTime",
        "askPrice",
        "bidPrice",
      ],
    }),
  )
    .annotate({ description: "Array of event fields." })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
)
  .annotate({
    description:
      "An object where keys are event types and values are an array of event fields.",
  })
  .check(
    Schema.isPropertyNames(
      Schema.String.annotate({
        description: "Event type.",
        examples: ["Quote", "Trade", "Candle"],
      }),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "FeedEventFields",
    }),
  );

export type FeedDataFormat = "FULL" | "COMPACT";

export const FeedDataFormat = Schema.Literals(["FULL", "COMPACT"]).annotate({
  description:
    "Format of data in `FEED_DATA` message. Possible values:\n- `FULL` - key-value objects (with field names)\n- `COMPACT` - value only arrays (without field names)\n",
  identifier: "FeedDataFormat",
});

export type FeedSetupMessage = {
  readonly type: "FEED_SETUP";
  readonly channel: number;
  readonly acceptAggregationPeriod?: number;
  readonly acceptEventFields?: FeedEventFields;
  readonly acceptDataFormat?: FeedDataFormat;
} & { readonly [x: string]: Schema.Json };

export const FeedSetupMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("FEED_SETUP").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    acceptAggregationPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Desired aggregation period of events (in seconds).",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    acceptEventFields: Schema.optionalKey(FeedEventFields),
    acceptDataFormat: Schema.optionalKey(FeedDataFormat),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "FeedSetupMessage",
});

export type FeedSymbol = string;

export const FeedSymbol = Schema.String.annotate({
  description:
    "Symbol of the subscription.\n- `*` - wildcard (all symbols) subscription (for `STREAM` and `AUTO` contracts only)\n- `symbol` - one symbol\n",
  examples: ["AAPL", "AMZN"],
  identifier: "FeedSymbol",
});

export type FeedOrderBookSubscription = {
  readonly type: string;
  readonly symbol: FeedSymbol;
  readonly source: string;
} & { readonly [x: string]: Schema.Json };

export const FeedOrderBookSubscription = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description: "Type of market data event.",
      examples: ["Quote", "Trade", "Candle"],
    }),
    symbol: FeedSymbol,
    source: Schema.String.annotate({
      description:
        "Source of the feed. Possible values [here](https://kb.dxfeed.com/en/data-model/qd-model-of-market-events.html#order-x).",
      examples: ["NTV", "ntv", "DEFAULT"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "This type of subscription object is used in a channel with `HISTORY` or `AUTO` contract.",
  identifier: "FeedOrderBookSubscription",
});

export type FeedTimeSeriesSubscription = {
  readonly type: string;
  readonly symbol: FeedSymbol;
  readonly fromTime: number;
} & { readonly [x: string]: Schema.Json };

export const FeedTimeSeriesSubscription = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description: "Type of market data event.",
      examples: ["Quote", "Trade", "Candle"],
    }),
    symbol: FeedSymbol,
    fromTime: Schema.Number.annotate({
      description:
        "Timestamp (UNIX time) from when we want the data.\n\nOn `add`, new `fromTime` with the pair `type` and `symbol` will overwrite the previous subscription object.\nOn `remove`, the `fromTime` value is ignored but **mandatory**, pair `type`, and `symbol` will remove the previous subscription.\n",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "This type of subscription object is used in a channel with `HISTORY` or `AUTO` contract.",
  identifier: "FeedTimeSeriesSubscription",
});

export type FeedSubscription =
  | ({
      readonly type: string;
      readonly symbol: FeedSymbol;
      readonly source?: never;
      readonly fromTime?: never;
    } & { readonly [x: string]: Schema.Json })
  | FeedOrderBookSubscription
  | FeedTimeSeriesSubscription;

export const FeedSubscription = Schema.Union(
  [
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.String.annotate({
          description: "Type of market data event.",
          examples: ["Quote", "Trade", "Candle"],
        }),
        symbol: FeedSymbol,
        source: Schema.optionalKey(Schema.Never),
        fromTime: Schema.optionalKey(Schema.Never),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      description:
        "This type of subscription object is used in a channel with `TICKER`, `STREAM`, or `AUTO` contract.",
    }),
    FeedOrderBookSubscription,
    FeedTimeSeriesSubscription,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FeedSubscription" });

export type FeedSubscriptionMessage = {
  readonly type: "FEED_SUBSCRIPTION";
  readonly channel: number;
  readonly add?: globalThis.ReadonlyArray<FeedSubscription>;
  readonly remove?: globalThis.ReadonlyArray<FeedSubscription>;
  readonly reset?: boolean;
} & { readonly [x: string]: Schema.Json };

export const FeedSubscriptionMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("FEED_SUBSCRIPTION").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    add: Schema.optionalKey(
      Schema.Array(FeedSubscription)
        .annotate({ description: "Operation to add subscription objects." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
    ),
    remove: Schema.optionalKey(
      Schema.Array(FeedSubscription)
        .annotate({ description: "Operation to remove subscription objects." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
    ),
    reset: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Remove all subscription objects when it's `true`.",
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
  description: "Supertype message.",
  identifier: "FeedSubscriptionMessage",
});

export type DomSetupMessage = {
  readonly type: "DOM_SETUP";
  readonly channel: number;
  readonly acceptAggregationPeriod?: number;
  readonly acceptDepthLimit?: number;
  readonly acceptOrderFields?: globalThis.ReadonlyArray<string>;
  readonly acceptDataFormat?: "FULL";
} & { readonly [x: string]: Schema.Json };

export const DomSetupMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("DOM_SETUP").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    acceptAggregationPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Desired aggregation period of events (in seconds).",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    acceptDepthLimit: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Desired depth limit of order.",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    acceptOrderFields: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: "Order field name.",
          examples: ["price", "size"],
        }),
      ),
    ),
    acceptDataFormat: Schema.optionalKey(Schema.Literal("FULL")),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "DomSetupMessage",
});

export type AuthStateMessage = {
  readonly type: "AUTH_STATE";
  readonly channel: 0;
  readonly state: "AUTHORIZED" | "UNAUTHORIZED";
} & { readonly [x: string]: Schema.Json };

export const AuthStateMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("AUTH_STATE").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Literal(0).annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }),
    state: Schema.Literals(["AUTHORIZED", "UNAUTHORIZED"]).annotate({
      description:
        "Authorization state. Possible values:\n- `AUTHORIZED` - authorization is successful\n- `UNAUTHORIZED` - authorization failed\n",
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "AuthStateMessage",
});

export type ChannelOpenedMessage = {
  readonly type: "CHANNEL_OPENED";
  readonly channel: number;
  readonly service: "FEED" | "DOM";
  readonly parameters: { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const ChannelOpenedMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("CHANNEL_OPENED").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    service: Schema.Literals(["FEED", "DOM"]),
    parameters: Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "Parameters of operated channel." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "ChannelOpenedMessage",
});

export type ChannelClosedMessage = {
  readonly type: "CHANNEL_CLOSED";
  readonly channel: number;
} & { readonly [x: string]: Schema.Json };

export const ChannelClosedMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("CHANNEL_CLOSED").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "ChannelClosedMessage",
});

export type FeedConfigMessage = {
  readonly type: "FEED_CONFIG";
  readonly channel: number;
  readonly aggregationPeriod: number;
  readonly dataFormat: FeedDataFormat;
  readonly eventFields?: FeedEventFields;
} & { readonly [x: string]: Schema.Json };

export const FeedConfigMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("FEED_CONFIG").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    aggregationPeriod: Schema.Finite,
    dataFormat: FeedDataFormat,
    eventFields: Schema.optionalKey(FeedEventFields),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "FeedConfigMessage",
});

export type JSONDouble = number | "NaN" | "Infinity" | "-Infinity";

export const JSONDouble = Schema.Union(
  [
    Schema.Finite,
    Schema.Literal("NaN"),
    Schema.Literal("Infinity"),
    Schema.Literal("-Infinity"),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Represents a JSON number that can be either a floating-point number or a special value (NaN, Infinity, -Infinity).",
  examples: [123.45, "NaN", "Infinity", "-Infinity"],
  identifier: "JSONDouble",
});

export type QuoteEvent = {
  readonly eventType: "Quote";
  readonly sequence?: number;
  readonly timeNanoPart?: number;
  readonly bidTime?: number;
  readonly bidExchangeCode?: string;
  readonly bidPrice?: JSONDouble;
  readonly bidSize?: JSONDouble;
  readonly askTime?: number;
  readonly askExchangeCode?: string;
  readonly askPrice?: JSONDouble;
  readonly askSize?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const QuoteEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Quote"),
    sequence: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    bidTime: Schema.optionalKey(Schema.Finite),
    bidExchangeCode: Schema.optionalKey(Schema.String),
    bidPrice: Schema.optionalKey(JSONDouble),
    bidSize: Schema.optionalKey(JSONDouble),
    askTime: Schema.optionalKey(Schema.Finite),
    askExchangeCode: Schema.optionalKey(Schema.String),
    askPrice: Schema.optionalKey(JSONDouble),
    askSize: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Quote event is a snapshot of the best bid and ask prices, and other fields that change with each quote.\nIt represents the most recent information that is available about the best quote on the market at any given moment of time.\n",
  identifier: "QuoteEvent",
});

export type ProfileEvent = {
  readonly eventType: "Profile";
  readonly description?: string;
  readonly shortSaleRestriction?: string;
  readonly tradingStatus?: string;
  readonly statusReason?: string;
  readonly haltStartTime?: number;
  readonly haltEndTime?: number;
  readonly highLimitPrice?: JSONDouble;
  readonly lowLimitPrice?: JSONDouble;
  readonly high52WeekPrice?: JSONDouble;
  readonly low52WeekPrice?: JSONDouble;
  readonly beta?: JSONDouble;
  readonly earningsPerShare?: JSONDouble;
  readonly dividendFrequency?: JSONDouble;
  readonly exDividendAmount?: JSONDouble;
  readonly exDividendDayId?: number;
  readonly shares?: JSONDouble;
  readonly freeFloat?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const ProfileEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Profile"),
    description: Schema.optionalKey(Schema.String),
    shortSaleRestriction: Schema.optionalKey(Schema.String),
    tradingStatus: Schema.optionalKey(Schema.String),
    statusReason: Schema.optionalKey(Schema.String),
    haltStartTime: Schema.optionalKey(Schema.Finite),
    haltEndTime: Schema.optionalKey(Schema.Finite),
    highLimitPrice: Schema.optionalKey(JSONDouble),
    lowLimitPrice: Schema.optionalKey(JSONDouble),
    high52WeekPrice: Schema.optionalKey(JSONDouble),
    low52WeekPrice: Schema.optionalKey(JSONDouble),
    beta: Schema.optionalKey(JSONDouble),
    earningsPerShare: Schema.optionalKey(JSONDouble),
    dividendFrequency: Schema.optionalKey(JSONDouble),
    exDividendAmount: Schema.optionalKey(JSONDouble),
    exDividendDayId: Schema.optionalKey(Schema.Finite),
    shares: Schema.optionalKey(JSONDouble),
    freeFloat: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Profile information snapshot that contains security instrument description.\nIt represents the most recent information that is available about the traded security on the market at any given moment of time.\n",
  identifier: "ProfileEvent",
});

export type TradeEvent = {
  readonly eventType: "Trade";
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly exchangeCode?: string;
  readonly price?: JSONDouble;
  readonly change?: JSONDouble;
  readonly size?: JSONDouble;
  readonly dayId?: number;
  readonly dayVolume?: JSONDouble;
  readonly dayTurnover?: JSONDouble;
  readonly tickDirection?: string;
  readonly extendedTradingHours?: boolean;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const TradeEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Trade"),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    price: Schema.optionalKey(JSONDouble),
    change: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    dayId: Schema.optionalKey(Schema.Finite),
    dayVolume: Schema.optionalKey(JSONDouble),
    dayTurnover: Schema.optionalKey(JSONDouble),
    tickDirection: Schema.optionalKey(Schema.String),
    extendedTradingHours: Schema.optionalKey(Schema.Boolean),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Trade event is a snapshot of the price and size of the last trade during regular trading hours\nand an overall day volume and day turnover.\n",
  identifier: "TradeEvent",
});

export type TradeETHEvent = {
  readonly eventType: "TradeETH";
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly exchangeCode?: string;
  readonly price?: JSONDouble;
  readonly change?: JSONDouble;
  readonly size?: JSONDouble;
  readonly dayId?: number;
  readonly dayVolume?: JSONDouble;
  readonly dayTurnover?: JSONDouble;
  readonly tickDirection?: string;
  readonly extendedTradingHours?: boolean;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const TradeETHEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("TradeETH"),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    price: Schema.optionalKey(JSONDouble),
    change: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    dayId: Schema.optionalKey(Schema.Finite),
    dayVolume: Schema.optionalKey(JSONDouble),
    dayTurnover: Schema.optionalKey(JSONDouble),
    tickDirection: Schema.optionalKey(Schema.String),
    extendedTradingHours: Schema.optionalKey(Schema.Boolean),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "TradeETH event is a snapshot of the price and size of the last trade during\nextended trading hours and the extended trading hours day volume and day turnover.\nThis event is defined only for symbols (typically stocks and ETFs) with a designated\nextended trading hours (ETH, pre market and post market trading sessions).\n",
  identifier: "TradeETHEvent",
});

export type CandleEvent = {
  readonly eventType: "Candle";
  readonly eventSymbol?: string;
  readonly eventTime?: number;
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly sequence?: number;
  readonly count?: number;
  readonly open?: JSONDouble;
  readonly high?: JSONDouble;
  readonly low?: JSONDouble;
  readonly close?: JSONDouble;
  readonly volume?: JSONDouble;
  readonly VWAP?: JSONDouble;
  readonly bidVolume?: JSONDouble;
  readonly askVolume?: JSONDouble;
  readonly impVolatility?: JSONDouble;
  readonly openInterest?: JSONDouble;
} & { readonly [x: string]: Schema.Json };

export const CandleEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Candle"),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    count: Schema.optionalKey(Schema.Finite),
    open: Schema.optionalKey(JSONDouble),
    high: Schema.optionalKey(JSONDouble),
    low: Schema.optionalKey(JSONDouble),
    close: Schema.optionalKey(JSONDouble),
    volume: Schema.optionalKey(JSONDouble),
    VWAP: Schema.optionalKey(JSONDouble),
    bidVolume: Schema.optionalKey(JSONDouble),
    askVolume: Schema.optionalKey(JSONDouble),
    impVolatility: Schema.optionalKey(JSONDouble),
    openInterest: Schema.optionalKey(JSONDouble),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Candle event with open, high, low, close prices and other information for a specific period.\nEvent symbol of the candle is represented with Candle symbol. Since the Candle is a time-series event, it is typically subscribed by `TimeSeriesSubscription` to specify a subscription time range.\n",
  identifier: "CandleEvent",
});

export type SummaryEvent = {
  readonly eventType: "Summary";
  readonly dayId?: number;
  readonly dayOpenPrice?: JSONDouble;
  readonly dayHighPrice?: JSONDouble;
  readonly dayLowPrice?: JSONDouble;
  readonly dayClosePrice?: JSONDouble;
  readonly dayClosePriceType?: string;
  readonly prevDayId?: number;
  readonly prevDayClosePrice?: JSONDouble;
  readonly prevDayClosePriceType?: string;
  readonly prevDayVolume?: JSONDouble;
  readonly openInterest?: number;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const SummaryEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Summary"),
    dayId: Schema.optionalKey(Schema.Finite),
    dayOpenPrice: Schema.optionalKey(JSONDouble),
    dayHighPrice: Schema.optionalKey(JSONDouble),
    dayLowPrice: Schema.optionalKey(JSONDouble),
    dayClosePrice: Schema.optionalKey(JSONDouble),
    dayClosePriceType: Schema.optionalKey(Schema.String),
    prevDayId: Schema.optionalKey(Schema.Finite),
    prevDayClosePrice: Schema.optionalKey(JSONDouble),
    prevDayClosePriceType: Schema.optionalKey(Schema.String),
    prevDayVolume: Schema.optionalKey(JSONDouble),
    openInterest: Schema.optionalKey(Schema.Finite),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Summary information snapshot about the trading session including session highs, lows, etc.\nIt represents the most recent information that is available about the trading session in the market at any given moment of time.\n",
  identifier: "SummaryEvent",
});

export type TimeAndSaleEvent = {
  readonly eventType: "TimeAndSale";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly exchangeCode?: string;
  readonly price?: JSONDouble;
  readonly size?: JSONDouble;
  readonly bidPrice?: JSONDouble;
  readonly askPrice?: JSONDouble;
  readonly exchangeSaleConditions?: string;
  readonly tradeThroughExempt?: string;
  readonly aggressorSide?: string;
  readonly spreadLeg?: boolean;
  readonly extendedTradingHours?: boolean;
  readonly validTick?: boolean;
  readonly type?: string;
  readonly buyer?: string;
  readonly seller?: string;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const TimeAndSaleEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("TimeAndSale"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    price: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    bidPrice: Schema.optionalKey(JSONDouble),
    askPrice: Schema.optionalKey(JSONDouble),
    exchangeSaleConditions: Schema.optionalKey(Schema.String),
    tradeThroughExempt: Schema.optionalKey(Schema.String),
    aggressorSide: Schema.optionalKey(Schema.String),
    spreadLeg: Schema.optionalKey(Schema.Boolean),
    extendedTradingHours: Schema.optionalKey(Schema.Boolean),
    validTick: Schema.optionalKey(Schema.Boolean),
    type: Schema.optionalKey(Schema.String),
    buyer: Schema.optionalKey(Schema.String),
    seller: Schema.optionalKey(Schema.String),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Time and Sale represents a trade or other market event with price, like market open/close price, etc.\nTime and Sales are intended to provide information about trades in a continuous time slice\n(unlike `Trade` events which are supposed to provide snapshot about the current last trade).\n",
  identifier: "TimeAndSaleEvent",
});

export type GreeksEvent = {
  readonly eventType: "Greeks";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly sequence?: number;
  readonly price?: JSONDouble;
  readonly volatility?: JSONDouble;
  readonly delta?: JSONDouble;
  readonly gamma?: JSONDouble;
  readonly theta?: JSONDouble;
  readonly rho?: JSONDouble;
  readonly vega?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const GreeksEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Greeks"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    price: Schema.optionalKey(JSONDouble),
    volatility: Schema.optionalKey(JSONDouble),
    delta: Schema.optionalKey(JSONDouble),
    gamma: Schema.optionalKey(JSONDouble),
    theta: Schema.optionalKey(JSONDouble),
    rho: Schema.optionalKey(JSONDouble),
    vega: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Greeks event is a snapshot of the option price, Black-Scholes volatility and greeks.\nIt represents the most recent information that is available about the corresponding values on the market at any given moment of time.\n",
  identifier: "GreeksEvent",
});

export type TheoPriceEvent = {
  readonly eventType: "TheoPrice";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly sequence?: number;
  readonly price?: JSONDouble;
  readonly underlyingPrice?: JSONDouble;
  readonly delta?: JSONDouble;
  readonly gamma?: JSONDouble;
  readonly dividend?: JSONDouble;
  readonly interest?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const TheoPriceEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("TheoPrice"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    price: Schema.optionalKey(JSONDouble),
    underlyingPrice: Schema.optionalKey(JSONDouble),
    delta: Schema.optionalKey(JSONDouble),
    gamma: Schema.optionalKey(JSONDouble),
    dividend: Schema.optionalKey(JSONDouble),
    interest: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Theo price is a snapshot of the theoretical option price computation that is periodically performed by `dxPrice` model-free computation.\nIt represents the most recent information that is available about the corresponding values at any given moment of time.\n",
  identifier: "TheoPriceEvent",
});

export type UnderlyingEvent = {
  readonly eventType: "Underlying";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly sequence?: number;
  readonly volatility?: JSONDouble;
  readonly frontVolatility?: JSONDouble;
  readonly backVolatility?: JSONDouble;
  readonly callVolume?: JSONDouble;
  readonly putVolume?: JSONDouble;
  readonly putCallRatio?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const UnderlyingEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Underlying"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    volatility: Schema.optionalKey(JSONDouble),
    frontVolatility: Schema.optionalKey(JSONDouble),
    backVolatility: Schema.optionalKey(JSONDouble),
    callVolume: Schema.optionalKey(JSONDouble),
    putVolume: Schema.optionalKey(JSONDouble),
    putCallRatio: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Underlying event is a snapshot of computed values that are available for an option underlying\nsymbol based on the option prices on the market.\nIt represents the most recent information that is available about the corresponding values on\nthe market at any given moment of time.\n",
  identifier: "UnderlyingEvent",
});

export type OptionSaleEvent = {
  readonly eventType: "OptionSale";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly exchangeCode?: string;
  readonly price?: JSONDouble;
  readonly size?: JSONDouble;
  readonly bidPrice?: JSONDouble;
  readonly askPrice?: JSONDouble;
  readonly exchangeSaleConditions?: string;
  readonly tradeThroughExempt?: string;
  readonly aggressorSide?: string;
  readonly spreadLeg?: boolean;
  readonly extendedTradingHours?: boolean;
  readonly validTick?: boolean;
  readonly type?: string;
  readonly underlyingPrice?: JSONDouble;
  readonly volatility?: JSONDouble;
  readonly delta?: JSONDouble;
  readonly optionSymbol?: string;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const OptionSaleEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("OptionSale"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    price: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    bidPrice: Schema.optionalKey(JSONDouble),
    askPrice: Schema.optionalKey(JSONDouble),
    exchangeSaleConditions: Schema.optionalKey(Schema.String),
    tradeThroughExempt: Schema.optionalKey(Schema.String),
    aggressorSide: Schema.optionalKey(Schema.String),
    spreadLeg: Schema.optionalKey(Schema.Boolean),
    extendedTradingHours: Schema.optionalKey(Schema.Boolean),
    validTick: Schema.optionalKey(Schema.Boolean),
    type: Schema.optionalKey(Schema.String),
    underlyingPrice: Schema.optionalKey(JSONDouble),
    volatility: Schema.optionalKey(JSONDouble),
    delta: Schema.optionalKey(JSONDouble),
    optionSymbol: Schema.optionalKey(Schema.String),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Option Sale event represents a trade or another market event with the price\n(for example, market open/close price, etc.) for each option symbol listed under the specified Underlying.\nOption Sales are intended to provide information about option trades in a continuous time slice with\nthe additional metrics, like Option Volatility, Option Delta, and Underlying Price.\n",
  identifier: "OptionSaleEvent",
});

export type SeriesEvent = {
  readonly eventType: "Series";
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly sequence?: number;
  readonly expiration?: number;
  readonly volatility?: JSONDouble;
  readonly callVolume?: JSONDouble;
  readonly putVolume?: JSONDouble;
  readonly putCallRatio?: JSONDouble;
  readonly forwardPrice?: JSONDouble;
  readonly dividend?: JSONDouble;
  readonly interest?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const SeriesEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Series"),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    expiration: Schema.optionalKey(Schema.Finite),
    volatility: Schema.optionalKey(JSONDouble),
    callVolume: Schema.optionalKey(JSONDouble),
    putVolume: Schema.optionalKey(JSONDouble),
    putCallRatio: Schema.optionalKey(JSONDouble),
    forwardPrice: Schema.optionalKey(JSONDouble),
    dividend: Schema.optionalKey(JSONDouble),
    interest: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Series event is a snapshot of computed values that are available for all option series for\na given underlying symbol based on the option prices on the market.\nIt represents the most recent information that is available about the corresponding values on\nthe market at any given moment of time.\n",
  identifier: "SeriesEvent",
});

export type OrderEvent = {
  readonly eventType: "Order";
  readonly marketMaker?: string;
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly source?: string;
  readonly action?: string;
  readonly actionTime?: number;
  readonly orderId?: number;
  readonly auxOrderId?: number;
  readonly price?: JSONDouble;
  readonly size?: JSONDouble;
  readonly executedSize?: JSONDouble;
  readonly count?: number;
  readonly exchangeCode?: string;
  readonly orderSide?: string;
  readonly scope?: string;
  readonly tradeId?: number;
  readonly tradePrice?: JSONDouble;
  readonly tradeSize?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const OrderEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Order"),
    marketMaker: Schema.optionalKey(Schema.String),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    source: Schema.optionalKey(Schema.String),
    action: Schema.optionalKey(Schema.String),
    actionTime: Schema.optionalKey(Schema.Finite),
    orderId: Schema.optionalKey(Schema.Finite),
    auxOrderId: Schema.optionalKey(Schema.Finite),
    price: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    executedSize: Schema.optionalKey(JSONDouble),
    count: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    orderSide: Schema.optionalKey(Schema.String),
    scope: Schema.optionalKey(Schema.String),
    tradeId: Schema.optionalKey(Schema.Finite),
    tradePrice: Schema.optionalKey(JSONDouble),
    tradeSize: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Order event is a snapshot for a full available market depth for a symbol.\nThe collection of order events of a symbol represents the most recent information\nthat is available about orders on the market at any given moment of time.\n",
  identifier: "OrderEvent",
});

export type SpreadOrderEvent = {
  readonly eventType: "SpreadOrder";
  readonly spreadSymbol?: string;
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly source?: string;
  readonly action?: string;
  readonly actionTime?: number;
  readonly orderId?: number;
  readonly auxOrderId?: number;
  readonly price?: JSONDouble;
  readonly size?: JSONDouble;
  readonly executedSize?: JSONDouble;
  readonly count?: number;
  readonly exchangeCode?: string;
  readonly orderSide?: string;
  readonly scope?: string;
  readonly tradeId?: number;
  readonly tradePrice?: JSONDouble;
  readonly tradeSize?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const SpreadOrderEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("SpreadOrder"),
    spreadSymbol: Schema.optionalKey(Schema.String),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    source: Schema.optionalKey(Schema.String),
    action: Schema.optionalKey(Schema.String),
    actionTime: Schema.optionalKey(Schema.Finite),
    orderId: Schema.optionalKey(Schema.Finite),
    auxOrderId: Schema.optionalKey(Schema.Finite),
    price: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    executedSize: Schema.optionalKey(JSONDouble),
    count: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    orderSide: Schema.optionalKey(Schema.String),
    scope: Schema.optionalKey(Schema.String),
    tradeId: Schema.optionalKey(Schema.Finite),
    tradePrice: Schema.optionalKey(JSONDouble),
    tradeSize: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Spread order event is a snapshot for a full available market depth for all spreads\non a given underlying symbol. The collection of spread order events of a symbol\nrepresents the most recent information that is available about spread orders on\nthe market at any given moment of time.\n",
  identifier: "SpreadOrderEvent",
});

export type AnalyticOrderEvent = {
  readonly eventType: "AnalyticOrder";
  readonly icebergPeakSize?: JSONDouble;
  readonly icebergHiddenSize?: JSONDouble;
  readonly icebergExecutedSize?: JSONDouble;
  readonly icebergType?: string;
  readonly marketMaker?: string;
  readonly eventFlags?: number;
  readonly index?: number;
  readonly time?: number;
  readonly timeNanoPart?: number;
  readonly sequence?: number;
  readonly source?: string;
  readonly action?: string;
  readonly actionTime?: number;
  readonly orderId?: number;
  readonly auxOrderId?: number;
  readonly price?: JSONDouble;
  readonly size?: JSONDouble;
  readonly executedSize?: JSONDouble;
  readonly count?: number;
  readonly exchangeCode?: string;
  readonly orderSide?: string;
  readonly scope?: string;
  readonly tradeId?: number;
  readonly tradePrice?: JSONDouble;
  readonly tradeSize?: JSONDouble;
  readonly eventSymbol?: string;
  readonly eventTime?: number;
} & { readonly [x: string]: Schema.Json };

export const AnalyticOrderEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("AnalyticOrder"),
    icebergPeakSize: Schema.optionalKey(JSONDouble),
    icebergHiddenSize: Schema.optionalKey(JSONDouble),
    icebergExecutedSize: Schema.optionalKey(JSONDouble),
    icebergType: Schema.optionalKey(Schema.String),
    marketMaker: Schema.optionalKey(Schema.String),
    eventFlags: Schema.optionalKey(Schema.Finite),
    index: Schema.optionalKey(Schema.Finite),
    time: Schema.optionalKey(Schema.Finite),
    timeNanoPart: Schema.optionalKey(Schema.Finite),
    sequence: Schema.optionalKey(Schema.Finite),
    source: Schema.optionalKey(Schema.String),
    action: Schema.optionalKey(Schema.String),
    actionTime: Schema.optionalKey(Schema.Finite),
    orderId: Schema.optionalKey(Schema.Finite),
    auxOrderId: Schema.optionalKey(Schema.Finite),
    price: Schema.optionalKey(JSONDouble),
    size: Schema.optionalKey(JSONDouble),
    executedSize: Schema.optionalKey(JSONDouble),
    count: Schema.optionalKey(Schema.Finite),
    exchangeCode: Schema.optionalKey(Schema.String),
    orderSide: Schema.optionalKey(Schema.String),
    scope: Schema.optionalKey(Schema.String),
    tradeId: Schema.optionalKey(Schema.Finite),
    tradePrice: Schema.optionalKey(JSONDouble),
    tradeSize: Schema.optionalKey(JSONDouble),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Represents an extension of Order introducing analytic information, e.g. adding to this order iceberg related\ninformation (icebergPeakSize, icebergHiddenSize, icebergExecutedSize).\nThe collection of analytic order events of a symbol represents the most recent analytic information\nthat is available about orders on the market at any given moment of time.\n",
  identifier: "AnalyticOrderEvent",
});

export type ConfigurationEvent = {
  readonly eventType: "Configuration";
  readonly eventSymbol?: string;
  readonly eventTime?: number;
  readonly version?: number;
  readonly attachment?: { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const ConfigurationEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Configuration"),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
    version: Schema.optionalKey(Schema.Finite),
    attachment: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ConfigurationEvent" });

export type MessageEvent = {
  readonly eventType: "Message";
  readonly eventSymbol?: string;
  readonly eventTime?: number;
  readonly attachment?: { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const MessageEvent = Schema.StructWithRest(
  Schema.Struct({
    eventType: Schema.Literal("Message"),
    eventSymbol: Schema.optionalKey(Schema.String),
    eventTime: Schema.optionalKey(Schema.Finite),
    attachment: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MessageEvent" });

export type FeedEvent =
  | QuoteEvent
  | ProfileEvent
  | TradeEvent
  | TradeETHEvent
  | CandleEvent
  | SummaryEvent
  | TimeAndSaleEvent
  | GreeksEvent
  | TheoPriceEvent
  | UnderlyingEvent
  | OptionSaleEvent
  | SeriesEvent
  | OrderEvent
  | SpreadOrderEvent
  | AnalyticOrderEvent
  | ConfigurationEvent
  | MessageEvent;

export const FeedEvent = Schema.Union(
  [
    QuoteEvent,
    ProfileEvent,
    TradeEvent,
    TradeETHEvent,
    CandleEvent,
    SummaryEvent,
    TimeAndSaleEvent,
    GreeksEvent,
    TheoPriceEvent,
    UnderlyingEvent,
    OptionSaleEvent,
    SeriesEvent,
    OrderEvent,
    SpreadOrderEvent,
    AnalyticOrderEvent,
    ConfigurationEvent,
    MessageEvent,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "FeedEvent" });

export type FeedDataMessage = {
  readonly type: "FEED_DATA";
  readonly channel: number;
  readonly data:
    | globalThis.ReadonlyArray<FeedEvent>
    | globalThis.ReadonlyArray<
        string | globalThis.ReadonlyArray<string | number | boolean | null>
      >;
} & { readonly [x: string]: Schema.Json };

export const FeedDataMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("FEED_DATA").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    data: Schema.Union(
      [
        Schema.Array(FeedEvent).annotate({
          description:
            "List of events in full mode.\nEmpty fields are omitted from the json.\n",
          examples: [
            [
              {
                eventSymbol: "AAPL",
                eventType: "Quote",
                askPrice: 123,
                bidPrice: 123,
              },
              {
                eventSymbol: "AAPL",
                eventType: "Quote",
                askPrice: 321,
                bidPrice: 321,
              },
            ],
          ],
        }),
        Schema.Array(
          Schema.Union(
            [
              Schema.String.annotate({
                description: "Event type for decoding.",
              }),
              Schema.Array(
                Schema.Union([
                  Schema.String,
                  Schema.Finite,
                  Schema.Boolean,
                  Schema.Null,
                ]),
              ).annotate({ description: "Value only array for decoding." }),
            ],
            { mode: "oneOf" },
          ),
        ).annotate({
          description:
            "List of events in compact mode.\nElements alternate between event type (string) and value arrays for that event type.\n",
          examples: [
            [
              "Quote",
              ["AAPL", "Quote", 123, 123, "AMZN", "Quote", 321, 321],
              "Trade",
              ["AAPL", "Trade", 321, 22, "AMZN", "Trade", 123, 11],
            ],
          ],
        }),
      ],
      { mode: "oneOf" },
    ).annotate({ description: "Batch of events." }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "FeedDataMessage",
});

export type DomConfigMessage = {
  readonly type: "DOM_CONFIG";
  readonly channel: number;
  readonly aggregationPeriod: number;
  readonly depthLimit: number;
  readonly orderFields: globalThis.ReadonlyArray<string>;
  readonly dataFormat: "FULL";
} & { readonly [x: string]: Schema.Json };

export const DomConfigMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("DOM_CONFIG").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    aggregationPeriod: Schema.Number.annotate({
      description: "Desired aggregation period of events (in seconds).",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    depthLimit: Schema.Number.annotate({
      description: "Desired depth limit of order.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    orderFields: Schema.Array(
      Schema.String.annotate({
        description: "Order field name.",
        examples: ["price", "size"],
      }),
    ),
    dataFormat: Schema.Literal("FULL"),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "DomConfigMessage",
});

export type DomSnapshotMessage = {
  readonly type: "DOM_SNAPSHOT";
  readonly channel: number;
  readonly time: number;
  readonly bids: globalThis.ReadonlyArray<
    { readonly price?: number; readonly size?: number } & {
      readonly [x: string]: Schema.Json;
    }
  >;
  readonly asks: globalThis.ReadonlyArray<
    { readonly price?: number; readonly size?: number } & {
      readonly [x: string]: Schema.Json;
    }
  >;
} & { readonly [x: string]: Schema.Json };

export const DomSnapshotMessage = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal("DOM_SNAPSHOT").annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    time: Schema.Number.annotate({
      description: "Snapshot acquisition time (unix timestamp in milliseconds)",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    bids: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          price: Schema.optionalKey(Schema.Finite),
          size: Schema.optionalKey(Schema.Finite),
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
        "List of bid orders.\nEmpty fields are omitted from the json.\n",
      examples: [
        [
          { price: 172.34, size: 165 },
          { price: 172.35, size: 301 },
        ],
      ],
    }),
    asks: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          price: Schema.optionalKey(Schema.Finite),
          size: Schema.optionalKey(Schema.Finite),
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
        "List of ask orders.\nEmpty fields are omitted from the json.\n",
      examples: [
        [
          { price: 172.34, size: 165 },
          { price: 172.35, size: 301 },
        ],
      ],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Supertype message.",
  identifier: "DomSnapshotMessage",
});

export type Message = { readonly type: string; readonly channel: number } & {
  readonly [x: string]: Schema.Json;
};

export const Message = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description: "Message type discriminator.",
    }),
    channel: Schema.Number.annotate({
      description:
        "Identifies within which channel the communication is occurring.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "Supertype message.", identifier: "Message" });

export type ClientMessage =
  | ErrorMessage
  | SetupMessage
  | AuthMessage
  | KeepaliveMessage
  | FeedChannelRequestMessage
  | DomChannelRequestMessage
  | ChannelCancelMessage
  | FeedSetupMessage
  | FeedSubscriptionMessage
  | DomSetupMessage;

export const ClientMessage = Schema.Union([
  ErrorMessage,
  SetupMessage,
  AuthMessage,
  KeepaliveMessage,
  FeedChannelRequestMessage,
  DomChannelRequestMessage,
  ChannelCancelMessage,
  FeedSetupMessage,
  FeedSubscriptionMessage,
  DomSetupMessage,
]);

export type ServerMessage =
  | ErrorMessage
  | SetupMessage
  | KeepaliveMessage
  | AuthStateMessage
  | ChannelOpenedMessage
  | ChannelClosedMessage
  | FeedConfigMessage
  | FeedDataMessage
  | DomConfigMessage
  | DomSnapshotMessage;

export const ServerMessage = Schema.Union([
  ErrorMessage,
  SetupMessage,
  KeepaliveMessage,
  AuthStateMessage,
  ChannelOpenedMessage,
  ChannelClosedMessage,
  FeedConfigMessage,
  FeedDataMessage,
  DomConfigMessage,
  DomSnapshotMessage,
]);

export type MessageHeader = Message;

export const MessageHeader = Message;

/**
 * The openProtocol function lets a dxLink client choose whether
 * a malformed payload stops the entire session or just one channel.
 * The client must choose one stream because both share a reader
 * and each can consume messages that the other needs.
 *
 * The `receive` stream fails on the first invalid message. The
 * `frames` stream lets the client route each message by channel
 * and handle a failure from `decode` on that channel alone.
 * An invalid header stops either stream.
 *
 * The `send` method succeeds when the socket accepts the frame.
 * The server can still reject the request in a later reply.
 *
 * @see ../../../../tools/dxfeed/specs/asyncapi.yml (channels)
 * @see ../../../../refs/effect/packages/effect/src/socket/Socket.ts (readerString and Writer.write)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export const openProtocol = bindProtocol(
  ClientMessage,
  MessageHeader,
  ServerMessage,
);
