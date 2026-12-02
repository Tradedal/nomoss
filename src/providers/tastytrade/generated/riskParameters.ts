import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type ExpectedPriceRange = {
  readonly id?: number;
  readonly "account-number"?: string;
  readonly "clearing-identifier"?: string;
  readonly "down-percent"?: string;
  readonly "down-percent-override"?: string;
  readonly enabled?: boolean;
  readonly "hard-to-borrow-multiplier"?: string;
  readonly "is-deleted"?: boolean;
  readonly "underlying-instrument-type"?: string;
  readonly "underlying-symbol"?: string;
  readonly "up-percent"?: string;
  readonly "up-percent-override"?: string;
} & { readonly [x: string]: Schema.Json };

export const ExpectedPriceRange = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "clearing-identifier": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "down-percent": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "down-percent-override": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
    "hard-to-borrow-multiplier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "is-deleted": Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    "underlying-instrument-type": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    "up-percent": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "up-percent-override": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Decimal value serialized as a JSON string (e.g. "150.25").',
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
  description: "ExpectedPriceRange model",
  identifier: "ExpectedPriceRange",
});

export type MarginRequirement = {
  readonly "long-equity-initial"?: string;
  readonly "long-equity-maintenance"?: string;
  readonly "naked-option-floor"?: string;
  readonly "naked-option-minimum"?: string;
  readonly "naked-option-standard"?: string;
  readonly "short-equity-initial"?: string;
  readonly "short-equity-maintenance"?: string;
  readonly "underlying-symbol"?: string;
  readonly "clearing-identifier"?: string;
  readonly "is-deleted"?: boolean;
} & { readonly [x: string]: Schema.Json };

export const MarginRequirement = Schema.StructWithRest(
  Schema.Struct({
    "long-equity-initial": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Initial margin rate charged on long equity positions in this underlying, as a decimal rate of market value (the Reg T standard is `0.50`; higher-risk symbols carry higher rates). Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "long-equity-maintenance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Maintenance margin rate charged on long equity positions in this underlying (standard `0.25`). Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "naked-option-floor": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Absolute per-contract dollar floor for naked (uncovered) option requirements; for puts the floor is capped at the cash-secured requirement. The naked requirement charged is the greatest of the standard, minimum, and floor calculations. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "naked-option-minimum": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Rate used in the alternative minimum naked (uncovered) option calculation: rate × underlying price for calls, or rate × strike price for puts, plus the option premium, per contract. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "naked-option-standard": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Rate used in the standard naked (uncovered) option calculation: rate × underlying price, minus the out-of-the-money amount, plus the option premium, per contract. Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-equity-initial": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Initial margin rate charged on short equity positions in this underlying (standard `0.50`). Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "short-equity-maintenance": Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Maintenance margin rate charged on short equity positions in this underlying (standard `0.30`). Decimal value serialized as a JSON string (e.g. "150.25").',
        format: "decimal",
      }),
    ),
    "underlying-symbol": Schema.optionalKey(
      Schema.String.annotate({
        description: "The underlying symbol these requirements apply to.",
        examples: ["AAPL"],
      }),
    ),
    "clearing-identifier": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Clearing-firm identifier associated with the underlying, when present.",
      }),
    ),
    "is-deleted": Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether this margin requirement record has been soft-deleted and is no longer active.",
        examples: [false],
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
    "The effective margin requirement rates for a single underlying symbol.",
  identifier: "MarginRequirement",
});

export type PositionLimit = {
  readonly id?: number;
  readonly "account-number"?: string;
  readonly "equity-option-order-size"?: number;
  readonly "equity-order-size"?: number;
  readonly "event-contract-daily-notional-limit"?: number;
  readonly "event-contract-daily-notional-warning-threshold"?: number;
  readonly "event-contract-notional-order-limit"?: number;
  readonly "future-option-order-size"?: number;
  readonly "future-order-size"?: number;
  readonly "underlying-opening-order-limit"?: number;
  readonly "equity-option-position-size"?: number;
  readonly "equity-position-size"?: number;
  readonly "event-contract-total-notional-position-value"?: number;
  readonly "future-option-position-size"?: number;
  readonly "future-position-size"?: number;
} & { readonly [x: string]: Schema.Json };

