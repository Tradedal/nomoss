import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type Watchlist = {
  readonly name?: string;
  readonly "watchlist-entries"?: globalThis.ReadonlyArray<
    { readonly symbol: string; readonly "instrument-type"?: string } & {
      readonly [x: string]: Schema.Json;
    }
  >;
  readonly "cms-id"?: string;
  readonly "group-name"?: string;
  readonly "order-index"?: number;
} & { readonly [x: string]: Schema.Json };

export const Watchlist = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the watchlist. For user watchlists it is the `watchlist_name` path parameter; URL-encode it when it contains spaces.",
        examples: ["Tech Megacaps"],
      }),
    ),
    "watchlist-entries": Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            symbol: Schema.String,
            "instrument-type": Schema.optionalKey(Schema.String),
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
    "cms-id": Schema.optionalKey(
      Schema.String.annotate({
        description: "Content management system identifier of the watchlist.",
        examples: ["tt-tech-megacaps"],
      }),
    ),
    "group-name": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The group this watchlist belongs to, used to organize related watchlists.",
        examples: ["Sectors"],
      }),
    ),
    "order-index": Schema.optionalKey(
      Schema.Number.annotate({
        description: "The order index of the watchlist.",
        examples: [10],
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
    "A named collection of instruments to track. Used for both user watchlists and read-only public watchlists. JSON keys are dasherized.",
  identifier: "Watchlist",
});

export type PostWatchlists = {
  readonly name: string;
  readonly "group-name"?: string;
  readonly "order-index"?: number;
  readonly "watchlist-entries": globalThis.ReadonlyArray<
    { readonly symbol: string; readonly "instrument-type"?: string } & {
      readonly [x: string]: Schema.Json;
    }
  >;
} & { readonly [x: string]: Schema.Json };

export const PostWatchlists = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The watchlist name.",
      examples: ["Tech Megacaps"],
    }),
    "group-name": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional group the watchlist belongs to, used to organize related watchlists.",
        examples: ["Sectors"],
      }),
    ),
    "order-index": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Optional order index of the watchlist. Defaults to `9999`.",
        default: 9999,
        examples: [10],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "watchlist-entries": Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description: "The instrument symbol",
          }),
          "instrument-type": Schema.optionalKey(
            Schema.String.annotate({ description: "The instrument type" }),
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
        "The instruments being watched. Each entry requires a `symbol`; `instrument-type` is optional.",
      examples: [
        [
          { symbol: "AAPL", "instrument-type": "Equity" },
          { symbol: "MSFT", "instrument-type": "Equity" },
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
  description:
    "Request body for creating a user watchlist. Requires `name` and `watchlist-entries`.",
  identifier: "postWatchlists",
});

export type PutWatchlistsWatchlistName = {
  readonly name: string;
  readonly "group-name"?: string;
  readonly "order-index"?: number;
  readonly "watchlist-entries": globalThis.ReadonlyArray<
    { readonly symbol: string; readonly "instrument-type"?: string } & {
      readonly [x: string]: Schema.Json;
    }
  >;
} & { readonly [x: string]: Schema.Json };

export const PutWatchlistsWatchlistName = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The watchlist name.",
      examples: ["Tech Megacaps"],
    }),
    "group-name": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional group the watchlist belongs to, used to organize related watchlists.",
        examples: ["Sectors"],
      }),
    ),
    "order-index": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Optional order index of the watchlist. Defaults to `9999`.",
        default: 9999,
        examples: [10],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "watchlist-entries": Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          symbol: Schema.String.annotate({
            description: "The instrument symbol",
          }),
          "instrument-type": Schema.optionalKey(
            Schema.String.annotate({ description: "The instrument type" }),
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
        "The complete set of instruments to keep. Each entry requires a `symbol`; `instrument-type` is optional.",
      examples: [
        [
          { symbol: "AAPL", "instrument-type": "Equity" },
          { symbol: "MSFT", "instrument-type": "Equity" },
          { symbol: "NVDA", "instrument-type": "Equity" },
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
  description:
    "Request body for replacing a user watchlist. This is a full replacement: send the complete `watchlist-entries` array you want to keep — omitted entries are removed. Requires `name` and `watchlist-entries`.",
  identifier: "putWatchlistsWatchlistName",
});

export type PairsWatchlist = {
  readonly name?: string;
  readonly "pairs-equations"?: { readonly [x: string]: Schema.Json };
  readonly "order-index"?: number;
} & { readonly [x: string]: Schema.Json };

export const PairsWatchlist = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The unique name of the pairs watchlist.",
        examples: ["Index Pairs"],
      }),
    ),
    "pairs-equations": Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ).annotate({
        description:
          "The equations defining the instrument pairs tracked by this watchlist. The structure is not formally specified; inspect a live response before coding against it.",
      }),
    ),
    "order-index": Schema.optionalKey(
      Schema.Number.annotate({
        description: "The order index of the pairs watchlist.",
        examples: [0],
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
    "A read-only tastytrade-published pairs watchlist that groups related instruments via pairs equations for pairs-trading analysis. JSON keys are dasherized.",
  identifier: "PairsWatchlist",
});

export type GetPublicWatchlistsQuery = { readonly "counts-only"?: boolean };

export const GetPublicWatchlistsQuery = Schema.Struct({
  "counts-only": Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
});

export type GetPublicWatchlists200 = {
  readonly context?: string;
  readonly data: { readonly items: globalThis.ReadonlyArray<Watchlist> } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };

export const GetPublicWatchlists200 = Schema.StructWithRest(
  Schema.Struct({
    context: Schema.optionalKey(Schema.String),
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Watchlist) }),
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
);

