// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_signals_account_evaluation } from "./models/common.js";
import {
  Stripev2_error,
  Stripev2_error_account_evaluation_inaccessible,
  Stripev2_error_account_inaccessible,
  Stripev2_error_fraudulent_website_quota_exceeded,
  Stripev2_error_invalid_account_details,
  Stripev2_error_missing_data_for_evaluation,
  Stripev2_error_signal_type_access_denied,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostV2SignalsAccountEvaluationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_activity_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_activity: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The ID of an existing account activity to associate with the evaluation.",
              }),
            ),
            data: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  login_attempt: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        client_details: Schema.StructWithRest(
                          Schema.Struct({
                            data: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  ip: Schema.String.annotate({
                                    description:
                                      "The IP address associated with the activity.",
                                  }),
                                  referrer: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The referrer associated with the activity.",
                                    }),
                                  ),
                                  user_agent: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The user agent associated with the activity.",
                                    }),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({
                                description:
                                  "Raw client details for the activity, when a Radar session is not available.",
                              }),
                            ),
                            radar_session: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The Radar session ID capturing client details for the activity.",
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
                            "Client details captured for the attempt.",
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
                        "Details for the login attempt. Provide only when type is login_attempt.",
                    }),
                  ),
                  occurred_at: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Timestamp at which the activity occurred. Defaults to the created time if not provided.",
                      format: "date-time",
                    }),
                  ),
                  registration_attempt: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        client_details: Schema.StructWithRest(
                          Schema.Struct({
                            data: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  ip: Schema.String.annotate({
                                    description:
                                      "The IP address associated with the activity.",
                                  }),
                                  referrer: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The referrer associated with the activity.",
                                    }),
                                  ),
                                  user_agent: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        "The user agent associated with the activity.",
                                    }),
                                  ),
                                }),
                                [
                                  Schema.Record(
                                    Schema.String,
                                    Schema.Json.annotate({
                                      expected: "JSON value",
                                    }),
                                  ),
                                ],
                              ).annotate({
                                description:
                                  "Raw client details for the activity, when a Radar session is not available.",
                              }),
                            ),
                            radar_session: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "The Radar session ID capturing client details for the activity.",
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
                            "Client details captured for the attempt.",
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
                        "Details for the registration attempt. Provide only when type is registration_attempt.",
                    }),
                  ),
                  type: Schema.Union([
                    Schema.Literal("login_attempt"),
                    Schema.Literal("registration_attempt"),
                  ]).annotate({
                    description: "The type of activity reported inline.",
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
                  "Inline activity data used to create a new account activity for the evaluation.",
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
          description: "Account activity to record alongside this evaluation.",
        }),
      ),
      account_details: Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: "The v2 account ID of the account.",
            }),
          ),
          customer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The v1 customer ID of the account, for users not yet migrated to v2 accounts.",
            }),
          ),
          data: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                contact_email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "The account's contact email.",
                  }),
                ),
                defaults: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      profile: Schema.StructWithRest(
                        Schema.Struct({
                          business_url: Schema.String.annotate({
                            description: "The business URL.",
                          }),
                          doing_business_as: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Doing business as (DBA) name.",
                            }),
                          ),
                          product_description: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Description of the account's product or service.",
                            }),
                          ),
                        }),
                        [
                          Schema.Record(
                            Schema.String,
                            Schema.Json.annotate({ expected: "JSON value" }),
                          ),
                        ],
                      ).annotate({ description: "Account profile data." }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ description: "Default account settings." }),
                ),
                identity: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      business_details: Schema.StructWithRest(
                        Schema.Struct({
                          registered_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "Registered business name.",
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
                        description: "Business details for identity data.",
                      }),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ description: "Identity data." }),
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
                "Inline account data to evaluate without creating a v2 account.",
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
          "The account, customer, or inline account data to evaluate.",
      }),
      requested_signals: Schema.Array(
        Schema.Union([
          Schema.Literal("fraudulent_website"),
          Schema.Literal("user_account_sharing"),
          Schema.Literal("user_multi_accounting"),
        ]),
      ).annotate({ description: "List of signals to evaluate." }),
    }),
  );
