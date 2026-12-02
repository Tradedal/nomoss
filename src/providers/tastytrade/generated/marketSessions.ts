import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type SimpleSessionDeserializer = {
  readonly "close-at"?: string;
  readonly "close-at-ext"?: string;
  readonly "instrument-collection"?: string;
  readonly "open-at"?: string;
  readonly "start-at"?: string;
} & { readonly [x: string]: Schema.Json };

export const SimpleSessionDeserializer = Schema.StructWithRest(
  Schema.Struct({
    "close-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session closes.",
        format: "date-time",
      }),
    ),
    "close-at-ext": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time of the session's extended close.",
        format: "date-time",
      }),
    ),
    "instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument collection this session applies to, for example `Equity`, `CME`, or `CFE`.",
        examples: ["Equity"],
      }),
    ),
    "open-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session opens.",
        format: "date-time",
      }),
    ),
    "start-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session starts.",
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
    "A single trading session's timings for an instrument collection. Returned for each trading day when listing sessions over a date range.",
  identifier: "SimpleSessionDeserializer",
});

export type CurrentSessionDeserializer = {
  readonly "close-at"?: string;
  readonly "close-at-ext"?: string;
  readonly "instrument-collection"?: string;
  readonly "open-at"?: string;
  readonly "start-at"?: string;
  readonly "next-session"?: {
    readonly "close-at"?: string;
    readonly "close-at-ext"?: string;
    readonly "instrument-collection"?: string;
    readonly "open-at"?: string;
    readonly "session-date"?: string;
    readonly "start-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "previous-session"?: {
    readonly "close-at"?: string;
    readonly "close-at-ext"?: string;
    readonly "instrument-collection"?: string;
    readonly "open-at"?: string;
    readonly "session-date"?: string;
    readonly "start-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };

export const CurrentSessionDeserializer = Schema.StructWithRest(
  Schema.Struct({
    "close-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session closes.",
        format: "date-time",
      }),
    ),
    "close-at-ext": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time of the session's extended close.",
        format: "date-time",
      }),
    ),
    "instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument collection this session applies to, for example `Equity`, `CME`, or `CFE`.",
        examples: ["Equity"],
      }),
    ),
    "open-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session opens.",
        format: "date-time",
      }),
    ),
    "start-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session starts.",
        format: "date-time",
      }),
    ),
    "next-session": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "close-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "close-at-ext": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "instrument-collection": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "open-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "session-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "start-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "The next trading session that follows the current one.",
      }),
    ),
    "previous-session": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "close-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "close-at-ext": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "instrument-collection": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "open-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "session-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "start-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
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
          "The previous trading session that preceded the current one.",
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: "The current state of the market for this session.",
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
    "The current trading session for an instrument collection, including its state and the immediately previous and next sessions.",
  identifier: "CurrentSessionDeserializer",
});

export type CurrentSession = {
  readonly "close-at"?: string;
  readonly "close-at-ext"?: string;
  readonly "instrument-collection"?: string;
  readonly "open-at"?: string;
  readonly "start-at"?: string;
  readonly "next-session"?: {
    readonly "close-at"?: string;
    readonly "close-at-ext"?: string;
    readonly "instrument-collection"?: string;
    readonly "open-at"?: string;
    readonly "session-date"?: string;
    readonly "start-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly "previous-session"?: {
    readonly "close-at"?: string;
    readonly "close-at-ext"?: string;
    readonly "instrument-collection"?: string;
    readonly "open-at"?: string;
    readonly "session-date"?: string;
    readonly "start-at"?: string;
  } & { readonly [x: string]: Schema.Json };
  readonly state?: string;
} & { readonly [x: string]: Schema.Json };