export type GetPublicWatchlists401 = {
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

export const GetPublicWatchlists401 = Schema.StructWithRest(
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

export type GetPublicWatchlists429 = {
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

export const GetPublicWatchlists429 = Schema.StructWithRest(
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

export type GetPublicWatchlistsWatchlistNamePathParams = {
  readonly watchlist_name: number;
};

export const GetPublicWatchlistsWatchlistNamePathParams = Schema.Struct({
  watchlist_name: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetPublicWatchlistsWatchlistName200 = {
  readonly data: Watchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetPublicWatchlistsWatchlistName200 = Schema.StructWithRest(
  Schema.Struct({
    data: Watchlist,
    context: Schema.String.annotate({
      examples: ["/public-watchlists/{watchlist_name}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPublicWatchlistsWatchlistName401 = {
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

export const GetPublicWatchlistsWatchlistName401 = Schema.StructWithRest(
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

export type GetPublicWatchlistsWatchlistName404 = {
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

export const GetPublicWatchlistsWatchlistName404 = Schema.StructWithRest(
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

export type GetPublicWatchlistsWatchlistName429 = {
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

export const GetPublicWatchlistsWatchlistName429 = Schema.StructWithRest(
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

export type GetWatchlists200 = {
  readonly context?: string;
  readonly data: { readonly items: globalThis.ReadonlyArray<Watchlist> } & {
    readonly [x: string]: Schema.Json;
  };
} & { readonly [x: string]: Schema.Json };

export const GetWatchlists200 = Schema.StructWithRest(
  Schema.Struct({
    context: Schema.optionalKey(Schema.String),
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(Watchlist) }),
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
);

export type GetWatchlists401 = {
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

export const GetWatchlists401 = Schema.StructWithRest(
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

export type GetWatchlists429 = {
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

export const GetWatchlists429 = Schema.StructWithRest(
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

export type PostWatchlistsRequestJson = PostWatchlists;

export const PostWatchlistsRequestJson = PostWatchlists;

export type PostWatchlists201 = {
  readonly data: Watchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostWatchlists201 = Schema.StructWithRest(
  Schema.Struct({
    data: Watchlist,
    context: Schema.String.annotate({ examples: ["/watchlists"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostWatchlists401 = {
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

export const PostWatchlists401 = Schema.StructWithRest(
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

export type PostWatchlists403 = {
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

export const PostWatchlists403 = Schema.StructWithRest(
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

export type PostWatchlists422 = {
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

export const PostWatchlists422 = Schema.StructWithRest(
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

export type PostWatchlists429 = {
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

export const PostWatchlists429 = Schema.StructWithRest(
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

export type GetWatchlistsWatchlistNamePathParams = {
  readonly watchlist_name: string;
};

export const GetWatchlistsWatchlistNamePathParams = Schema.Struct({
  watchlist_name: Schema.String,
});

export type GetWatchlistsWatchlistName200 = {
  readonly data: Watchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetWatchlistsWatchlistName200 = Schema.StructWithRest(
  Schema.Struct({
    data: Watchlist,
    context: Schema.String.annotate({
      examples: ["/watchlists/{watchlist_name}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetWatchlistsWatchlistName401 = {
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

export const GetWatchlistsWatchlistName401 = Schema.StructWithRest(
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

export type GetWatchlistsWatchlistName404 = {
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

export const GetWatchlistsWatchlistName404 = Schema.StructWithRest(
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

export type GetWatchlistsWatchlistName429 = {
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

export const GetWatchlistsWatchlistName429 = Schema.StructWithRest(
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

export type PutWatchlistsWatchlistNamePathParams = {
  readonly watchlist_name: string;
};

export const PutWatchlistsWatchlistNamePathParams = Schema.Struct({
  watchlist_name: Schema.String,
});

export type PutWatchlistsWatchlistNameRequestJson = PutWatchlistsWatchlistName;

export const PutWatchlistsWatchlistNameRequestJson = PutWatchlistsWatchlistName;

export type PutWatchlistsWatchlistName200 = {
  readonly data: Watchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PutWatchlistsWatchlistName200 = Schema.StructWithRest(
  Schema.Struct({
    data: Watchlist,
    context: Schema.String.annotate({
      examples: ["/watchlists/{watchlist_name}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PutWatchlistsWatchlistName401 = {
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

export const PutWatchlistsWatchlistName401 = Schema.StructWithRest(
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

export type PutWatchlistsWatchlistName403 = {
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

export const PutWatchlistsWatchlistName403 = Schema.StructWithRest(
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

export type PutWatchlistsWatchlistName404 = {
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

export const PutWatchlistsWatchlistName404 = Schema.StructWithRest(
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

export type PutWatchlistsWatchlistName422 = {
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

export const PutWatchlistsWatchlistName422 = Schema.StructWithRest(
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

export type PutWatchlistsWatchlistName429 = {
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

export const PutWatchlistsWatchlistName429 = Schema.StructWithRest(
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

export type DeleteWatchlistsWatchlistNamePathParams = {
  readonly watchlist_name: string;
};

export const DeleteWatchlistsWatchlistNamePathParams = Schema.Struct({
  watchlist_name: Schema.String,
});

export type DeleteWatchlistsWatchlistName200 = {
  readonly data: Watchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const DeleteWatchlistsWatchlistName200 = Schema.StructWithRest(
  Schema.Struct({
    data: Watchlist,
    context: Schema.String.annotate({
      examples: ["/watchlists/{watchlist_name}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type DeleteWatchlistsWatchlistName401 = {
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

export const DeleteWatchlistsWatchlistName401 = Schema.StructWithRest(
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

export type DeleteWatchlistsWatchlistName403 = {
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

export const DeleteWatchlistsWatchlistName403 = Schema.StructWithRest(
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

export type DeleteWatchlistsWatchlistName404 = {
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

export const DeleteWatchlistsWatchlistName404 = Schema.StructWithRest(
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

export type DeleteWatchlistsWatchlistName429 = {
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

export const DeleteWatchlistsWatchlistName429 = Schema.StructWithRest(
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

export type GetPairsWatchlists200 = {
  readonly data: {
    readonly items: globalThis.ReadonlyArray<PairsWatchlist>;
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

export const GetPairsWatchlists200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({ items: Schema.Array(PairsWatchlist) }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
    context: Schema.String.annotate({ examples: ["/pairs-watchlists"] }),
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

export type GetPairsWatchlists401 = {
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

export const GetPairsWatchlists401 = Schema.StructWithRest(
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

export type GetPairsWatchlists429 = {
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

export const GetPairsWatchlists429 = Schema.StructWithRest(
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

export type GetPairsWatchlistsPairsWatchlistNamePathParams = {
  readonly pairs_watchlist_name: number;
};

export const GetPairsWatchlistsPairsWatchlistNamePathParams = Schema.Struct({
  pairs_watchlist_name: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type GetPairsWatchlistsPairsWatchlistName200 = {
  readonly data: PairsWatchlist;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetPairsWatchlistsPairsWatchlistName200 = Schema.StructWithRest(
  Schema.Struct({
    data: PairsWatchlist,
    context: Schema.String.annotate({
      examples: ["/pairs-watchlists/{pairs_watchlist_name}"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetPairsWatchlistsPairsWatchlistName401 = {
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

export const GetPairsWatchlistsPairsWatchlistName401 = Schema.StructWithRest(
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

export type GetPairsWatchlistsPairsWatchlistName404 = {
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

export const GetPairsWatchlistsPairsWatchlistName404 = Schema.StructWithRest(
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

export type GetPairsWatchlistsPairsWatchlistName429 = {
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

export const GetPairsWatchlistsPairsWatchlistName429 = Schema.StructWithRest(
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

class PublicWatchlistsGroup extends HttpApiGroup.make("public-watchlists").add(
  HttpApiEndpoint.get("getPublicWatchlists", "/public-watchlists", {
    query: GetPublicWatchlistsQuery,
    success: GetPublicWatchlists200,
    error: [
      GetPublicWatchlists401.pipe(HttpApiSchema.status(401)),
      GetPublicWatchlists429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getPublicWatchlists")
    .annotate(OpenApi.Summary, "List Public Watchlists")
    .annotate(
      OpenApi.Description,
      'Returns every read-only tastytrade-published ("public") watchlist available to all clients. An optional boolean `counts-only` query parameter (default `false`) is supported.',
    ),
  HttpApiEndpoint.get(
    "getPublicWatchlistsWatchlistName",
    "/public-watchlists/:watchlist_name",
    {
      params: GetPublicWatchlistsWatchlistNamePathParams,
      success: GetPublicWatchlistsWatchlistName200,
      error: [
        GetPublicWatchlistsWatchlistName401.pipe(HttpApiSchema.status(401)),
        GetPublicWatchlistsWatchlistName404.pipe(HttpApiSchema.status(404)),
        GetPublicWatchlistsWatchlistName429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getPublicWatchlistsWatchlistName")
    .annotate(OpenApi.Summary, "Get Public Watchlist")
    .annotate(
      OpenApi.Description,
      "Returns a single read-only tastytrade public watchlist along with its full `watchlist-entries`.",
    ),
) {}

class UserWatchlistsGroup extends HttpApiGroup.make("user-watchlists").add(
  HttpApiEndpoint.get("getWatchlists", "/watchlists", {
    success: GetWatchlists200,
    error: [
      GetWatchlists401.pipe(HttpApiSchema.status(401)),
      GetWatchlists429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getWatchlists")
    .annotate(OpenApi.Summary, "List Watchlists")
    .annotate(
      OpenApi.Description,
      "Returns every watchlist belonging to the authenticated user, each with its full `watchlist-entries`.",
    ),
  HttpApiEndpoint.post("postWatchlists", "/watchlists", {
    payload: PostWatchlistsRequestJson,
    success: PostWatchlists201.pipe(HttpApiSchema.status(201)),
    error: [
      PostWatchlists401.pipe(HttpApiSchema.status(401)),
      PostWatchlists403.pipe(HttpApiSchema.status(403)),
      PostWatchlists422.pipe(HttpApiSchema.status(422)),
      PostWatchlists429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "postWatchlists")
    .annotate(OpenApi.Summary, "Create Watchlist")
    .annotate(
      OpenApi.Description,
      "Creates a new watchlist for the authenticated user. The body requires `name` and `watchlist-entries`; each entry requires a `symbol`, and `instrument-type` is optional.",
    ),
  HttpApiEndpoint.get(
    "getWatchlistsWatchlistName",
    "/watchlists/:watchlist_name",
    {
      params: GetWatchlistsWatchlistNamePathParams,
      success: GetWatchlistsWatchlistName200,
      error: [
        GetWatchlistsWatchlistName401.pipe(HttpApiSchema.status(401)),
        GetWatchlistsWatchlistName404.pipe(HttpApiSchema.status(404)),
        GetWatchlistsWatchlistName429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getWatchlistsWatchlistName")
    .annotate(OpenApi.Summary, "Get Watchlist")
    .annotate(
      OpenApi.Description,
      "Returns a single watchlist belonging to the authenticated user, with its full `watchlist-entries`. URL-encode the name if it contains spaces (for example `Tech%20Megacaps`).",
    ),
  HttpApiEndpoint.put(
    "putWatchlistsWatchlistName",
    "/watchlists/:watchlist_name",
    {
      params: PutWatchlistsWatchlistNamePathParams,
      payload: PutWatchlistsWatchlistNameRequestJson,
      success: PutWatchlistsWatchlistName200,
      error: [
        PutWatchlistsWatchlistName401.pipe(HttpApiSchema.status(401)),
        PutWatchlistsWatchlistName403.pipe(HttpApiSchema.status(403)),
        PutWatchlistsWatchlistName404.pipe(HttpApiSchema.status(404)),
        PutWatchlistsWatchlistName422.pipe(HttpApiSchema.status(422)),
        PutWatchlistsWatchlistName429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "putWatchlistsWatchlistName")
    .annotate(OpenApi.Summary, "Replace Watchlist")
    .annotate(
      OpenApi.Description,
      "Replaces **all** properties of an existing user watchlist — this is a full replacement, not a merge, so send the complete `watchlist-entries` array you want to keep; omitted entries are removed.",
    ),
  HttpApiEndpoint.delete(
    "deleteWatchlistsWatchlistName",
    "/watchlists/:watchlist_name",
    {
      params: DeleteWatchlistsWatchlistNamePathParams,
      success: DeleteWatchlistsWatchlistName200,
      error: [
        DeleteWatchlistsWatchlistName401.pipe(HttpApiSchema.status(401)),
        DeleteWatchlistsWatchlistName403.pipe(HttpApiSchema.status(403)),
        DeleteWatchlistsWatchlistName404.pipe(HttpApiSchema.status(404)),
        DeleteWatchlistsWatchlistName429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "deleteWatchlistsWatchlistName")
    .annotate(OpenApi.Summary, "Delete Watchlist")
    .annotate(
      OpenApi.Description,
      "Permanently deletes the named user watchlist and returns the deleted watchlist in the response.",
    ),
) {}

class PairsWatchlistsGroup extends HttpApiGroup.make("pairs-watchlists").add(
  HttpApiEndpoint.get("getPairsWatchlists", "/pairs-watchlists", {
    success: GetPairsWatchlists200,
    error: [
      GetPairsWatchlists401.pipe(HttpApiSchema.status(401)),
      GetPairsWatchlists429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getPairsWatchlists")
    .annotate(OpenApi.Summary, "List Pairs Watchlists")
    .annotate(
      OpenApi.Description,
      "Returns every read-only tastytrade-published pairs watchlist. Each pairs watchlist groups related instruments via `pairs-equations` for pairs-trading analysis.",
    ),
  HttpApiEndpoint.get(
    "getPairsWatchlistsPairsWatchlistName",
    "/pairs-watchlists/:pairs_watchlist_name",
    {
      params: GetPairsWatchlistsPairsWatchlistNamePathParams,
      success: GetPairsWatchlistsPairsWatchlistName200,
      error: [
        GetPairsWatchlistsPairsWatchlistName401.pipe(HttpApiSchema.status(401)),
        GetPairsWatchlistsPairsWatchlistName404.pipe(HttpApiSchema.status(404)),
        GetPairsWatchlistsPairsWatchlistName429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getPairsWatchlistsPairsWatchlistName")
    .annotate(OpenApi.Summary, "Get Pairs Watchlist")
    .annotate(
      OpenApi.Description,
      "Returns a single read-only tastytrade pairs watchlist, including its `pairs-equations`.",
    ),
) {}

export class TastytradeWatchlistsApi extends HttpApi.make(
  "TastytradeWatchlistsApi",
)
  .annotate(OpenApi.Title, "Watchlists")
  .annotate(OpenApi.Version, "2.2.0")
  .annotate(OpenApi.Description, "tastytrade Watchlists API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(PublicWatchlistsGroup, UserWatchlistsGroup, PairsWatchlistsGroup) {}
