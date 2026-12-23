// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeentitlements_feature, Stripeerror } from "./models/common.js";
import { schemaPattern_13 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetEntitlementsFeaturesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      archived: Schema.optionalKey(Schema.Boolean),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      lookup_key: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetEntitlementsFeaturesInput =
  typeof GetEntitlementsFeaturesInput.Type;
export const PostEntitlementsFeaturesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      lookup_key: Schema.String.annotate({
        description:
          "A unique key you provide as your own system identifier. This may be up to 80 characters.",
      }).check(Schema.isMaxCodePoints(80)),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      name: Schema.String.annotate({
        description:
          "The feature's name, for your own purpose, not meant to be displayable to the customer.",
      }).check(Schema.isMaxCodePoints(80)),
    }),
);
export type PostEntitlementsFeaturesInput =
  typeof PostEntitlementsFeaturesInput.Type;
export const GetEntitlementsFeaturesIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetEntitlementsFeaturesIdInput =
  typeof GetEntitlementsFeaturesIdInput.Type;
export const PostEntitlementsFeaturesIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Inactive features cannot be attached to new products. The features list endpoint returns them unless you set `archived` to `false`.",
        }),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Union([
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The feature's name, for your own purpose, not meant to be displayable to the customer.",
        }).check(Schema.isMaxCodePoints(80)),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostEntitlementsFeaturesIdInput =
  typeof PostEntitlementsFeaturesIdInput.Type;
export const GetEntitlementsFeaturesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeentitlements_feature),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_13),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "EntitlementsResourceFeatureList", description: "" }),
);
export type GetEntitlementsFeaturesOutput =
  typeof GetEntitlementsFeaturesOutput.Type;
export const PostEntitlementsFeaturesOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeentitlements_feature,
);
export type PostEntitlementsFeaturesOutput =
  typeof PostEntitlementsFeaturesOutput.Type;
export const GetEntitlementsFeaturesIdOutput = PostEntitlementsFeaturesOutput;
export type GetEntitlementsFeaturesIdOutput =
  typeof GetEntitlementsFeaturesIdOutput.Type;
export const PostEntitlementsFeaturesIdOutput = PostEntitlementsFeaturesOutput;
export type PostEntitlementsFeaturesIdOutput =
  typeof PostEntitlementsFeaturesIdOutput.Type;
export const GetEntitlementsFeaturesError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetEntitlementsFeaturesError =
  typeof GetEntitlementsFeaturesError.Type;
export const PostEntitlementsFeaturesError = GetEntitlementsFeaturesError;
export type PostEntitlementsFeaturesError =
  typeof PostEntitlementsFeaturesError.Type;
export const GetEntitlementsFeaturesIdError = GetEntitlementsFeaturesError;
export type GetEntitlementsFeaturesIdError =
  typeof GetEntitlementsFeaturesIdError.Type;
export const PostEntitlementsFeaturesIdError = GetEntitlementsFeaturesError;
export type PostEntitlementsFeaturesIdError =
  typeof PostEntitlementsFeaturesIdError.Type;

/**
 * The GetEntitlementsFeaturesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetEntitlementsFeaturesOperation: StripeOperation & {
  readonly input: typeof GetEntitlementsFeaturesInput;
  readonly output: typeof GetEntitlementsFeaturesOutput;
  readonly error: typeof GetEntitlementsFeaturesError;
} = {
  name: "GetEntitlementsFeatures",
  method: "GET",
  path: "/v1/entitlements/features",
  pathParameters: [],
  queryParameters: [
    "archived",
    "ending_before",
    "expand",
    "limit",
    "lookup_key",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetEntitlementsFeaturesInput,
  output: GetEntitlementsFeaturesOutput,
  error: GetEntitlementsFeaturesError,
};
/**
 * The PostEntitlementsFeaturesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostEntitlementsFeaturesOperation: StripeOperation & {
  readonly input: typeof PostEntitlementsFeaturesInput;
  readonly output: typeof PostEntitlementsFeaturesOutput;
  readonly error: typeof PostEntitlementsFeaturesError;
} = {
  name: "PostEntitlementsFeatures",
  method: "POST",
  path: "/v1/entitlements/features",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostEntitlementsFeaturesInput,
  output: PostEntitlementsFeaturesOutput,
  error: PostEntitlementsFeaturesError,
};
/**
 * The GetEntitlementsFeaturesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetEntitlementsFeaturesIdOperation: StripeOperation & {
  readonly input: typeof GetEntitlementsFeaturesIdInput;
  readonly output: typeof GetEntitlementsFeaturesIdOutput;
  readonly error: typeof GetEntitlementsFeaturesIdError;
} = {
  name: "GetEntitlementsFeaturesId",
  method: "GET",
  path: "/v1/entitlements/features/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetEntitlementsFeaturesIdInput,
  output: GetEntitlementsFeaturesIdOutput,
  error: GetEntitlementsFeaturesIdError,
};
/**
 * The PostEntitlementsFeaturesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostEntitlementsFeaturesIdOperation: StripeOperation & {
  readonly input: typeof PostEntitlementsFeaturesIdInput;
  readonly output: typeof PostEntitlementsFeaturesIdOutput;
  readonly error: typeof PostEntitlementsFeaturesIdError;
} = {
  name: "PostEntitlementsFeaturesId",
  method: "POST",
  path: "/v1/entitlements/features/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostEntitlementsFeaturesIdInput,
  output: PostEntitlementsFeaturesIdOutput,
  error: PostEntitlementsFeaturesIdError,
};
/**
 * The makeEntitlementsFeaturesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeEntitlementsFeaturesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetEntitlementsFeatures function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetEntitlementsFeatures = Effect.fn(
      "entitlementsFeatures.GetEntitlementsFeatures",
    )(function* (input: GetEntitlementsFeaturesInput) {
      const response: GetEntitlementsFeaturesOutput = yield* client.invoke(
        GetEntitlementsFeaturesOperation,
        input,
      );
      return response;
    });
    /**
     * The PostEntitlementsFeatures function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostEntitlementsFeatures = Effect.fn(
      "entitlementsFeatures.PostEntitlementsFeatures",
    )(function* (input: PostEntitlementsFeaturesInput) {
      const response: PostEntitlementsFeaturesOutput = yield* client.invoke(
        PostEntitlementsFeaturesOperation,
        input,
      );
      return response;
    });
    /**
     * The GetEntitlementsFeaturesId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetEntitlementsFeaturesId = Effect.fn(
      "entitlementsFeatures.GetEntitlementsFeaturesId",
    )(function* (input: GetEntitlementsFeaturesIdInput) {
      const response: GetEntitlementsFeaturesIdOutput = yield* client.invoke(
        GetEntitlementsFeaturesIdOperation,
        input,
      );
      return response;
    });
    /**
     * The PostEntitlementsFeaturesId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostEntitlementsFeaturesId = Effect.fn(
      "entitlementsFeatures.PostEntitlementsFeaturesId",
    )(function* (input: PostEntitlementsFeaturesIdInput) {
      const response: PostEntitlementsFeaturesIdOutput = yield* client.invoke(
        PostEntitlementsFeaturesIdOperation,
        input,
      );
      return response;
    });
    return {
      GetEntitlementsFeatures,
      PostEntitlementsFeatures,
      GetEntitlementsFeaturesId,
      PostEntitlementsFeaturesId,
    };
  },
);
