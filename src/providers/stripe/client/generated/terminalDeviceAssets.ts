// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeterminal_device_asset } from "./models/common.js";
import { schemaPattern_48 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTerminalDeviceAssetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      type: Schema.optionalKey(Schema.Literal("android_apk")),
    }),
);
export type GetTerminalDeviceAssetsInput =
  typeof GetTerminalDeviceAssetsInput.Type;
export const PostTerminalDeviceAssetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      android_apk: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            package_name: Schema.String.check(Schema.isMaxCodePoints(5000)),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "android_apk",
          description:
            "Metadata about the DeviceAsset if the type is android_apk",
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
      name: Schema.String.annotate({
        description: "Name of this DeviceAsset",
      }).check(Schema.isMaxCodePoints(5000)),
      type: Schema.Literal("android_apk").annotate({
        description: "Type of this DeviceAsset",
      }),
    }),
);
export type PostTerminalDeviceAssetsInput =
  typeof PostTerminalDeviceAssetsInput.Type;
export const GetTerminalDeviceAssetsDeviceAssetInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_asset: Schema.String,
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTerminalDeviceAssetsDeviceAssetInput =
  typeof GetTerminalDeviceAssetsDeviceAssetInput.Type;
export const PostTerminalDeviceAssetsDeviceAssetArchiveInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      device_asset: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeviceAssetsDeviceAssetArchiveInput =
  typeof PostTerminalDeviceAssetsDeviceAssetArchiveInput.Type;
export const PostTerminalDeviceAssetsDeviceAssetUnarchiveInput =
  PostTerminalDeviceAssetsDeviceAssetArchiveInput;
export type PostTerminalDeviceAssetsDeviceAssetUnarchiveInput =
  typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveInput.Type;
export const GetTerminalDeviceAssetsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeterminal_device_asset),
        has_more: Schema.Boolean.annotate({
          description:
            "True if this list has another page of items after this one that can be fetched.",
        }),
        next_page_token: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ),
        object: Schema.Literal("list").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        }),
        url: Schema.String.annotate({
          description: "The URL where this list can be accessed.",
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_48),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "TerminalDeviceAssetDeviceAssetList",
      description: "",
    }),
);
export type GetTerminalDeviceAssetsOutput =
  typeof GetTerminalDeviceAssetsOutput.Type;
export const PostTerminalDeviceAssetsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeterminal_device_asset,
);
export type PostTerminalDeviceAssetsOutput =
  typeof PostTerminalDeviceAssetsOutput.Type;
export const GetTerminalDeviceAssetsDeviceAssetOutput =
  PostTerminalDeviceAssetsOutput;
export type GetTerminalDeviceAssetsDeviceAssetOutput =
  typeof GetTerminalDeviceAssetsDeviceAssetOutput.Type;
export const PostTerminalDeviceAssetsDeviceAssetArchiveOutput =
  PostTerminalDeviceAssetsOutput;
export type PostTerminalDeviceAssetsDeviceAssetArchiveOutput =
  typeof PostTerminalDeviceAssetsDeviceAssetArchiveOutput.Type;
export const PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput =
  PostTerminalDeviceAssetsOutput;
export type PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput =
  typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput.Type;
export const GetTerminalDeviceAssetsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTerminalDeviceAssetsError =
  typeof GetTerminalDeviceAssetsError.Type;
export const PostTerminalDeviceAssetsError = GetTerminalDeviceAssetsError;
export type PostTerminalDeviceAssetsError =
  typeof PostTerminalDeviceAssetsError.Type;
export const GetTerminalDeviceAssetsDeviceAssetError =
  GetTerminalDeviceAssetsError;
export type GetTerminalDeviceAssetsDeviceAssetError =
  typeof GetTerminalDeviceAssetsDeviceAssetError.Type;
export const PostTerminalDeviceAssetsDeviceAssetArchiveError =
  GetTerminalDeviceAssetsError;
export type PostTerminalDeviceAssetsDeviceAssetArchiveError =
  typeof PostTerminalDeviceAssetsDeviceAssetArchiveError.Type;
export const PostTerminalDeviceAssetsDeviceAssetUnarchiveError =
  GetTerminalDeviceAssetsError;
export type PostTerminalDeviceAssetsDeviceAssetUnarchiveError =
  typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveError.Type;

