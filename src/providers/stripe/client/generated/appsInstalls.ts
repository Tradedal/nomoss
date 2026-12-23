// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeapps_install, Stripeerror } from "./models/common.js";
import { schemaPattern_3 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetAppsInstallsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    account: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    app: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    approval_required: Schema.optionalKey(Schema.Boolean),
    channel: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("private_live"),
        Schema.Literal("private_test"),
        Schema.Literal("public"),
        Schema.Literal("testing"),
      ]),
    ),
    created: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "range_query_specs" }),
        Schema.Number.check(Schema.isInt()),
      ]),
    ),
    created_by: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    ending_before: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    starting_after: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("install_failed"),
        Schema.Literal("installed"),
        Schema.Literal("installing"),
        Schema.Literal("uninstall_failed"),
        Schema.Literal("uninstalling"),
      ]),
    ),
  }),
);
export type GetAppsInstallsInput = typeof GetAppsInstallsInput.Type;
export const PostAppsInstallsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    app: Schema.String.annotate({
      description: "The ID of the app to install.",
    }).check(Schema.isMaxCodePoints(5000)),
    channel: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("private_live"),
        Schema.Literal("private_test"),
        Schema.Literal("public"),
        Schema.Literal("testing"),
      ]).annotate({
        description:
          "The distribution channel to install from. Defaults to `public`, which only app developers and embedding platforms can use. An account installing its own private app must pass `private_test` or `private_live`, matching the mode of the API key.",
      }),
    ),
    code_challenge: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For OAuth apps, the PKCE code challenge used to issue the `auth_code` returned on the install. Must be 43 to 128 characters and contain only letters, numbers, `-`, `.`, `_`, and `~`. Only applies to installs made by the app developer or an embedding platform; ignored when an account installs its own private app.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    code_challenge_method: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The method used to derive `code_challenge`. Required when `code_challenge` is provided, and must be `S256`.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
  }),
);
export type PostAppsInstallsInput = typeof PostAppsInstallsInput.Type;
export const GetAppsInstallsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetAppsInstallsIdInput = typeof GetAppsInstallsIdInput.Type;
export const PostAppsInstallsIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostAppsInstallsIdInput = typeof PostAppsInstallsIdInput.Type;
export const PostAppsInstallsIdUninstallInput = PostAppsInstallsIdInput;
export type PostAppsInstallsIdUninstallInput =
  typeof PostAppsInstallsIdUninstallInput.Type;
export const GetAppsInstallsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeapps_install),
      has_more: Schema.Boolean.annotate({
        description:
          "True if this list has another page of items after this one that can be fetched.",
      }),
      object: Schema.Literal("list").annotate({
        description:
          "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
      }),
      url: Schema.String.annotate({
        description: "The URL where this list can be accessed.",
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_3),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "AppServiceResourceInstallAPIList", description: "" }),
);
export type GetAppsInstallsOutput = typeof GetAppsInstallsOutput.Type;
export const PostAppsInstallsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeapps_install,
);
export type PostAppsInstallsOutput = typeof PostAppsInstallsOutput.Type;
export const GetAppsInstallsIdOutput = PostAppsInstallsOutput;
export type GetAppsInstallsIdOutput = typeof GetAppsInstallsIdOutput.Type;
export const PostAppsInstallsIdOutput = PostAppsInstallsOutput;
export type PostAppsInstallsIdOutput = typeof PostAppsInstallsIdOutput.Type;
export const PostAppsInstallsIdUninstallOutput = PostAppsInstallsOutput;
export type PostAppsInstallsIdUninstallOutput =
  typeof PostAppsInstallsIdUninstallOutput.Type;
export const GetAppsInstallsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetAppsInstallsError = typeof GetAppsInstallsError.Type;
export const PostAppsInstallsError = GetAppsInstallsError;
export type PostAppsInstallsError = typeof PostAppsInstallsError.Type;
export const GetAppsInstallsIdError = GetAppsInstallsError;
export type GetAppsInstallsIdError = typeof GetAppsInstallsIdError.Type;
export const PostAppsInstallsIdError = GetAppsInstallsError;
export type PostAppsInstallsIdError = typeof PostAppsInstallsIdError.Type;
export const PostAppsInstallsIdUninstallError = GetAppsInstallsError;
export type PostAppsInstallsIdUninstallError =
  typeof PostAppsInstallsIdUninstallError.Type;

