import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";

export type MarginRequirementsGlobalConfiguration = {
  readonly "risk-free-rate": string;
} & { readonly [x: string]: Schema.Json };

export const MarginRequirementsGlobalConfiguration = Schema.StructWithRest(
  Schema.Struct({
    "risk-free-rate": Schema.String.annotate({ format: "decimal" }),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "MarginRequirementsGlobalConfiguration" });

export type GetMarginRequirementsPublicConfiguration200 = {
  readonly data: MarginRequirementsGlobalConfiguration;
  readonly context: string;
} & { readonly [x: string]: Schema.Json };

export const GetMarginRequirementsPublicConfiguration200 =
  Schema.StructWithRest(
    Schema.Struct({
      data: MarginRequirementsGlobalConfiguration,
      context: Schema.String.annotate({
        examples: ["/margin-requirements-public-configuration"],
      }),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  );

export type GetMarginRequirementsPublicConfiguration401 = {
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

export const GetMarginRequirementsPublicConfiguration401 =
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

export type GetMarginRequirementsPublicConfiguration429 = {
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

export const GetMarginRequirementsPublicConfiguration429 =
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

class MarginRequirementsPublicConfigurationGroup extends HttpApiGroup.make(
  "margin-requirements-public-configuration",
).add(
  HttpApiEndpoint.get(
    "getMarginRequirementsPublicConfiguration",
    "/margin-requirements-public-configuration",
    {
      success: GetMarginRequirementsPublicConfiguration200,
      error: [
        GetMarginRequirementsPublicConfiguration401.pipe(
          HttpApiSchema.status(401),
        ),
        GetMarginRequirementsPublicConfiguration429.pipe(
          HttpApiSchema.status(429),
        ),
      ],
    },
  )
    .annotate(OpenApi.Identifier, "getMarginRequirementsPublicConfiguration")
    .annotate(OpenApi.Summary, "Get Public Margin Configuration")
    .annotate(
      OpenApi.Description,
      "Returns the publicly accessible, read-only global margin configuration, such as the risk-free rate. This endpoint requires no account context.",
    ),
) {}

export class TastytradeMarginConfigurationApi extends HttpApi.make(
  "TastytradeMarginConfigurationApi",
)
  .annotate(OpenApi.Title, "Margin Configuration")
  .annotate(OpenApi.Version, "1.0.0")
  .annotate(
    OpenApi.Description,
    "Returns the global margin configuration, including the risk-free rate.",
  )
  .add(MarginRequirementsPublicConfigurationGroup) {}