export const CurrentSession = Schema.StructWithRest(
  Schema.Struct({
    "close-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session closes.",
        format: "date-time",
      }),
    ),
    "close-at-ext": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time of the session's extended close.",
        format: "date-time",
      }),
    ),
    "instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument collection this session applies to, for example `Equity`, `CME`, or `CFE`.",
        examples: ["Equity"],
      }),
    ),
    "open-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session opens.",
        format: "date-time",
      }),
    ),
    "start-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session starts.",
        format: "date-time",
      }),
    ),
    "next-session": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "close-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "close-at-ext": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "instrument-collection": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "open-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "session-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "start-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description: "The next trading session that follows the current one.",
      }),
    ),
    "previous-session": Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          "close-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "close-at-ext": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "instrument-collection": Schema.optionalKey(
            Schema.String.annotate({ description: "" }),
          ),
          "open-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
          ),
          "session-date": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date" }),
          ),
          "start-at": Schema.optionalKey(
            Schema.String.annotate({ description: "", format: "date-time" }),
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
          "The previous trading session that preceded the current one.",
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: "The current state of the market for this session.",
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
    "The current trading session for an instrument collection, including its state and the immediately previous and next sessions. Returned for equity and futures current-session endpoints.",
  identifier: "CurrentSession",
});

export type NextSession = {
  readonly "close-at"?: string;
  readonly "close-at-ext"?: string;
  readonly "instrument-collection"?: string;
  readonly "open-at"?: string;
  readonly "session-date"?: string;
  readonly "start-at"?: string;
} & { readonly [x: string]: Schema.Json };

export const NextSession = Schema.StructWithRest(
  Schema.Struct({
    "close-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session closes.",
        format: "date-time",
      }),
    ),
    "close-at-ext": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time of the session's extended close.",
        format: "date-time",
      }),
    ),
    "instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument collection this session applies to, for example `Equity`, `CME`, or `CFE`.",
        examples: ["Equity"],
      }),
    ),
    "open-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session opens.",
        format: "date-time",
      }),
    ),
    "session-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The calendar date (ISO-8601) of the trading session.",
        examples: ["2026-06-10"],
        format: "date",
      }),
    ),
    "start-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session starts.",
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
    "The next trading session for an instrument collection, identified by its session date along with its session timings.",
  identifier: "NextSession",
});

export type PreviousSession = {
  readonly "close-at"?: string;
  readonly "close-at-ext"?: string;
  readonly "instrument-collection"?: string;
  readonly "open-at"?: string;
  readonly "session-date"?: string;
  readonly "start-at"?: string;
} & { readonly [x: string]: Schema.Json };

export const PreviousSession = Schema.StructWithRest(
  Schema.Struct({
    "close-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session closes.",
        format: "date-time",
      }),
    ),
    "close-at-ext": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time of the session's extended close.",
        format: "date-time",
      }),
    ),
    "instrument-collection": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument collection this session applies to, for example `Equity`, `CME`, or `CFE`.",
        examples: ["Equity"],
      }),
    ),
    "open-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session opens.",
        format: "date-time",
      }),
    ),
    "session-date": Schema.optionalKey(
      Schema.String.annotate({
        description: "The calendar date (ISO-8601) of the trading session.",
        examples: ["2026-06-08"],
        format: "date",
      }),
    ),
    "start-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 date-time at which the session starts.",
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
    "The previous trading session for an instrument collection, identified by its session date along with its session timings.",
  identifier: "PreviousSession",
});

export type MarketCalendarDeserializer = {
  readonly "market-half-days"?: { readonly [x: string]: Schema.Json };
  readonly "market-holidays"?: { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const MarketCalendarDeserializer = Schema.StructWithRest(
  Schema.Struct({
    "market-half-days": Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        description:
          "Market half days — days on which the market closes early (a shortened session).",
      }),
    ),
    "market-holidays": Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        description:
          "Market holidays — days on which the market is fully closed and no trading takes place.",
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
    "A market calendar listing the non-trading and shortened-trading dates for an instrument collection.",
  identifier: "MarketCalendarDeserializer",
});

export type GetMarketTimeSessionsQuery = {
  readonly "from-date"?: string;
  readonly "instrument-collection"?: "Equity" | "CME" | "CFE";
  readonly "to-date": string;
};

