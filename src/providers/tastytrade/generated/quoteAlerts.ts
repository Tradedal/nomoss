import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type QuoteAlertDeserializer = {
  readonly "alert-external-id"?: string;
  readonly "completed-at"?: string;
  readonly "created-at"?: string;
  readonly "dismissed-at"?: string;
  readonly "dx-symbol"?: string;
  readonly "expired-at"?: string;
  readonly "expires-at"?: string;
  readonly field?: string;
  readonly "instrument-type"?: string;
  readonly operator?: string;
  readonly provider?: string;
  readonly symbol?: string;
  readonly threshold?: string;
  readonly "threshold-numeric"?: string;
  readonly "triggered-at"?: string;
  readonly "user-external-id"?: string;
} & { readonly [x: string]: Schema.Json };

export const QuoteAlertDeserializer = Schema.StructWithRest(
  Schema.Struct({
    "alert-external-id": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Unique external identifier for the alert. Use this value as the `alert_external_id` path parameter when cancelling the alert.",
        examples: ["12345"],
      }),
    ),
    "completed-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp when the alert finished its lifecycle (for example after it triggered).",
        examples: ["2026-06-05T18:12:43.000Z"],
        format: "date-time",
      }),
    ),
    "created-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "ISO-8601 timestamp when the alert was created.",
        examples: ["2026-06-01T14:30:00.000Z"],
        format: "date-time",
      }),
    ),
    "dismissed-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp when the alert was dismissed by the user, if applicable.",
        examples: ["2026-06-06T08:00:00.000Z"],
        format: "date-time",
      }),
    ),
    "dx-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "The DXLink streamer symbol for the watched instrument.",
        examples: ["AAPL"],
      }),
    ),
    "expired-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp when the alert expired without triggering, if applicable.",
        examples: ["2026-12-31T23:59:59.000Z"],
        format: "date-time",
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "The configured expiration time for the alert.",
        examples: ["2026-12-31T23:59:59.000Z"],
      }),
    ),
    field: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The quote field the alert watches, such as `Last`, `Bid`, `Ask`, or `IV`.",
        examples: ["Last"],
      }),
    ),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of instrument the alert is for, such as `Equity`.",
        examples: ["Equity"],
      }),
    ),
    operator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The comparison operator between the watched field and the threshold, either `>` or `<`.",
        examples: [">"],
      }),
    ),
    provider: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The market-data provider that supplies the quotes for this alert.",
      }),
    ),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description: "The tastytrade symbol for the watched instrument.",
        examples: ["AAPL"],
      }),
    ),
    threshold: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The threshold value the watched field is compared against, as a string-decimal.",
        examples: ["150.25"],
      }),
    ),
    "threshold-numeric": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Numeric form of the threshold value. Decimal value serialized as a JSON string (e.g. "150.25").',
        examples: ["150.25"],
        format: "decimal",
      }),
    ),
    "triggered-at": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "ISO-8601 timestamp when the alert condition was first met and the alert fired.",
        examples: ["2026-06-05T18:12:43.000Z"],
        format: "date-time",
      }),
    ),
    "user-external-id": Schema.optionalKey(
      Schema.String.annotate({
        description: "External identifier of the user that owns the alert.",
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
    "A quote alert belonging to a user. Describes the watched instrument and condition along with timestamps recording the alert's lifecycle (created, triggered, completed, expired, or dismissed).",
  identifier: "QuoteAlertDeserializer",
});

export type PostQuoteAlerts = {
  readonly "dx-symbol"?: string;
  readonly "expires-at"?: string;
  readonly field: "Last" | "Bid" | "Ask" | "IV";
  readonly "instrument-type"?: string;
  readonly operator: ">" | "<";
  readonly symbol: string;
  readonly threshold: string;
  readonly "threshold-numeric"?: string;
} & { readonly [x: string]: Schema.Json };

export const PostQuoteAlerts = Schema.StructWithRest(
  Schema.Struct({
    "dx-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "The DXLink streamer symbol for the instrument.",
        examples: ["AAPL"],
      }),
    ),
    "expires-at": Schema.optionalKey(
      Schema.String.annotate({
        description: "Optional expiration time for the alert.",
        examples: ["2026-12-31T23:59:59.000Z"],
      }),
    ),
    field: Schema.Literals(["Last", "Bid", "Ask", "IV"]).annotate({
      description:
        "The quote field to watch. One of `Last`, `Bid`, `Ask`, or `IV` (implied volatility).",
      examples: ["Last"],
    }),
    "instrument-type": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of instrument the alert is for, such as `Equity` or `Equity Option`.",
        examples: ["Equity"],
      }),
    ),
    operator: Schema.Literals([">", "<"]).annotate({
      description:
        "The comparison operator applied between the watched `field` and the `threshold`. Either `>` (greater than) or `<` (less than).",
      examples: [">"],
    }),
    symbol: Schema.String.annotate({
      description:
        "The tastytrade symbol for the instrument to watch, for example an equity symbol like `AAPL`.",
      examples: ["AAPL"],
    }),
    threshold: Schema.String.annotate({
      description:
        "The threshold value the watched `field` is compared against, sent as a string-decimal.",
      examples: ["150.25"],
    }),
    "threshold-numeric": Schema.optionalKey(
      Schema.String.annotate({
        description: "Optional numeric form of the threshold value.",
        examples: ["150.25"],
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
    "Request body for creating a quote alert that watches `field` against `threshold` according to `operator` for the given `symbol`. `field`, `operator`, `symbol`, and `threshold` are required; keys are dasherized.",
  identifier: "postQuoteAlerts",
});

export type GetQuoteAlerts200 = {
  readonly data: QuoteAlertDeserializer;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetQuoteAlerts200 = Schema.StructWithRest(
  Schema.Struct({
    data: QuoteAlertDeserializer,
    context: Schema.String.annotate({ examples: ["/quote-alerts"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetQuoteAlerts401 = {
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

export const GetQuoteAlerts401 = Schema.StructWithRest(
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

export type GetQuoteAlerts429 = {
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

export const GetQuoteAlerts429 = Schema.StructWithRest(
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

export type PostQuoteAlertsRequestJson = PostQuoteAlerts;

export const PostQuoteAlertsRequestJson = PostQuoteAlerts;

export type PostQuoteAlerts201 = {
  readonly data: QuoteAlertDeserializer;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const PostQuoteAlerts201 = Schema.StructWithRest(
  Schema.Struct({
    data: QuoteAlertDeserializer,
    context: Schema.String.annotate({ examples: ["/quote-alerts"] }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type PostQuoteAlerts401 = {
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

export const PostQuoteAlerts401 = Schema.StructWithRest(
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

export type PostQuoteAlerts422 = {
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

export const PostQuoteAlerts422 = Schema.StructWithRest(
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

export type PostQuoteAlerts429 = {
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

export const PostQuoteAlerts429 = Schema.StructWithRest(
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

export type DeleteQuoteAlertsAlertExternalIdPathParams = {
  readonly alert_external_id: number;
};

export const DeleteQuoteAlertsAlertExternalIdPathParams = Schema.Struct({
  alert_external_id: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type DeleteQuoteAlertsAlertExternalId401 = {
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

export const DeleteQuoteAlertsAlertExternalId401 = Schema.StructWithRest(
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

export type DeleteQuoteAlertsAlertExternalId403 = {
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

export const DeleteQuoteAlertsAlertExternalId403 = Schema.StructWithRest(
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

export type DeleteQuoteAlertsAlertExternalId404 = {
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

export const DeleteQuoteAlertsAlertExternalId404 = Schema.StructWithRest(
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

export type DeleteQuoteAlertsAlertExternalId429 = {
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

export const DeleteQuoteAlertsAlertExternalId429 = Schema.StructWithRest(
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

class QuoteAlertsGroup extends HttpApiGroup.make("quote-alerts").add(
  HttpApiEndpoint.get("getQuoteAlerts", "/quote-alerts", {
    success: GetQuoteAlerts200,
    error: [
      GetQuoteAlerts401.pipe(HttpApiSchema.status(401)),
      GetQuoteAlerts429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "getQuoteAlerts")
    .annotate(OpenApi.Summary, "List Quote Alerts")
    .annotate(
      OpenApi.Description,
      "Returns quote alerts for the authenticated user. Use it to render an alert dashboard or to reconcile local state before creating or cancelling alerts.",
    ),
  HttpApiEndpoint.post("postQuoteAlerts", "/quote-alerts", {
    payload: PostQuoteAlertsRequestJson,
    success: PostQuoteAlerts201.pipe(HttpApiSchema.status(201)),
    error: [
      PostQuoteAlerts401.pipe(HttpApiSchema.status(401)),
      PostQuoteAlerts422.pipe(HttpApiSchema.status(422)),
      PostQuoteAlerts429.pipe(HttpApiSchema.status(429)),
    ],
  })
    .annotate(OpenApi.Identifier, "postQuoteAlerts")
    .annotate(OpenApi.Summary, "Create Quote Alert")
    .annotate(
      OpenApi.Description,
      "Creates a quote alert for a symbol. Provide a `field` (`Last`, `Bid`, `Ask`, or `IV`), an `operator` (`>` or `<`), the `symbol`, and a `threshold` the watched field is compared against. Keys are dasherized and the request body must be JSON.",
    ),
  HttpApiEndpoint.delete(
    "deleteQuoteAlertsAlertExternalId",
    "/quote-alerts/:alert_external_id",
    {
      params: DeleteQuoteAlertsAlertExternalIdPathParams,
      success: HttpApiSchema.Empty(204).annotate({
        description:
          "The quote alert was cancelled successfully. No response body is returned.",
      }),
      error: [
        DeleteQuoteAlertsAlertExternalId401.pipe(HttpApiSchema.status(401)),
        DeleteQuoteAlertsAlertExternalId403.pipe(HttpApiSchema.status(403)),
        DeleteQuoteAlertsAlertExternalId404.pipe(HttpApiSchema.status(404)),
        DeleteQuoteAlertsAlertExternalId429.pipe(HttpApiSchema.status(429)),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "deleteQuoteAlertsAlertExternalId")
    .annotate(OpenApi.Summary, "Cancel Quote Alert")
    .annotate(
      OpenApi.Description,
      "Cancels (deletes) the quote alert identified by its `alert_external_id` for the authenticated user. On success the alert is no longer active and the endpoint returns an empty `204 No Content` response. This operation is idempotent.",
    ),
) {}

export class TastytradeQuoteAlertsApi extends HttpApi.make(
  "TastytradeQuoteAlertsApi",
)
  .annotate(OpenApi.Title, "Quote Alerts")
  .annotate(OpenApi.Version, "1.24.0")
  .annotate(OpenApi.Description, "tastytrade Quote Alerts API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(QuoteAlertsGroup) {}
