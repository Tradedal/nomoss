import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type NetLiqOhlc = {
  readonly open?: number;
  readonly high?: number;
  readonly low?: number;
  readonly close?: number;
  readonly totalOpen?: number;
  readonly totalHigh?: number;
  readonly totalLow?: number;
  readonly totalClose?: number;
  readonly pendingCashOpen?: number;
  readonly pendingCashHigh?: number;
  readonly pendingCashLow?: number;
  readonly pendingCashClose?: number;
  readonly time?: string;
} & { readonly [x: string]: Schema.Json };

export const NetLiqOhlc = Schema.StructWithRest(
  Schema.Struct({
    open: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Net liquidating value at the start of the interval.",
        examples: [32100.5],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    high: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Highest net liquidating value observed during the interval.",
        examples: [32650.75],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    low: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Lowest net liquidating value observed during the interval.",
        examples: [31980.25],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    close: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Net liquidating value at the end of the interval.",
        examples: [32520.734],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    totalOpen: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Total net liquidating value at the start of the interval.",
        examples: [32100.5],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    totalHigh: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Highest total net liquidating value observed during the interval.",
        examples: [32650.75],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    totalLow: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Lowest total net liquidating value observed during the interval.",
        examples: [31980.25],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    totalClose: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Total net liquidating value at the end of the interval.",
        examples: [32520.734],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    pendingCashOpen: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Pending cash (cash mid-transfer that has not cleared) at the start of the interval. Usually 0.",
        examples: [0],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    pendingCashHigh: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Highest pending cash observed during the interval. Usually 0.",
        examples: [0],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    pendingCashLow: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Lowest pending cash observed during the interval. Usually 0.",
        examples: [0],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    pendingCashClose: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Pending cash at the end of the interval. Usually 0.",
        examples: [0],
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    time: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Timestamp marking the record within the requested window.",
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
    "A single open/high/low/close record of an account's net liquidating value over an interval. The `open`/`high`/`low`/`close` fields track the account's net liquidating value, and the `pendingCash*` fields track cash that is temporarily in a holding period while a cash transfer is processed.",
  identifier: "NetLiqOhlc",
});

export type GetNetLiqHistoryPathParams = { readonly accountNumber: string };

export const GetNetLiqHistoryPathParams = Schema.Struct({
  accountNumber: Schema.String,
});

export type GetNetLiqHistoryQuery = {
  readonly "time-back"?: "1d" | "1w" | "1m" | "3m" | "6m" | "1y" | "all";
  readonly "start-time"?: string;
  readonly "end-time"?: string;
  readonly interval?: string;
};

export const GetNetLiqHistoryQuery = Schema.Struct({
  "time-back": Schema.optionalKey(
    Schema.Literals(["1d", "1w", "1m", "3m", "6m", "1y", "all"]),
  ),
  "start-time": Schema.optionalKey(Schema.String),
  "end-time": Schema.optionalKey(Schema.String),
  interval: Schema.optionalKey(Schema.String),
});

export type GetNetLiqHistory200 = {
  readonly data: NetLiqOhlc;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetNetLiqHistory200 = Schema.StructWithRest(
  Schema.Struct({
    data: NetLiqOhlc,
    context: Schema.String.annotate({
      examples: ["/accounts/{accountNumber}/net-liq/history"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetNetLiqHistory401 = {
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

export const GetNetLiqHistory401 = Schema.StructWithRest(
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

export type GetNetLiqHistory403 = {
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

export const GetNetLiqHistory403 = Schema.StructWithRest(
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

export type GetNetLiqHistory404 = {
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

export const GetNetLiqHistory404 = Schema.StructWithRest(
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

export type GetNetLiqHistory429 = {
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

export const GetNetLiqHistory429 = Schema.StructWithRest(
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

class NetLiqControllerGroup extends HttpApiGroup.make("net-liq-controller").add(
  HttpApiEndpoint.get(
    "getNetLiqHistory",
    "/accounts/:accountNumber/net-liq/history",
    {
      params: GetNetLiqHistoryPathParams,
      query: GetNetLiqHistoryQuery,
      success: GetNetLiqHistory200,
      error: [
        GetNetLiqHistory401.pipe(HttpApiSchema.status(401)),
        GetNetLiqHistory403.pipe(HttpApiSchema.status(403)),
        GetNetLiqHistory404.pipe(HttpApiSchema.status(404)),
        GetNetLiqHistory429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getNetLiqHistory")
    .annotate(OpenApi.Summary, "Get Net-Liq History For Account")
    .annotate(
      OpenApi.Description,
      "Returns the account's net liquidating value history (the total current value of the account — roughly the cash you would end up with if you closed every position) as open/high/low/close data. Use the `time-back` parameter for a window relative to now (`1d`, `1w`, `1m`, `3m`, `6m`, `1y`, `all`), or supply `start-time`/`end-time` for an explicit window. This is a read-only endpoint and moves no money.",
    ),
) {}

export class TastytradeNetLiquidatingValueHistoryApi extends HttpApi.make(
  "TastytradeNetLiquidatingValueHistoryApi",
)
  .annotate(OpenApi.Title, "Net Liquidating Value History")
  .annotate(OpenApi.Version, "v0")
  .annotate(
    OpenApi.Description,
    "tastytrade Net Liquidating Value History API.",
  )
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(NetLiqControllerGroup) {}