export type PostV2SignalsAccountEvaluationsInput =
  typeof PostV2SignalsAccountEvaluationsInput.Type;
export const GetV2SignalsAccountEvaluationsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
    }),
  );
export type GetV2SignalsAccountEvaluationsIdInput =
  typeof GetV2SignalsAccountEvaluationsIdInput.Type;
export const PostV2SignalsAccountEvaluationsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_signals_account_evaluation);
export type PostV2SignalsAccountEvaluationsOutput =
  typeof PostV2SignalsAccountEvaluationsOutput.Type;
export const GetV2SignalsAccountEvaluationsIdOutput =
  PostV2SignalsAccountEvaluationsOutput;
export type GetV2SignalsAccountEvaluationsIdOutput =
  typeof GetV2SignalsAccountEvaluationsIdOutput.Type;
export const PostV2SignalsAccountEvaluationsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_inaccessible,
        Stripev2_error_fraudulent_website_quota_exceeded,
        Stripev2_error_invalid_account_details,
        Stripev2_error_missing_data_for_evaluation,
        Stripev2_error_signal_type_access_denied,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2SignalsAccountEvaluationsError =
  typeof PostV2SignalsAccountEvaluationsError.Type;
export const GetV2SignalsAccountEvaluationsIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [Stripev2_error_account_evaluation_inaccessible, Stripev2_error],
      {
        mode: "oneOf",
      },
    ),
  );
export type GetV2SignalsAccountEvaluationsIdError =
  typeof GetV2SignalsAccountEvaluationsIdError.Type;

/**
 * The PostV2SignalsAccountEvaluationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2SignalsAccountEvaluationsOperation: StripeOperation & {
  readonly input: typeof PostV2SignalsAccountEvaluationsInput;
  readonly output: typeof PostV2SignalsAccountEvaluationsOutput;
  readonly error: typeof PostV2SignalsAccountEvaluationsError;
} = {
  name: "PostV2SignalsAccountEvaluations",
  method: "POST",
  path: "/v2/signals/account_evaluations",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2SignalsAccountEvaluationsInput,
  output: PostV2SignalsAccountEvaluationsOutput,
  error: PostV2SignalsAccountEvaluationsError,
};
/**
 * The GetV2SignalsAccountEvaluationsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2SignalsAccountEvaluationsIdOperation: StripeOperation & {
  readonly input: typeof GetV2SignalsAccountEvaluationsIdInput;
  readonly output: typeof GetV2SignalsAccountEvaluationsIdOutput;
  readonly error: typeof GetV2SignalsAccountEvaluationsIdError;
} = {
  name: "GetV2SignalsAccountEvaluationsId",
  method: "GET",
  path: "/v2/signals/account_evaluations/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2SignalsAccountEvaluationsIdInput,
  output: GetV2SignalsAccountEvaluationsIdOutput,
  error: GetV2SignalsAccountEvaluationsIdError,
};
/**
 * The makeSignalsAccountEvaluationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeSignalsAccountEvaluationsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The PostV2SignalsAccountEvaluations function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2SignalsAccountEvaluations = Effect.fn(
      "signalsAccountEvaluations.PostV2SignalsAccountEvaluations",
    )(function* (input: PostV2SignalsAccountEvaluationsInput) {
      const response: PostV2SignalsAccountEvaluationsOutput =
        yield* client.invoke(PostV2SignalsAccountEvaluationsOperation, input);
      return response;
    });
    /**
     * The GetV2SignalsAccountEvaluationsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2SignalsAccountEvaluationsId = Effect.fn(
      "signalsAccountEvaluations.GetV2SignalsAccountEvaluationsId",
    )(function* (input: GetV2SignalsAccountEvaluationsIdInput) {
      const response: GetV2SignalsAccountEvaluationsIdOutput =
        yield* client.invoke(GetV2SignalsAccountEvaluationsIdOperation, input);
      return response;
    });
    return {
      PostV2SignalsAccountEvaluations,
      GetV2SignalsAccountEvaluationsId,
    };
  },
);
