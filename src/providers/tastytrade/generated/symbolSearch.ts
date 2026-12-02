import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type SymbolData = {
  readonly symbol?: string;
  readonly description?: string;
  readonly "listed-market"?: string;
  readonly "price-increments"?: string;
  readonly "trading-hours"?: string;
  readonly options?: boolean;
  readonly "instrument-type"?: string;
} & { readonly [x: string]: Schema.Json };

export const SymbolData = Schema.StructWithRest(
  Schema.Struct({
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The instrument's unique symbol, used as its primary identifier across lookups, order legs, and positions.",
        examples: ["AAPL"],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Human-readable company or instrument name for display alongside the symbol.",
        examples: ["APPLE INC"],
      }),
    ),
    "listed-market": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Code of the market where the instrument is listed (e.g. `XNAS`, `ARCX`, `OTC`).",
        examples: ["XNAS"],
      }),
    ),
    "price-increments": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Allowable price increments (tick sizes) for the instrument, expressed as a string.",
      }),
    ),
    "trading-hours": Schema.optionalKey(
      Schema.String.annotate({
        description: "Trading hours for the instrument.",
      }),
    ),
    options: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the instrument has listed options available for trading.",
        examples: [true],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The kind of instrument the symbol represents, e.g. Equity, Equity Option, Future, Future Option, or Cryptocurrency.",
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
    "A lightweight search result describing an instrument that matched a symbol search. It carries just enough metadata (name, market, instrument type, options availability) to display a match in a symbol picker; fetch the full instrument definition from the `/instruments/...` endpoints once the exact symbol is known.",
  identifier: "SymbolData",
});

export type SearchSymbolsPathParams = { readonly symbol: string };

export const SearchSymbolsPathParams = Schema.Struct({ symbol: Schema.String });

export type SearchSymbols200 = {
  readonly data: SymbolData;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const SearchSymbols200 = Schema.StructWithRest(
  Schema.Struct({
    data: SymbolData,
    context: Schema.String.annotate({ examples: ["/symbols/search/{symbol}"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type SearchSymbols401 = {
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

export const SearchSymbols401 = Schema.StructWithRest(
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

export type SearchSymbols403 = {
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

export const SearchSymbols403 = Schema.StructWithRest(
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

export type SearchSymbols429 = {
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

export const SearchSymbols429 = Schema.StructWithRest(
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

class SymbolSearchGroup extends HttpApiGroup.make("symbol-search").add(
  HttpApiEndpoint.get("searchSymbols", "/symbols/search/:symbol", {
    params: SearchSymbolsPathParams,
    success: SearchSymbols200,
    error: [
      SearchSymbols401.pipe(HttpApiSchema.status(401)),
      SearchSymbols403.pipe(HttpApiSchema.status(403)),
      SearchSymbols429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "searchSymbols")
    .annotate(OpenApi.Summary, "Search Symbols")
    .annotate(
      OpenApi.Description,
      "Search tastytrade's tradeable instruments by symbol or symbol fragment — for example, searching `AAP` returns both `AAP` and `AAPL` — letting you power type-ahead and symbol-picker experiences. Each match returns lightweight metadata such as the company name, listed market, instrument type, and whether the symbol has listed options. This is a read-only lookup; use the full `/instruments/...` endpoints once you know the exact symbol you want to trade.",
    ),
) {}

export class TastytradeSymbolSearchApi extends HttpApi.make(
  "TastytradeSymbolSearchApi",
)
  .annotate(OpenApi.Title, "Symbol Search")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(OpenApi.Description, "tastytrade Symbol Search API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(SymbolSearchGroup) {}
