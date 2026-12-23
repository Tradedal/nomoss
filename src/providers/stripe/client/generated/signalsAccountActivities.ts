// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripev2_deleted_object,
  Stripev2_signals_account_activity,
} from "./models/common.js";
import {
  Stripev2_error,
  Stripev2_error_account_activity_permission_denied,
  Stripev2_error_account_inaccessible,
  Stripev2_error_invalid_account_details,
  Stripev2_error_not_found,
  Stripev2_error_signal_inaccessible,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostV2SignalsAccountActivitiesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_details: Schema.optionalKey(
        Schema.StructWithRest(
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
                }),
                [
                  Schema.Record(
                    Schema.String,
                    Schema.Json.annotate({ expected: "JSON value" }),
                  ),
                ],
              ).annotate({
                description: "Inline account data for the activity.",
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
            "The account, customer, or inline account data associated with the activity.",
        }),
      ),
      account_evaluation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The account evaluation this activity is associated with, when applicable.",
        }),
      ),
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
                        Schema.Json.annotate({ expected: "JSON value" }),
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
              description: "Client details captured for the attempt.",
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
      login_decision: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Union([
              Schema.Literal("allowed"),
              Schema.Literal("blocked"),
              Schema.Literal("restricted"),
            ]).annotate({
              description:
                "The action the merchant took following the evaluation.",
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
            "Details for the login decision. Provide only when type is login_decision.",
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
                        Schema.Json.annotate({ expected: "JSON value" }),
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
              description: "Client details captured for the attempt.",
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
      registration_decision: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            status: Schema.Union([
              Schema.Literal("allowed"),
              Schema.Literal("blocked"),
              Schema.Literal("restricted"),
            ]).annotate({
              description:
                "The action the merchant took following the evaluation.",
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
            "Details for the registration decision. Provide only when type is registration_decision.",
        }),
      ),
      type: Schema.Union([
        Schema.Literal("login_attempt"),
        Schema.Literal("login_decision"),
        Schema.Literal("registration_attempt"),
        Schema.Literal("registration_decision"),
      ]).annotate({ description: "The type of activity." }),
    }),
  );
export type PostV2SignalsAccountActivitiesInput =
  typeof PostV2SignalsAccountActivitiesInput.Type;
export const GetV2SignalsAccountActivitiesIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
    }),
  );
export type GetV2SignalsAccountActivitiesIdInput =
  typeof GetV2SignalsAccountActivitiesIdInput.Type;
export const DeleteV2SignalsAccountActivitiesIdInput =
  GetV2SignalsAccountActivitiesIdInput;
export type DeleteV2SignalsAccountActivitiesIdInput =
  typeof DeleteV2SignalsAccountActivitiesIdInput.Type;
export const DeleteV2SignalsAccountActivitiesIdOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_deleted_object);
export type DeleteV2SignalsAccountActivitiesIdOutput =
  typeof DeleteV2SignalsAccountActivitiesIdOutput.Type;
export const PostV2SignalsAccountActivitiesOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_signals_account_activity);
export type PostV2SignalsAccountActivitiesOutput =
  typeof PostV2SignalsAccountActivitiesOutput.Type;
export const GetV2SignalsAccountActivitiesIdOutput =
  PostV2SignalsAccountActivitiesOutput;
export type GetV2SignalsAccountActivitiesIdOutput =
  typeof GetV2SignalsAccountActivitiesIdOutput.Type;
export const DeleteV2SignalsAccountActivitiesIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_inaccessible,
        Stripev2_error_not_found,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type DeleteV2SignalsAccountActivitiesIdError =
  typeof DeleteV2SignalsAccountActivitiesIdError.Type;
export const PostV2SignalsAccountActivitiesError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_inaccessible,
        Stripev2_error_invalid_account_details,
        Stripev2_error_not_found,
        Stripev2_error_signal_inaccessible,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2SignalsAccountActivitiesError =
  typeof PostV2SignalsAccountActivitiesError.Type;
export const GetV2SignalsAccountActivitiesIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_account_activity_permission_denied,
        Stripev2_error_account_inaccessible,
        Stripev2_error_not_found,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type GetV2SignalsAccountActivitiesIdError =
  typeof GetV2SignalsAccountActivitiesIdError.Type;

/**
 * The PostV2SignalsAccountActivitiesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2SignalsAccountActivitiesOperation: StripeOperation & {
  readonly input: typeof PostV2SignalsAccountActivitiesInput;
  readonly output: typeof PostV2SignalsAccountActivitiesOutput;
  readonly error: typeof PostV2SignalsAccountActivitiesError;
} = {
  name: "PostV2SignalsAccountActivities",
  method: "POST",
  path: "/v2/signals/account_activities",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2SignalsAccountActivitiesInput,
  output: PostV2SignalsAccountActivitiesOutput,
  error: PostV2SignalsAccountActivitiesError,
};
/**
 * The GetV2SignalsAccountActivitiesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2SignalsAccountActivitiesIdOperation: StripeOperation & {
  readonly input: typeof GetV2SignalsAccountActivitiesIdInput;
  readonly output: typeof GetV2SignalsAccountActivitiesIdOutput;
  readonly error: typeof GetV2SignalsAccountActivitiesIdError;
} = {
  name: "GetV2SignalsAccountActivitiesId",
  method: "GET",
  path: "/v2/signals/account_activities/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2SignalsAccountActivitiesIdInput,
  output: GetV2SignalsAccountActivitiesIdOutput,
  error: GetV2SignalsAccountActivitiesIdError,
};
/**
 * The DeleteV2SignalsAccountActivitiesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteV2SignalsAccountActivitiesIdOperation: StripeOperation & {
  readonly input: typeof DeleteV2SignalsAccountActivitiesIdInput;
  readonly output: typeof DeleteV2SignalsAccountActivitiesIdOutput;
  readonly error: typeof DeleteV2SignalsAccountActivitiesIdError;
} = {
  name: "DeleteV2SignalsAccountActivitiesId",
  method: "DELETE",
  path: "/v2/signals/account_activities/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteV2SignalsAccountActivitiesIdInput,
  output: DeleteV2SignalsAccountActivitiesIdOutput,
  error: DeleteV2SignalsAccountActivitiesIdError,
};
/**
 * The makeSignalsAccountActivitiesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeSignalsAccountActivitiesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The PostV2SignalsAccountActivities function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2SignalsAccountActivities = Effect.fn(
      "signalsAccountActivities.PostV2SignalsAccountActivities",
    )(function* (input: PostV2SignalsAccountActivitiesInput) {
      const response: PostV2SignalsAccountActivitiesOutput =
        yield* client.invoke(PostV2SignalsAccountActivitiesOperation, input);
      return response;
    });
    /**
     * The GetV2SignalsAccountActivitiesId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2SignalsAccountActivitiesId = Effect.fn(
      "signalsAccountActivities.GetV2SignalsAccountActivitiesId",
    )(function* (input: GetV2SignalsAccountActivitiesIdInput) {
      const response: GetV2SignalsAccountActivitiesIdOutput =
        yield* client.invoke(GetV2SignalsAccountActivitiesIdOperation, input);
      return response;
    });
    /**
     * The DeleteV2SignalsAccountActivitiesId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteV2SignalsAccountActivitiesId = Effect.fn(
      "signalsAccountActivities.DeleteV2SignalsAccountActivitiesId",
    )(function* (input: DeleteV2SignalsAccountActivitiesIdInput) {
      const response: DeleteV2SignalsAccountActivitiesIdOutput =
        yield* client.invoke(
          DeleteV2SignalsAccountActivitiesIdOperation,
          input,
        );
      return response;
    });
    return {
      PostV2SignalsAccountActivities,
      GetV2SignalsAccountActivitiesId,
      DeleteV2SignalsAccountActivitiesId,
    };
  },
);
