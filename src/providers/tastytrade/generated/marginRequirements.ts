import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type GetMarginAccountsAccountNumberRequirementsPathParams = {
  readonly account_number: string;
};

export const GetMarginAccountsAccountNumberRequirementsPathParams =
  Schema.Struct({ account_number: Schema.String });

export type GetMarginAccountsAccountNumberRequirements200 = {
  readonly [x: string]: Schema.Json;
};

export const GetMarginAccountsAccountNumberRequirements200 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type GetMarginAccountsAccountNumberRequirements401 = {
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

export const GetMarginAccountsAccountNumberRequirements401 =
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

export type GetMarginAccountsAccountNumberRequirements403 = {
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

export const GetMarginAccountsAccountNumberRequirements403 =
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

export type GetMarginAccountsAccountNumberRequirements404 = {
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

export const GetMarginAccountsAccountNumberRequirements404 =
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

export type GetMarginAccountsAccountNumberRequirements429 = {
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

export const GetMarginAccountsAccountNumberRequirements429 =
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

export type CreateMarginAccountsAccountNumberDryRunPathParams = {
  readonly account_number: string;
};

export const CreateMarginAccountsAccountNumberDryRunPathParams = Schema.Struct({
  account_number: Schema.String,
});

export type CreateMarginAccountsAccountNumberDryRunRequestJson = {
  readonly "account-number": string;
  readonly "underlying-symbol": string;
  readonly "order-type": string;
  readonly "time-in-force": string;
  readonly "gtc-date"?: string;
  readonly price?: string;
  readonly "price-effect"?: "Credit" | "Debit";
  readonly "stop-trigger"?: string;
  readonly "replaces-order-id"?: string;
  readonly legs?: globalThis.ReadonlyArray<
    {
      readonly symbol: string;
      readonly "instrument-type": string;
      readonly quantity?: string;
      readonly action: string;
      readonly "remaining-quantity"?: string;
    } & { readonly [x: string]: Schema.Json }
  >;
  readonly "underlying-instrument-type":
    | "Equity"
    | "Equity Option"
    | "Future"
    | "Future Option"
    | "Cryptocurrency";
} & { readonly [x: string]: Schema.Json };

export const CreateMarginAccountsAccountNumberDryRunRequestJson =
  Schema.StructWithRest(
    Schema.Struct({
      "account-number": Schema.String,
      "underlying-symbol": Schema.String,
      "order-type": Schema.String,
      "time-in-force": Schema.String,
      "gtc-date": Schema.optionalKey(
        Schema.String.annotate({ format: "date" }),
      ),
      price: Schema.optionalKey(Schema.String.annotate({ format: "numeric" })),
      "price-effect": Schema.optionalKey(Schema.Literals(["Credit", "Debit"])),
      "stop-trigger": Schema.optionalKey(
        Schema.String.annotate({ format: "numeric" }),
      ),
      "replaces-order-id": Schema.optionalKey(
        Schema.String.annotate({ format: "numeric" }),
      ),
      legs: Schema.optionalKey(
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              symbol: Schema.String,
              "instrument-type": Schema.String,
              quantity: Schema.optionalKey(
                Schema.String.annotate({ format: "numeric" }),
              ),
              action: Schema.String,
              "remaining-quantity": Schema.optionalKey(
                Schema.String.annotate({ format: "numeric" }),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ),
        )
          .check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
          .check(
            Schema.isMaxLength(4).annotate({
              expected: "a value with a length of at most 4",
            }),
          )
          .check(
            Schema.isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
      ),
      "underlying-instrument-type": Schema.Literals([
        "Equity",
        "Equity Option",
        "Future",
        "Future Option",
        "Cryptocurrency",
      ]).annotate({
        description: "The instrument type of the underlying symbol.",
        examples: ["Equity"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type CreateMarginAccountsAccountNumberDryRun200 = {
  readonly data: {
    readonly orders?: globalThis.ReadonlyArray<Schema.Json>;
    readonly "reserved-order-ids"?: globalThis.ReadonlyArray<Schema.Json>;
    readonly "last-results"?: { readonly [x: string]: Schema.Json };
    readonly "base-results"?: { readonly [x: string]: Schema.Json };
    readonly "change-in-margin-requirement"?: string;
    readonly "change-in-margin-requirement-effect"?: string;
    readonly "change-in-sma"?: string;
    readonly "change-in-sma-effect"?: string;
    readonly "change-in-buying-power"?: string;
    readonly "change-in-buying-power-effect"?: string;
    readonly "change-in-base-buying-power"?: string;
    readonly "change-in-base-buying-power-effect"?: string;
    readonly "change-in-rolled-buying-power"?: string;
    readonly "change-in-rolled-buying-power-effect"?: string;
    readonly "current-buying-power"?: string;
    readonly "current-buying-power-effect"?: string;
    readonly "current-maintenance-buying-power"?: string;
    readonly "current-maintenance-buying-power-effect"?: string;
    readonly "current-sma-buying-power"?: string;
    readonly "current-sma-buying-power-effect"?: string;
    readonly "current-individual-account-buying-power"?: string;
    readonly "current-individual-account-buying-power-effect"?: string;
    readonly "new-buying-power"?: string;
    readonly "new-buying-power-effect"?: string;
    readonly "new-individual-account-buying-power"?: string;
    readonly "new-individual-account-buying-power-effect"?: string;
    readonly "isolated-order-margin-requirement"?: string;
    readonly "isolated-order-margin-requirement-effect"?: string;
    readonly "isolated-order-buying-power-effect"?: string;
    readonly "isolated-order-buying-power-effect-effect"?: string;
    readonly "change-in-long-derivative-value"?: string;
    readonly "change-in-short-derivative-value"?: string;
    readonly "is-spread"?: boolean;
    readonly sufficient?: boolean;
    readonly "is-autoliq-request"?: boolean;
  } & { readonly [x: string]: Schema.Json };
} & { readonly [x: string]: Schema.Json };

export const CreateMarginAccountsAccountNumberDryRun200 = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.StructWithRest(
      Schema.Struct({
        orders: Schema.optionalKey(
          Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
        ),
        "reserved-order-ids": Schema.optionalKey(
          Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
        ),
        "last-results": Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ),
        "base-results": Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ),
        "change-in-margin-requirement": Schema.optionalKey(Schema.String),
        "change-in-margin-requirement-effect": Schema.optionalKey(
          Schema.String,
        ),
        "change-in-sma": Schema.optionalKey(Schema.String),
        "change-in-sma-effect": Schema.optionalKey(Schema.String),
        "change-in-buying-power": Schema.optionalKey(Schema.String),
        "change-in-buying-power-effect": Schema.optionalKey(Schema.String),
        "change-in-base-buying-power": Schema.optionalKey(Schema.String),
        "change-in-base-buying-power-effect": Schema.optionalKey(Schema.String),
        "change-in-rolled-buying-power": Schema.optionalKey(Schema.String),
        "change-in-rolled-buying-power-effect": Schema.optionalKey(
          Schema.String,
        ),
        "current-buying-power": Schema.optionalKey(Schema.String),
        "current-buying-power-effect": Schema.optionalKey(Schema.String),
        "current-maintenance-buying-power": Schema.optionalKey(Schema.String),
        "current-maintenance-buying-power-effect": Schema.optionalKey(
          Schema.String,
        ),
        "current-sma-buying-power": Schema.optionalKey(Schema.String),
        "current-sma-buying-power-effect": Schema.optionalKey(Schema.String),
        "current-individual-account-buying-power": Schema.optionalKey(
          Schema.String,
        ),
        "current-individual-account-buying-power-effect": Schema.optionalKey(
          Schema.String,
        ),
        "new-buying-power": Schema.optionalKey(Schema.String),
        "new-buying-power-effect": Schema.optionalKey(Schema.String),
        "new-individual-account-buying-power": Schema.optionalKey(
          Schema.String,
        ),
        "new-individual-account-buying-power-effect": Schema.optionalKey(
          Schema.String,
        ),
        "isolated-order-margin-requirement": Schema.optionalKey(Schema.String),
        "isolated-order-margin-requirement-effect": Schema.optionalKey(
          Schema.String,
        ),
        "isolated-order-buying-power-effect": Schema.optionalKey(Schema.String),
        "isolated-order-buying-power-effect-effect": Schema.optionalKey(
          Schema.String,
        ),
        "change-in-long-derivative-value": Schema.optionalKey(Schema.String),
        "change-in-short-derivative-value": Schema.optionalKey(Schema.String),
        "is-spread": Schema.optionalKey(Schema.Boolean),
        sufficient: Schema.optionalKey(Schema.Boolean),
        "is-autoliq-request": Schema.optionalKey(Schema.Boolean),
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
);

export type CreateMarginAccountsAccountNumberDryRun401 = {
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

export const CreateMarginAccountsAccountNumberDryRun401 = Schema.StructWithRest(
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

export type CreateMarginAccountsAccountNumberDryRun403 = {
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

export const CreateMarginAccountsAccountNumberDryRun403 = Schema.StructWithRest(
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

export type CreateMarginAccountsAccountNumberDryRun404 = {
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

export const CreateMarginAccountsAccountNumberDryRun404 = Schema.StructWithRest(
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

export type CreateMarginAccountsAccountNumberDryRun422 = {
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

export const CreateMarginAccountsAccountNumberDryRun422 = Schema.StructWithRest(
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

export type CreateMarginAccountsAccountNumberDryRun429 = {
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

export const CreateMarginAccountsAccountNumberDryRun429 = Schema.StructWithRest(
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

class MarginRequirementsGroup extends HttpApiGroup.make(
  "margin-requirements",
).add(
  HttpApiEndpoint.get(
    "getMarginAccountsAccountNumberRequirements",
    "/margin/accounts/:account_number/requirements",
    {
      params: GetMarginAccountsAccountNumberRequirementsPathParams,
      success: GetMarginAccountsAccountNumberRequirements200,
      error: [
        GetMarginAccountsAccountNumberRequirements401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarginAccountsAccountNumberRequirements403.pipe(
          HttpApiSchema.status(403),
        ),
        GetMarginAccountsAccountNumberRequirements404.pipe(
          HttpApiSchema.status(404),
        ),
        GetMarginAccountsAccountNumberRequirements429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarginAccountsAccountNumberRequirements")
    .annotate(OpenApi.Summary, "Get Account Margin Requirements")
    .annotate(
      OpenApi.Description,
      "Returns the account's current margin and capital requirements report, grouped by underlying symbol. The top level summarizes the whole account (margin-requirement, maintenance-requirement, margin-equity, maintenance-excess, and buying-power figures, including separate reg-t-* values), while each entry under groups breaks down one underlying with its own requirement totals, position-entries, and price-increase-percent / price-decrease-percent values. Read this to understand how much of the account is committed to margin before placing new orders.",
    ),
  HttpApiEndpoint.post(
    "createMarginAccountsAccountNumberDryRun",
    "/margin/accounts/:account_number/dry-run",
    {
      params: CreateMarginAccountsAccountNumberDryRunPathParams,
      payload: [
        HttpApiSchema.NoContent,
        CreateMarginAccountsAccountNumberDryRunRequestJson,
      ],
      success: CreateMarginAccountsAccountNumberDryRun200,
      error: [
        CreateMarginAccountsAccountNumberDryRun401.pipe(
          HttpApiSchema.status(401),
        ),
        CreateMarginAccountsAccountNumberDryRun403.pipe(
          HttpApiSchema.status(403),
        ),
        CreateMarginAccountsAccountNumberDryRun404.pipe(
          HttpApiSchema.status(404),
        ),
        CreateMarginAccountsAccountNumberDryRun422.pipe(
          HttpApiSchema.status(422),
        ),
        CreateMarginAccountsAccountNumberDryRun429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "createMarginAccountsAccountNumberDryRun")
    .annotate(OpenApi.Summary, "Margin Requirements Dry Run")
    .annotate(
      OpenApi.Description,
      "Estimates the margin impact of a prospective order on the account without placing it. The body matches the order you would submit, plus account-number, underlying-symbol, and underlying-instrument-type (Equity, Equity Option, Future, Future Option, or Cryptocurrency). The response compares the account before and after via change-in-margin-requirement, change-in-buying-power, and the current-buying-power vs new-buying-power pair, with full per-underlying breakdowns under last-results, base-results, and new-order-results. A dry-run never creates an order, so it is safe to repeat; always run it before submitting a real order.",
    ),
) {}

export class TastytradeMarginRequirementsApi extends HttpApi.make(
  "TastytradeMarginRequirementsApi",
)
  .annotate(OpenApi.Title, "Margin Requirements")
  .annotate(OpenApi.Version, "11.24.0")
  .annotate(OpenApi.Description, "tastytrade Margin Requirements API.")
  .annotate(OpenApi.Servers, [{ url: "https://api.tastyworks.com" }])
  .add(MarginRequirementsGroup) {}