export const GetMarketTimeSessionsQuery = Schema.Struct({
  "from-date": Schema.optionalKey(
    Schema.String.annotate({ default: "2026-11-16", format: "date" }),
  ),
  "instrument-collection": Schema.optionalKey(
    Schema.Literals(["Equity", "CME", "CFE"]).annotate({ default: "Equity" }),
  ),
  "to-date": Schema.String.annotate({ format: "date" }),
});

export type GetMarketTimeSessions200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<SimpleSessionDeserializer>;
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

export const GetMarketTimeSessions200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(SimpleSessionDeserializer) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/market-time/sessions"] }),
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

export type GetMarketTimeSessions401 = {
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

export const GetMarketTimeSessions401 = Schema.StructWithRest(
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

export type GetMarketTimeSessions422 = {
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

export const GetMarketTimeSessions422 = Schema.StructWithRest(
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

export type GetMarketTimeSessions429 = {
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

export const GetMarketTimeSessions429 = Schema.StructWithRest(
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

export type GetMarketTimeSessionsCurrentQuery = {
  readonly "instrument-collections": globalThis.ReadonlyArray<
    "CFE" | "CME" | "Equity"
  >;
};

export const GetMarketTimeSessionsCurrentQuery = Schema.Struct({
  "instrument-collections": Schema.Array(
    Schema.Literals(["CFE", "CME", "Equity"]),
  ),
});

export type GetMarketTimeSessionsCurrent200 = {
  readonly data: CurrentSessionDeserializer;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeSessionsCurrent200 = Schema.StructWithRest(
  Schema.Struct({
    data: CurrentSessionDeserializer,
    context: Schema.String.annotate({
      examples: ["/market-time/sessions/current"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMarketTimeSessionsCurrent401 = {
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

export const GetMarketTimeSessionsCurrent401 = Schema.StructWithRest(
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

export type GetMarketTimeSessionsCurrent422 = {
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

export const GetMarketTimeSessionsCurrent422 = Schema.StructWithRest(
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

export type GetMarketTimeSessionsCurrent429 = {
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

export const GetMarketTimeSessionsCurrent429 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsCurrentQuery = {
  readonly "current-time"?: string;
};

export const GetMarketTimeEquitiesSessionsCurrentQuery = Schema.Struct({
  "current-time": Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type GetMarketTimeEquitiesSessionsCurrent200 = {
  readonly data: CurrentSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeEquitiesSessionsCurrent200 = Schema.StructWithRest(
  Schema.Struct({
    data: CurrentSession,
    context: Schema.String.annotate({
      examples: ["/market-time/equities/sessions/current"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMarketTimeEquitiesSessionsCurrent401 = {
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

export const GetMarketTimeEquitiesSessionsCurrent401 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsCurrent422 = {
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

export const GetMarketTimeEquitiesSessionsCurrent422 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsCurrent429 = {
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

export const GetMarketTimeEquitiesSessionsCurrent429 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsNextQuery = { readonly date?: string };

export const GetMarketTimeEquitiesSessionsNextQuery = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ default: "2026-11-16", format: "date" }),
  ),
});

export type GetMarketTimeEquitiesSessionsNext200 = {
  readonly data: NextSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeEquitiesSessionsNext200 = Schema.StructWithRest(
  Schema.Struct({
    data: NextSession,
    context: Schema.String.annotate({
      examples: ["/market-time/equities/sessions/next"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMarketTimeEquitiesSessionsNext401 = {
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

export const GetMarketTimeEquitiesSessionsNext401 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsNext422 = {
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

export const GetMarketTimeEquitiesSessionsNext422 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsNext429 = {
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

export const GetMarketTimeEquitiesSessionsNext429 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsPreviousQuery = {
  readonly date?: string;
};

export const GetMarketTimeEquitiesSessionsPreviousQuery = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ default: "2026-11-16", format: "date" }),
  ),
});

export type GetMarketTimeEquitiesSessionsPrevious200 = {
  readonly data: PreviousSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeEquitiesSessionsPrevious200 = Schema.StructWithRest(
  Schema.Struct({
    data: PreviousSession,
    context: Schema.String.annotate({
      examples: ["/market-time/equities/sessions/previous"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetMarketTimeEquitiesSessionsPrevious401 = {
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

export const GetMarketTimeEquitiesSessionsPrevious401 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsPrevious422 = {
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

export const GetMarketTimeEquitiesSessionsPrevious422 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesSessionsPrevious429 = {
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

export const GetMarketTimeEquitiesSessionsPrevious429 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesHolidays200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<MarketCalendarDeserializer>;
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

export const GetMarketTimeEquitiesHolidays200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(MarketCalendarDeserializer) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/market-time/equities/holidays"],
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

export type GetMarketTimeEquitiesHolidays401 = {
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

export const GetMarketTimeEquitiesHolidays401 = Schema.StructWithRest(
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

export type GetMarketTimeEquitiesHolidays429 = {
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

export const GetMarketTimeEquitiesHolidays429 = Schema.StructWithRest(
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

export type GetMarketTimeFuturesSessionsCurrent200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<CurrentSession>;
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

export const GetMarketTimeFuturesSessionsCurrent200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(CurrentSession) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({
      examples: ["/market-time/futures/sessions/current"],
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

export type GetMarketTimeFuturesSessionsCurrent401 = {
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

export const GetMarketTimeFuturesSessionsCurrent401 = Schema.StructWithRest(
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

export type GetMarketTimeFuturesSessionsCurrent429 = {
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

export const GetMarketTimeFuturesSessionsCurrent429 = Schema.StructWithRest(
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

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollectionPathParams =
  { readonly instrument_collection: "CFE" | "CME" };

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollectionPathParams =
  Schema.Struct({ instrument_collection: Schema.Literals(["CFE", "CME"]) });

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollection200 = {
  readonly data: CurrentSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollection200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: CurrentSession,
      context: Schema.String.annotate({
        examples: [
          "/market-time/futures/sessions/current/{instrument_collection}",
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

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollection401 = {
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

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollection401 =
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

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollection404 = {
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

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollection404 =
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

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollection422 = {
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

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollection422 =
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

export type GetMarketTimeFuturesSessionsCurrentInstrumentCollection429 = {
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

export const GetMarketTimeFuturesSessionsCurrentInstrumentCollection429 =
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

export type GetMarketTimeFuturesSessionsNextInstrumentCollectionPathParams = {
  readonly instrument_collection: "CFE" | "CME";
};

export const GetMarketTimeFuturesSessionsNextInstrumentCollectionPathParams =
  Schema.Struct({ instrument_collection: Schema.Literals(["CFE", "CME"]) });

export type GetMarketTimeFuturesSessionsNextInstrumentCollectionQuery = {
  readonly date?: string;
};

export const GetMarketTimeFuturesSessionsNextInstrumentCollectionQuery =
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.annotate({ default: "2026-11-16", format: "date" }),
    ),
  });

export type GetMarketTimeFuturesSessionsNextInstrumentCollection200 = {
  readonly data: NextSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeFuturesSessionsNextInstrumentCollection200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: NextSession,
      context: Schema.String.annotate({
        examples: [
          "/market-time/futures/sessions/next/{instrument_collection}",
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

export type GetMarketTimeFuturesSessionsNextInstrumentCollection401 = {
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

export const GetMarketTimeFuturesSessionsNextInstrumentCollection401 =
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

export type GetMarketTimeFuturesSessionsNextInstrumentCollection404 = {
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

export const GetMarketTimeFuturesSessionsNextInstrumentCollection404 =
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

export type GetMarketTimeFuturesSessionsNextInstrumentCollection422 = {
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

export const GetMarketTimeFuturesSessionsNextInstrumentCollection422 =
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

export type GetMarketTimeFuturesSessionsNextInstrumentCollection429 = {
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

export const GetMarketTimeFuturesSessionsNextInstrumentCollection429 =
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

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollectionPathParams =
  { readonly instrument_collection: "CFE" | "CME" };

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollectionPathParams =
  Schema.Struct({ instrument_collection: Schema.Literals(["CFE", "CME"]) });

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollectionQuery = {
  readonly date?: string;
};

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollectionQuery =
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.annotate({ default: "2026-11-16", format: "date" }),
    ),
  });

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollection200 = {
  readonly data: PreviousSession;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollection200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: PreviousSession,
      context: Schema.String.annotate({
        examples: [
          "/market-time/futures/sessions/previous/{instrument_collection}",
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

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollection401 = {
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

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollection401 =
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

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollection404 = {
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

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollection404 =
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

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollection422 = {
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

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollection422 =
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

export type GetMarketTimeFuturesSessionsPreviousInstrumentCollection429 = {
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

export const GetMarketTimeFuturesSessionsPreviousInstrumentCollection429 =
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

export type GetMarketTimeFuturesHolidaysInstrumentCollectionPathParams = {
  readonly instrument_collection: "CFE" | "CME";
};

export const GetMarketTimeFuturesHolidaysInstrumentCollectionPathParams =
  Schema.Struct({ instrument_collection: Schema.Literals(["CFE", "CME"]) });

export type GetMarketTimeFuturesHolidaysInstrumentCollection200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<MarketCalendarDeserializer>;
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

export const GetMarketTimeFuturesHolidaysInstrumentCollection200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.StructWithRest(
        Schema.Struct({ items: Schema.Array(MarketCalendarDeserializer) }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ),
      context: Schema.String.annotate({
        examples: ["/market-time/futures/holidays/{instrument_collection}"],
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

export type GetMarketTimeFuturesHolidaysInstrumentCollection401 = {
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

export const GetMarketTimeFuturesHolidaysInstrumentCollection401 =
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

export type GetMarketTimeFuturesHolidaysInstrumentCollection404 = {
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

export const GetMarketTimeFuturesHolidaysInstrumentCollection404 =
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

export type GetMarketTimeFuturesHolidaysInstrumentCollection422 = {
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

export const GetMarketTimeFuturesHolidaysInstrumentCollection422 =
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

export type GetMarketTimeFuturesHolidaysInstrumentCollection429 = {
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

export const GetMarketTimeFuturesHolidaysInstrumentCollection429 =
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

class MarketTimeGroup extends HttpApiGroup.make("market-time").add(
  HttpApiEndpoint.get("getMarketTimeSessions", "/market-time/sessions", {
    query: GetMarketTimeSessionsQuery,
    success: GetMarketTimeSessions200,
    error: [
      GetMarketTimeSessions401.pipe(HttpApiSchema.status(401)),
      GetMarketTimeSessions422.pipe(HttpApiSchema.status(422)),
      GetMarketTimeSessions429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getMarketTimeSessions")
    .annotate(OpenApi.Summary, "List Sessions For Date Range")
    .annotate(
      OpenApi.Description,
      "Returns the timings for each trading session in a date range for a single instrument collection. Pass `from-date`, `to-date`, and optionally `instrument-collection` (defaults to `Equity`); the span between `from-date` and `to-date` must not exceed 9 months. Useful for building a calendar of market hours.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeSessionsCurrent",
    "/market-time/sessions/current",
    {
      query: GetMarketTimeSessionsCurrentQuery,
      success: GetMarketTimeSessionsCurrent200,
      error: [
        GetMarketTimeSessionsCurrent401.pipe(HttpApiSchema.status(401)),
        GetMarketTimeSessionsCurrent422.pipe(HttpApiSchema.status(422)),
        GetMarketTimeSessionsCurrent429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeSessionsCurrent")
    .annotate(OpenApi.Summary, "Get Current Sessions By Collection")
    .annotate(
      OpenApi.Description,
      "Returns the current trading session, plus its previous and next sessions, for an instrument collection supplied via the required `instrument-collections[]` query parameter (`CFE`, `CME`, or `Equity`). Use this to check the current market state.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeEquitiesSessionsCurrent",
    "/market-time/equities/sessions/current",
    {
      query: GetMarketTimeEquitiesSessionsCurrentQuery,
      success: GetMarketTimeEquitiesSessionsCurrent200,
      error: [
        GetMarketTimeEquitiesSessionsCurrent401.pipe(HttpApiSchema.status(401)),
        GetMarketTimeEquitiesSessionsCurrent422.pipe(HttpApiSchema.status(422)),
        GetMarketTimeEquitiesSessionsCurrent429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeEquitiesSessionsCurrent")
    .annotate(OpenApi.Summary, "Get Current Equities Session")
    .annotate(
      OpenApi.Description,
      "Returns the current equities trading session along with its previous and next sessions. Optionally pass `current-time` to evaluate the session as of a specific instant instead of now; the response `state` field indicates the market's current state.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeEquitiesSessionsNext",
    "/market-time/equities/sessions/next",
    {
      query: GetMarketTimeEquitiesSessionsNextQuery,
      success: GetMarketTimeEquitiesSessionsNext200,
      error: [
        GetMarketTimeEquitiesSessionsNext401.pipe(HttpApiSchema.status(401)),
        GetMarketTimeEquitiesSessionsNext422.pipe(HttpApiSchema.status(422)),
        GetMarketTimeEquitiesSessionsNext429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeEquitiesSessionsNext")
    .annotate(OpenApi.Summary, "Get Next Equities Session")
    .annotate(
      OpenApi.Description,
      "Returns the next equities trading session. Optionally pass `date` to find the first session on or after that date instead of after today.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeEquitiesSessionsPrevious",
    "/market-time/equities/sessions/previous",
    {
      query: GetMarketTimeEquitiesSessionsPreviousQuery,
      success: GetMarketTimeEquitiesSessionsPrevious200,
      error: [
        GetMarketTimeEquitiesSessionsPrevious401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarketTimeEquitiesSessionsPrevious422.pipe(
          HttpApiSchema.status(422),
        ),
        GetMarketTimeEquitiesSessionsPrevious429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeEquitiesSessionsPrevious")
    .annotate(OpenApi.Summary, "Get Previous Equities Session")
    .annotate(
      OpenApi.Description,
      "Returns the previous equities trading session. Optionally pass `date` to find the most recent session before that date instead of before today.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeEquitiesHolidays",
    "/market-time/equities/holidays",
    {
      success: GetMarketTimeEquitiesHolidays200,
      error: [
        GetMarketTimeEquitiesHolidays401.pipe(HttpApiSchema.status(401)),
        GetMarketTimeEquitiesHolidays429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeEquitiesHolidays")
    .annotate(OpenApi.Summary, "Get Equity Market Holidays")
    .annotate(
      OpenApi.Description,
      "Returns the equity market calendar, listing full-day market holidays and early-close half days. Use it to skip non-trading dates and to flag shortened sessions in your scheduling logic.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeFuturesSessionsCurrent",
    "/market-time/futures/sessions/current",
    {
      success: GetMarketTimeFuturesSessionsCurrent200,
      error: [
        GetMarketTimeFuturesSessionsCurrent401.pipe(HttpApiSchema.status(401)),
        GetMarketTimeFuturesSessionsCurrent429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarketTimeFuturesSessionsCurrent")
    .annotate(OpenApi.Summary, "Get Current Futures Sessions")
    .annotate(
      OpenApi.Description,
      "Returns the current trading session for each supported futures exchange (`CFE` and `CME`), each with its previous and next sessions. Use this to see the current session state across all futures collections in a single call.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeFuturesSessionsCurrentInstrumentCollection",
    "/market-time/futures/sessions/current/:instrument_collection",
    {
      params: GetMarketTimeFuturesSessionsCurrentInstrumentCollectionPathParams,
      success: GetMarketTimeFuturesSessionsCurrentInstrumentCollection200,
      error: [
        GetMarketTimeFuturesSessionsCurrentInstrumentCollection401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarketTimeFuturesSessionsCurrentInstrumentCollection404.pipe(
          HttpApiSchema.status(404),
        ),
        GetMarketTimeFuturesSessionsCurrentInstrumentCollection422.pipe(
          HttpApiSchema.status(422),
        ),
        GetMarketTimeFuturesSessionsCurrentInstrumentCollection429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getMarketTimeFuturesSessionsCurrentInstrumentCollection",
    )
    .annotate(OpenApi.Summary, "Get Current Futures Session By Exchange")
    .annotate(
      OpenApi.Description,
      "Returns the current trading session for a single futures exchange identified by the `instrument_collection` path parameter (`CFE` or `CME`), including its previous and next sessions and current session state.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeFuturesSessionsNextInstrumentCollection",
    "/market-time/futures/sessions/next/:instrument_collection",
    {
      params: GetMarketTimeFuturesSessionsNextInstrumentCollectionPathParams,
      query: GetMarketTimeFuturesSessionsNextInstrumentCollectionQuery,
      success: GetMarketTimeFuturesSessionsNextInstrumentCollection200,
      error: [
        GetMarketTimeFuturesSessionsNextInstrumentCollection401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarketTimeFuturesSessionsNextInstrumentCollection404.pipe(
          HttpApiSchema.status(404),
        ),
        GetMarketTimeFuturesSessionsNextInstrumentCollection422.pipe(
          HttpApiSchema.status(422),
        ),
        GetMarketTimeFuturesSessionsNextInstrumentCollection429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getMarketTimeFuturesSessionsNextInstrumentCollection",
    )
    .annotate(OpenApi.Summary, "Get Next Futures Session By Exchange")
    .annotate(
      OpenApi.Description,
      "Returns the next trading session for a single futures exchange (`CFE` or `CME`) given by the `instrument_collection` path parameter. Optionally pass `date` to find the first session on or after that date.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeFuturesSessionsPreviousInstrumentCollection",
    "/market-time/futures/sessions/previous/:instrument_collection",
    {
      params:
        GetMarketTimeFuturesSessionsPreviousInstrumentCollectionPathParams,
      query: GetMarketTimeFuturesSessionsPreviousInstrumentCollectionQuery,
      success: GetMarketTimeFuturesSessionsPreviousInstrumentCollection200,
      error: [
        GetMarketTimeFuturesSessionsPreviousInstrumentCollection401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarketTimeFuturesSessionsPreviousInstrumentCollection404.pipe(
          HttpApiSchema.status(404),
        ),
        GetMarketTimeFuturesSessionsPreviousInstrumentCollection422.pipe(
          HttpApiSchema.status(422),
        ),
        GetMarketTimeFuturesSessionsPreviousInstrumentCollection429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getMarketTimeFuturesSessionsPreviousInstrumentCollection",
    )
    .annotate(OpenApi.Summary, "Get Previous Futures Session By Exchange")
    .annotate(
      OpenApi.Description,
      "Returns the previous trading session for a single futures exchange (`CFE` or `CME`) given by the `instrument_collection` path parameter. Optionally pass `date` to find the most recent session before that date.",
    ),
  HttpApiEndpoint.get(
    "getMarketTimeFuturesHolidaysInstrumentCollection",
    "/market-time/futures/holidays/:instrument_collection",
    {
      params: GetMarketTimeFuturesHolidaysInstrumentCollectionPathParams,
      success: GetMarketTimeFuturesHolidaysInstrumentCollection200,
      error: [
        GetMarketTimeFuturesHolidaysInstrumentCollection401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarketTimeFuturesHolidaysInstrumentCollection404.pipe(
          HttpApiSchema.status(404),
        ),
        GetMarketTimeFuturesHolidaysInstrumentCollection422.pipe(
          HttpApiSchema.status(422),
        ),
        GetMarketTimeFuturesHolidaysInstrumentCollection429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getMarketTimeFuturesHolidaysInstrumentCollection",
    )
    .annotate(OpenApi.Summary, "Get Futures Market Holidays By Exchange")
    .annotate(
      OpenApi.Description,
      "Returns the futures market calendar for a single exchange (`CFE` or `CME`) given by the `instrument_collection` path parameter, listing full-day market holidays and early-close half days for that exchange.",
    ),
) {}

export class TastytradeMarketSessionsApi extends HttpApi.make(
  "TastytradeMarketSessionsApi",
)
  .annotate(OpenApi.Title, "Market Sessions")
  .annotate(OpenApi.Version, "2.3.0")
  .annotate(OpenApi.Description, "tastytrade Market Sessions API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(MarketTimeGroup) {}