export const PositionLimit = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description: "Unique identifier for this position-limit record.",
        examples: [12345],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "account-number": Schema.optionalKey(
      Schema.String.annotate({
        description: "The account these limits apply to.",
        examples: ["5WX01234"],
      }),
    ),
    "equity-option-order-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum number of contracts allowed on a single equity option order.",
        examples: [2500],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "equity-order-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum number of shares allowed on a single equity order.",
        examples: [10000],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "event-contract-daily-notional-limit": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "event-contract-daily-notional-warning-threshold": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "event-contract-notional-order-limit": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "future-option-order-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum number of contracts allowed on a single future option order.",
        examples: [100],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "future-order-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum number of contracts allowed on a single futures order.",
        examples: [100],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "underlying-opening-order-limit": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Maximum opening order size permitted per underlying.",
        examples: [5000],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "equity-option-position-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum aggregate equity option position size, in contracts.",
        examples: [10000],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "equity-position-size": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Maximum aggregate equity position size, in shares.",
        examples: [50000],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "event-contract-total-notional-position-value": Schema.optionalKey(
      Schema.Number.annotate({ description: "", format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    "future-option-position-size": Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Maximum aggregate future option position size, in contracts.",
        examples: [500],
        format: "int32",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    "future-position-size": Schema.optionalKey(
      Schema.Number.annotate({
        description: "Maximum aggregate futures position size, in contracts.",
        examples: [500],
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
    "The maximum order and position sizes permitted for an account, broken out by instrument type.",
  identifier: "PositionLimit",
});

export type GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffectivePathParams =
  { readonly account_number: string; readonly underlying_symbol: string };

export const GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffectivePathParams =
  Schema.Struct({
    account_number: Schema.String,
    underlying_symbol: Schema.String,
  });

export type GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffective200 =
  { readonly data: ExpectedPriceRange; readonly context: string } & {
    readonly [x: string]: Schema.Json;
  };

export const GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffective200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: ExpectedPriceRange,
      context: Schema.String.annotate({
        examples: [
          "/accounts/{account_number}/expected-price-ranges/equity/{underlying_symbol}/effective",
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

export type GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffectivePathParams =
  { readonly account_number: string; readonly underlying_symbol: string };

export const GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffectivePathParams =
  Schema.Struct({
    account_number: Schema.String,
    underlying_symbol: Schema.String,
  });

export type GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffective200 =
  { readonly data: ExpectedPriceRange; readonly context: string } & {
    readonly [x: string]: Schema.Json;
  };

export const GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffective200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: ExpectedPriceRange,
      context: Schema.String.annotate({
        examples: [
          "/accounts/{account_number}/expected-price-ranges/future/{underlying_symbol}/effective",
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

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffectivePathParams =
  { readonly account_number: string; readonly underlying_symbol: string };

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffectivePathParams =
  Schema.Struct({
    account_number: Schema.String,
    underlying_symbol: Schema.String,
  });

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective200 =
  { readonly data: MarginRequirement; readonly context: string } & {
    readonly [x: string]: Schema.Json;
  };

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: MarginRequirement,
      context: Schema.String.annotate({
        examples: [
          "/accounts/{account_number}/margin-requirements/{underlying_symbol}/effective",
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

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective401 =
  {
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

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective401 =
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

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective403 =
  {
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

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective403 =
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

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective404 =
  {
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

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective404 =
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

export type GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective429 =
  {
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

export const GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective429 =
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

export type GetAccountsAccountNumberPositionLimitPathParams = {
  readonly account_number: string;
};

export const GetAccountsAccountNumberPositionLimitPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type GetAccountsAccountNumberPositionLimit200 = {
  readonly data: PositionLimit;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetAccountsAccountNumberPositionLimit200 = Schema.StructWithRest(
  Schema.Struct({
    data: PositionLimit,
    context: Schema.String.annotate({
      examples: ["/accounts/{account_number}/position-limit"],
    }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
);

export type GetAccountsAccountNumberPositionLimit401 = {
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

export const GetAccountsAccountNumberPositionLimit401 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositionLimit403 = {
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

export const GetAccountsAccountNumberPositionLimit403 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositionLimit404 = {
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

export const GetAccountsAccountNumberPositionLimit404 = Schema.StructWithRest(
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

export type GetAccountsAccountNumberPositionLimit429 = {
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

export const GetAccountsAccountNumberPositionLimit429 = Schema.StructWithRest(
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

class AccountsGroup extends HttpApiGroup.make("accounts").add(
  HttpApiEndpoint.get(
    "getAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffective",
    "/accounts/:account_number/expected-price-ranges/equity/:underlying_symbol/effective",
    {
      params:
        GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffectivePathParams,
      success:
        GetAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffective200,
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getAccountsAccountNumberExpectedPriceRangesEquityUnderlyingSymbolEffective",
    )
    .annotate(
      OpenApi.Description,
      "Get effective expected price range for account and equity underlying",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffective",
    "/accounts/:account_number/expected-price-ranges/future/:underlying_symbol/effective",
    {
      params:
        GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffectivePathParams,
      success:
        GetAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffective200,
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getAccountsAccountNumberExpectedPriceRangesFutureUnderlyingSymbolEffective",
    )
    .annotate(
      OpenApi.Description,
      "Get effective expected price range for account and future underlying",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective",
    "/accounts/:account_number/margin-requirements/:underlying_symbol/effective",
    {
      params:
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffectivePathParams,
      success:
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective200,
      error: [
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(
      OpenApi.Identifier,
      "getAccountsAccountNumberMarginRequirementsUnderlyingSymbolEffective",
    )
    .annotate(OpenApi.Summary, "Get Effective Margin Requirements")
    .annotate(
      OpenApi.Description,
      "Returns the margin requirements in effect for a single underlying symbol on the given account.",
    ),
  HttpApiEndpoint.get(
    "getAccountsAccountNumberPositionLimit",
    "/accounts/:account_number/position-limit",
    {
      params: GetAccountsAccountNumberPositionLimitPathParams,
      success: GetAccountsAccountNumberPositionLimit200,
      error: [
        GetAccountsAccountNumberPositionLimit401.pipe(
          HttpApiSchema.status(401),
        ),
        GetAccountsAccountNumberPositionLimit403.pipe(
          HttpApiSchema.status(403),
        ),
        GetAccountsAccountNumberPositionLimit404.pipe(
          HttpApiSchema.status(404),
        ),
        GetAccountsAccountNumberPositionLimit429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getAccountsAccountNumberPositionLimit")
    .annotate(OpenApi.Summary, "Get Account Position Limit")
    .annotate(
      OpenApi.Description,
      "Returns the position and order size limits configured for an account, broken out by instrument type (equities, equity options, futures, and future options). Use this to validate order and position sizing before submitting orders.",
    ),
) {}

export class TastytradeRiskParametersApi extends HttpApi.make(
  "TastytradeRiskParametersApi",
)
  .annotate(OpenApi.Title, "Risk Parameters")
  .annotate(OpenApi.Version, "3.72.1")
  .annotate(OpenApi.Description, "tastytrade Risk Parameters API.")
  .annotate(OpenApi.Servers, [
    { url: "https://api.cert.tastyworks.com", description: "Sandbox" },
    { url: "https://api.tastyworks.com", description: "Production" },
  ])
  .add(AccountsGroup) {}
