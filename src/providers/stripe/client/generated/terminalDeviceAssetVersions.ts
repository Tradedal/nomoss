// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripeerror,
  Stripeterminal_device_asset_version,
} from "./models/common.js";
import { schemaPattern_47 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTerminalDeviceAssetVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_asset: Schema.String,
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
    }),
  );
export type GetTerminalDeviceAssetVersionsInput =
  typeof GetTerminalDeviceAssetVersionsInput.Type;
export const PostTerminalDeviceAssetVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      app_review: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            instructions: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(2000)),
                Schema.Literal(""),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "app_review",
          description: "Field that contains app review related data",
        }),
      ),
      compatible_device_types: Schema.Array(
        Schema.Union([
          Schema.Literal("stripe_s700"),
          Schema.Literal("stripe_s700_devkit"),
          Schema.Literal("stripe_s710"),
          Schema.Literal("stripe_s710_devkit"),
          Schema.Literal("stripe_t600"),
          Schema.Literal("stripe_t600_devkit"),
          Schema.Literal("verifone_ux700"),
          Schema.Literal("verifone_ux700_devkit"),
          Schema.Literal("verifone_v660p"),
          Schema.Literal("verifone_v660p_devkit"),
        ]),
      ).annotate({
        description: "List of compatible device types for this object",
      }),
      device_asset: Schema.String.annotate({
        description: "ID of this object's DeviceAsset",
      }).check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      file: Schema.String.annotate({
        description: "ID of File object used to create this object",
      }),
    }),
  );
export type PostTerminalDeviceAssetVersionsInput =
  typeof PostTerminalDeviceAssetVersionsInput.Type;
export const GetTerminalDeviceAssetVersionsDeviceAssetVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_asset_version: Schema.String,
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTerminalDeviceAssetVersionsDeviceAssetVersionInput =
  typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionInput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      app_review: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            instructions: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(2000)),
                Schema.Literal(""),
              ]),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "app_review",
          description: "Field that contains app review related data",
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
      device_asset_version: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionInput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionInput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput =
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
      device_asset_version: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput =
  PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput.Type;
export const GetTerminalDeviceAssetVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeterminal_device_asset_version),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_47),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "TerminalDeviceAssetVersionDeviceAssetVersionList",
      description: "",
    }),
  );
export type GetTerminalDeviceAssetVersionsOutput =
  typeof GetTerminalDeviceAssetVersionsOutput.Type;
export const PostTerminalDeviceAssetVersionsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeterminal_device_asset_version);
export type PostTerminalDeviceAssetVersionsOutput =
  typeof PostTerminalDeviceAssetVersionsOutput.Type;
export const GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
  PostTerminalDeviceAssetVersionsOutput;
export type GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
  typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
  PostTerminalDeviceAssetVersionsOutput;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput =
  PostTerminalDeviceAssetVersionsOutput;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput =
  PostTerminalDeviceAssetVersionsOutput;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput.Type;
export const GetTerminalDeviceAssetVersionsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetTerminalDeviceAssetVersionsError =
  typeof GetTerminalDeviceAssetVersionsError.Type;
export const PostTerminalDeviceAssetVersionsError =
  GetTerminalDeviceAssetVersionsError;
export type PostTerminalDeviceAssetVersionsError =
  typeof PostTerminalDeviceAssetVersionsError.Type;
export const GetTerminalDeviceAssetVersionsDeviceAssetVersionError =
  GetTerminalDeviceAssetVersionsError;
export type GetTerminalDeviceAssetVersionsDeviceAssetVersionError =
  typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionError.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionError =
  GetTerminalDeviceAssetVersionsError;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionError =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionError.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveError =
  GetTerminalDeviceAssetVersionsError;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveError =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveError.Type;
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveError =
  GetTerminalDeviceAssetVersionsError;
export type PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveError =
  typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveError.Type;