/**
 * The GetTerminalDeviceAssetsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceAssetsOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceAssetsInput;
  readonly output: typeof GetTerminalDeviceAssetsOutput;
  readonly error: typeof GetTerminalDeviceAssetsError;
} = {
  name: "GetTerminalDeviceAssets",
  method: "GET",
  path: "/v1/terminal/device_assets",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "type",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceAssetsInput,
  output: GetTerminalDeviceAssetsOutput,
  error: GetTerminalDeviceAssetsError,
};
/**
 * The PostTerminalDeviceAssetsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetsOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetsInput;
  readonly output: typeof PostTerminalDeviceAssetsOutput;
  readonly error: typeof PostTerminalDeviceAssetsError;
} = {
  name: "PostTerminalDeviceAssets",
  method: "POST",
  path: "/v1/terminal/device_assets",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetsInput,
  output: PostTerminalDeviceAssetsOutput,
  error: PostTerminalDeviceAssetsError,
};
/**
 * The GetTerminalDeviceAssetsDeviceAssetOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceAssetsDeviceAssetOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceAssetsDeviceAssetInput;
  readonly output: typeof GetTerminalDeviceAssetsDeviceAssetOutput;
  readonly error: typeof GetTerminalDeviceAssetsDeviceAssetError;
} = {
  name: "GetTerminalDeviceAssetsDeviceAsset",
  method: "GET",
  path: "/v1/terminal/device_assets/{device_asset}",
  pathParameters: ["device_asset"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceAssetsDeviceAssetInput,
  output: GetTerminalDeviceAssetsDeviceAssetOutput,
  error: GetTerminalDeviceAssetsDeviceAssetError,
};
/**
 * The PostTerminalDeviceAssetsDeviceAssetArchiveOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetsDeviceAssetArchiveOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetsDeviceAssetArchiveInput;
  readonly output: typeof PostTerminalDeviceAssetsDeviceAssetArchiveOutput;
  readonly error: typeof PostTerminalDeviceAssetsDeviceAssetArchiveError;
} = {
  name: "PostTerminalDeviceAssetsDeviceAssetArchive",
  method: "POST",
  path: "/v1/terminal/device_assets/{device_asset}/archive",
  pathParameters: ["device_asset"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetsDeviceAssetArchiveInput,
  output: PostTerminalDeviceAssetsDeviceAssetArchiveOutput,
  error: PostTerminalDeviceAssetsDeviceAssetArchiveError,
};
/**
 * The PostTerminalDeviceAssetsDeviceAssetUnarchiveOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetsDeviceAssetUnarchiveOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveInput;
  readonly output: typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput;
  readonly error: typeof PostTerminalDeviceAssetsDeviceAssetUnarchiveError;
} = {
  name: "PostTerminalDeviceAssetsDeviceAssetUnarchive",
  method: "POST",
  path: "/v1/terminal/device_assets/{device_asset}/unarchive",
  pathParameters: ["device_asset"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetsDeviceAssetUnarchiveInput,
  output: PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput,
  error: PostTerminalDeviceAssetsDeviceAssetUnarchiveError,
};
/**
 * The makeTerminalDeviceAssetsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTerminalDeviceAssetsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTerminalDeviceAssets function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceAssets = Effect.fn(
      "terminalDeviceAssets.GetTerminalDeviceAssets",
    )(function* (input: GetTerminalDeviceAssetsInput) {
      const response: GetTerminalDeviceAssetsOutput = yield* client.invoke(
        GetTerminalDeviceAssetsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTerminalDeviceAssets function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssets = Effect.fn(
      "terminalDeviceAssets.PostTerminalDeviceAssets",
    )(function* (input: PostTerminalDeviceAssetsInput) {
      const response: PostTerminalDeviceAssetsOutput = yield* client.invoke(
        PostTerminalDeviceAssetsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTerminalDeviceAssetsDeviceAsset function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceAssetsDeviceAsset = Effect.fn(
      "terminalDeviceAssets.GetTerminalDeviceAssetsDeviceAsset",
    )(function* (input: GetTerminalDeviceAssetsDeviceAssetInput) {
      const response: GetTerminalDeviceAssetsDeviceAssetOutput =
        yield* client.invoke(
          GetTerminalDeviceAssetsDeviceAssetOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceAssetsDeviceAssetArchive function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetsDeviceAssetArchive = Effect.fn(
      "terminalDeviceAssets.PostTerminalDeviceAssetsDeviceAssetArchive",
    )(function* (input: PostTerminalDeviceAssetsDeviceAssetArchiveInput) {
      const response: PostTerminalDeviceAssetsDeviceAssetArchiveOutput =
        yield* client.invoke(
          PostTerminalDeviceAssetsDeviceAssetArchiveOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceAssetsDeviceAssetUnarchive function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetsDeviceAssetUnarchive = Effect.fn(
      "terminalDeviceAssets.PostTerminalDeviceAssetsDeviceAssetUnarchive",
    )(function* (input: PostTerminalDeviceAssetsDeviceAssetUnarchiveInput) {
      const response: PostTerminalDeviceAssetsDeviceAssetUnarchiveOutput =
        yield* client.invoke(
          PostTerminalDeviceAssetsDeviceAssetUnarchiveOperation,
          input,
        );
      return response;
    });
    return {
      GetTerminalDeviceAssets,
      PostTerminalDeviceAssets,
      GetTerminalDeviceAssetsDeviceAsset,
      PostTerminalDeviceAssetsDeviceAssetArchive,
      PostTerminalDeviceAssetsDeviceAssetUnarchive,
    };
  },
);