/**
 * The GetAppsInstallsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetAppsInstallsOperation: StripeOperation & {
  readonly input: typeof GetAppsInstallsInput;
  readonly output: typeof GetAppsInstallsOutput;
  readonly error: typeof GetAppsInstallsError;
} = {
  name: "GetAppsInstalls",
  method: "GET",
  path: "/v1/apps/installs",
  pathParameters: [],
  queryParameters: [
    "account",
    "app",
    "approval_required",
    "channel",
    "created",
    "created_by",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetAppsInstallsInput,
  output: GetAppsInstallsOutput,
  error: GetAppsInstallsError,
};
/**
 * The PostAppsInstallsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostAppsInstallsOperation: StripeOperation & {
  readonly input: typeof PostAppsInstallsInput;
  readonly output: typeof PostAppsInstallsOutput;
  readonly error: typeof PostAppsInstallsError;
} = {
  name: "PostAppsInstalls",
  method: "POST",
  path: "/v1/apps/installs",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostAppsInstallsInput,
  output: PostAppsInstallsOutput,
  error: PostAppsInstallsError,
};
/**
 * The GetAppsInstallsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetAppsInstallsIdOperation: StripeOperation & {
  readonly input: typeof GetAppsInstallsIdInput;
  readonly output: typeof GetAppsInstallsIdOutput;
  readonly error: typeof GetAppsInstallsIdError;
} = {
  name: "GetAppsInstallsId",
  method: "GET",
  path: "/v1/apps/installs/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetAppsInstallsIdInput,
  output: GetAppsInstallsIdOutput,
  error: GetAppsInstallsIdError,
};
/**
 * The PostAppsInstallsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostAppsInstallsIdOperation: StripeOperation & {
  readonly input: typeof PostAppsInstallsIdInput;
  readonly output: typeof PostAppsInstallsIdOutput;
  readonly error: typeof PostAppsInstallsIdError;
} = {
  name: "PostAppsInstallsId",
  method: "POST",
  path: "/v1/apps/installs/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostAppsInstallsIdInput,
  output: PostAppsInstallsIdOutput,
  error: PostAppsInstallsIdError,
};
/**
 * The PostAppsInstallsIdUninstallOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostAppsInstallsIdUninstallOperation: StripeOperation & {
  readonly input: typeof PostAppsInstallsIdUninstallInput;
  readonly output: typeof PostAppsInstallsIdUninstallOutput;
  readonly error: typeof PostAppsInstallsIdUninstallError;
} = {
  name: "PostAppsInstallsIdUninstall",
  method: "POST",
  path: "/v1/apps/installs/{id}/uninstall",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostAppsInstallsIdUninstallInput,
  output: PostAppsInstallsIdUninstallOutput,
  error: PostAppsInstallsIdUninstallError,
};
/**
 * The makeAppsInstallsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeAppsInstallsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetAppsInstalls function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetAppsInstalls = Effect.fn("appsInstalls.GetAppsInstalls")(function* (
    input: GetAppsInstallsInput,
  ) {
    const response: GetAppsInstallsOutput = yield* client.invoke(
      GetAppsInstallsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostAppsInstalls function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostAppsInstalls = Effect.fn("appsInstalls.PostAppsInstalls")(
    function* (input: PostAppsInstallsInput) {
      const response: PostAppsInstallsOutput = yield* client.invoke(
        PostAppsInstallsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetAppsInstallsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetAppsInstallsId = Effect.fn("appsInstalls.GetAppsInstallsId")(
    function* (input: GetAppsInstallsIdInput) {
      const response: GetAppsInstallsIdOutput = yield* client.invoke(
        GetAppsInstallsIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostAppsInstallsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostAppsInstallsId = Effect.fn("appsInstalls.PostAppsInstallsId")(
    function* (input: PostAppsInstallsIdInput) {
      const response: PostAppsInstallsIdOutput = yield* client.invoke(
        PostAppsInstallsIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostAppsInstallsIdUninstall function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostAppsInstallsIdUninstall = Effect.fn(
    "appsInstalls.PostAppsInstallsIdUninstall",
  )(function* (input: PostAppsInstallsIdUninstallInput) {
    const response: PostAppsInstallsIdUninstallOutput = yield* client.invoke(
      PostAppsInstallsIdUninstallOperation,
      input,
    );
    return response;
  });
  return {
    GetAppsInstalls,
    PostAppsInstalls,
    GetAppsInstallsId,
    PostAppsInstallsId,
    PostAppsInstallsIdUninstall,
  };
});