/**
 * The GetTerminalDeviceAssetVersionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceAssetVersionsOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceAssetVersionsInput;
  readonly output: typeof GetTerminalDeviceAssetVersionsOutput;
  readonly error: typeof GetTerminalDeviceAssetVersionsError;
} = {
  name: "GetTerminalDeviceAssetVersions",
  method: "GET",
  path: "/v1/terminal/device_asset_versions",
  pathParameters: [],
  queryParameters: [
    "device_asset",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceAssetVersionsInput,
  output: GetTerminalDeviceAssetVersionsOutput,
  error: GetTerminalDeviceAssetVersionsError,
};
/**
 * The PostTerminalDeviceAssetVersionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetVersionsOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetVersionsInput;
  readonly output: typeof PostTerminalDeviceAssetVersionsOutput;
  readonly error: typeof PostTerminalDeviceAssetVersionsError;
} = {
  name: "PostTerminalDeviceAssetVersions",
  method: "POST",
  path: "/v1/terminal/device_asset_versions",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetVersionsInput,
  output: PostTerminalDeviceAssetVersionsOutput,
  error: PostTerminalDeviceAssetVersionsError,
};
/**
 * The GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionInput;
  readonly output: typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput;
  readonly error: typeof GetTerminalDeviceAssetVersionsDeviceAssetVersionError;
} = {
  name: "GetTerminalDeviceAssetVersionsDeviceAssetVersion",
  method: "GET",
  path: "/v1/terminal/device_asset_versions/{device_asset_version}",
  pathParameters: ["device_asset_version"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceAssetVersionsDeviceAssetVersionInput,
  output: GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput,
  error: GetTerminalDeviceAssetVersionsDeviceAssetVersionError,
};
/**
 * The PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionInput;
  readonly output: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput;
  readonly error: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionError;
} = {
  name: "PostTerminalDeviceAssetVersionsDeviceAssetVersion",
  method: "POST",
  path: "/v1/terminal/device_asset_versions/{device_asset_version}",
  pathParameters: ["device_asset_version"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetVersionsDeviceAssetVersionInput,
  output: PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput,
  error: PostTerminalDeviceAssetVersionsDeviceAssetVersionError,
};
/**
 * The PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput;
  readonly output: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput;
  readonly error: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveError;
} = {
  name: "PostTerminalDeviceAssetVersionsDeviceAssetVersionArchive",
  method: "POST",
  path: "/v1/terminal/device_asset_versions/{device_asset_version}/archive",
  pathParameters: ["device_asset_version"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput,
  output: PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput,
  error: PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveError,
};
/**
 * The PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput;
  readonly output: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput;
  readonly error: typeof PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveError;
} = {
  name: "PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchive",
  method: "POST",
  path: "/v1/terminal/device_asset_versions/{device_asset_version}/unarchive",
  pathParameters: ["device_asset_version"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput,
  output: PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput,
  error: PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveError,
};
/**
 * The makeTerminalDeviceAssetVersionsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTerminalDeviceAssetVersionsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTerminalDeviceAssetVersions function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceAssetVersions = Effect.fn(
      "terminalDeviceAssetVersions.GetTerminalDeviceAssetVersions",
    )(function* (input: GetTerminalDeviceAssetVersionsInput) {
      const response: GetTerminalDeviceAssetVersionsOutput =
        yield* client.invoke(GetTerminalDeviceAssetVersionsOperation, input);
      return response;
    });
    /**
     * The PostTerminalDeviceAssetVersions function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetVersions = Effect.fn(
      "terminalDeviceAssetVersions.PostTerminalDeviceAssetVersions",
    )(function* (input: PostTerminalDeviceAssetVersionsInput) {
      const response: PostTerminalDeviceAssetVersionsOutput =
        yield* client.invoke(PostTerminalDeviceAssetVersionsOperation, input);
      return response;
    });
    /**
     * The GetTerminalDeviceAssetVersionsDeviceAssetVersion function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceAssetVersionsDeviceAssetVersion = Effect.fn(
      "terminalDeviceAssetVersions.GetTerminalDeviceAssetVersionsDeviceAssetVersion",
    )(function* (input: GetTerminalDeviceAssetVersionsDeviceAssetVersionInput) {
      const response: GetTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
        yield* client.invoke(
          GetTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceAssetVersionsDeviceAssetVersion function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetVersionsDeviceAssetVersion = Effect.fn(
      "terminalDeviceAssetVersions.PostTerminalDeviceAssetVersionsDeviceAssetVersion",
    )(function* (
      input: PostTerminalDeviceAssetVersionsDeviceAssetVersionInput,
    ) {
      const response: PostTerminalDeviceAssetVersionsDeviceAssetVersionOutput =
        yield* client.invoke(
          PostTerminalDeviceAssetVersionsDeviceAssetVersionOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceAssetVersionsDeviceAssetVersionArchive function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetVersionsDeviceAssetVersionArchive = Effect.fn(
      "terminalDeviceAssetVersions.PostTerminalDeviceAssetVersionsDeviceAssetVersionArchive",
    )(function* (
      input: PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveInput,
    ) {
      const response: PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOutput =
        yield* client.invoke(
          PostTerminalDeviceAssetVersionsDeviceAssetVersionArchiveOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchive function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchive =
      Effect.fn(
        "terminalDeviceAssetVersions.PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchive",
      )(function* (
        input: PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveInput,
      ) {
        const response: PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOutput =
          yield* client.invoke(
            PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchiveOperation,
            input,
          );
        return response;
      });
    return {
      GetTerminalDeviceAssetVersions,
      PostTerminalDeviceAssetVersions,
      GetTerminalDeviceAssetVersionsDeviceAssetVersion,
      PostTerminalDeviceAssetVersionsDeviceAssetVersion,
      PostTerminalDeviceAssetVersionsDeviceAssetVersionArchive,
      PostTerminalDeviceAssetVersionsDeviceAssetVersionUnarchive,
    };
  },
);
