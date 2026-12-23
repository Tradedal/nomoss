// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_radar_value_list,
  Stripeerror,
  Striperadar_value_list,
} from "./models/common.js";
import { schemaPattern_34 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetRadarValueListsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    alias: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(100))),
    contains: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(800)),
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
export type GetRadarValueListsInput = typeof GetRadarValueListsInput.Type;
export const PostRadarValueListsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    alias: Schema.String.annotate({
      description: "The name of the value list for use in rules.",
    }).check(Schema.isMaxCodePoints(100)),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    item_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("account"),
        Schema.Literal("card_bin"),
        Schema.Literal("card_fingerprint"),
        Schema.Literal("case_sensitive_string"),
        Schema.Literal("country"),
        Schema.Literal("crypto_fingerprint"),
        Schema.Literal("customer_id"),
        Schema.Literal("email"),
        Schema.Literal("ip_address"),
        Schema.Literal("sepa_debit_fingerprint"),
        Schema.Literal("string"),
        Schema.Literal("us_bank_account_fingerprint"),
      ]).annotate({
        description:
          "Type of the items in the value list. One of `card_fingerprint`, `card_bin`, `crypto_fingerprint`, `email`, `ip_address`, `country`, `string`, `case_sensitive_string`, `customer_id`, `account`, `sepa_debit_fingerprint`, or `us_bank_account_fingerprint`. Use `string` if the item type is unknown or mixed.",
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(Schema.isMaxCodePoints(500)),
      ).annotate({
        description:
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    name: Schema.String.annotate({
      description: "The human-readable name of the value list.",
    }).check(Schema.isMaxCodePoints(100)),
  }),
);
export type PostRadarValueListsInput = typeof PostRadarValueListsInput.Type;
export const GetRadarValueListsValueListInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      value_list: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetRadarValueListsValueListInput =
  typeof GetRadarValueListsValueListInput.Type;
export const PostRadarValueListsValueListInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name of the value list for use in rules.",
        }).check(Schema.isMaxCodePoints(100)),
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
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The human-readable name of the value list.",
        }).check(Schema.isMaxCodePoints(100)),
      ),
      value_list: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostRadarValueListsValueListInput =
  typeof PostRadarValueListsValueListInput.Type;
export const DeleteRadarValueListsValueListInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      value_list: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteRadarValueListsValueListInput =
  typeof DeleteRadarValueListsValueListInput.Type;
export const DeleteRadarValueListsValueListOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_radar_value_list);
export type DeleteRadarValueListsValueListOutput =
  typeof DeleteRadarValueListsValueListOutput.Type;
export const GetRadarValueListsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Striperadar_value_list),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_34),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "RadarListListList", description: "" }),
);
export type GetRadarValueListsOutput = typeof GetRadarValueListsOutput.Type;
export const PostRadarValueListsOutput = /* @__PURE__ */ initializeSchema(
  () => Striperadar_value_list,
);
export type PostRadarValueListsOutput = typeof PostRadarValueListsOutput.Type;
export const GetRadarValueListsValueListOutput = PostRadarValueListsOutput;
export type GetRadarValueListsValueListOutput =
  typeof GetRadarValueListsValueListOutput.Type;
export const PostRadarValueListsValueListOutput = PostRadarValueListsOutput;
export type PostRadarValueListsValueListOutput =
  typeof PostRadarValueListsValueListOutput.Type;
export const GetRadarValueListsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetRadarValueListsError = typeof GetRadarValueListsError.Type;
export const PostRadarValueListsError = GetRadarValueListsError;
export type PostRadarValueListsError = typeof PostRadarValueListsError.Type;
export const GetRadarValueListsValueListError = GetRadarValueListsError;
export type GetRadarValueListsValueListError =
  typeof GetRadarValueListsValueListError.Type;
export const PostRadarValueListsValueListError = GetRadarValueListsError;
export type PostRadarValueListsValueListError =
  typeof PostRadarValueListsValueListError.Type;
export const DeleteRadarValueListsValueListError = GetRadarValueListsError;
export type DeleteRadarValueListsValueListError =
  typeof DeleteRadarValueListsValueListError.Type;

/**
 * The GetRadarValueListsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetRadarValueListsOperation: StripeOperation & {
  readonly input: typeof GetRadarValueListsInput;
  readonly output: typeof GetRadarValueListsOutput;
  readonly error: typeof GetRadarValueListsError;
} = {
  name: "GetRadarValueLists",
  method: "GET",
  path: "/v1/radar/value_lists",
  pathParameters: [],
  queryParameters: [
    "alias",
    "contains",
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetRadarValueListsInput,
  output: GetRadarValueListsOutput,
  error: GetRadarValueListsError,
};
/**
 * The PostRadarValueListsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostRadarValueListsOperation: StripeOperation & {
  readonly input: typeof PostRadarValueListsInput;
  readonly output: typeof PostRadarValueListsOutput;
  readonly error: typeof PostRadarValueListsError;
} = {
  name: "PostRadarValueLists",
  method: "POST",
  path: "/v1/radar/value_lists",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostRadarValueListsInput,
  output: PostRadarValueListsOutput,
  error: PostRadarValueListsError,
};
/**
 * The GetRadarValueListsValueListOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetRadarValueListsValueListOperation: StripeOperation & {
  readonly input: typeof GetRadarValueListsValueListInput;
  readonly output: typeof GetRadarValueListsValueListOutput;
  readonly error: typeof GetRadarValueListsValueListError;
} = {
  name: "GetRadarValueListsValueList",
  method: "GET",
  path: "/v1/radar/value_lists/{value_list}",
  pathParameters: ["value_list"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetRadarValueListsValueListInput,
  output: GetRadarValueListsValueListOutput,
  error: GetRadarValueListsValueListError,
};
/**
 * The PostRadarValueListsValueListOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostRadarValueListsValueListOperation: StripeOperation & {
  readonly input: typeof PostRadarValueListsValueListInput;
  readonly output: typeof PostRadarValueListsValueListOutput;
  readonly error: typeof PostRadarValueListsValueListError;
} = {
  name: "PostRadarValueListsValueList",
  method: "POST",
  path: "/v1/radar/value_lists/{value_list}",
  pathParameters: ["value_list"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostRadarValueListsValueListInput,
  output: PostRadarValueListsValueListOutput,
  error: PostRadarValueListsValueListError,
};
/**
 * The DeleteRadarValueListsValueListOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteRadarValueListsValueListOperation: StripeOperation & {
  readonly input: typeof DeleteRadarValueListsValueListInput;
  readonly output: typeof DeleteRadarValueListsValueListOutput;
  readonly error: typeof DeleteRadarValueListsValueListError;
} = {
  name: "DeleteRadarValueListsValueList",
  method: "DELETE",
  path: "/v1/radar/value_lists/{value_list}",
  pathParameters: ["value_list"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteRadarValueListsValueListInput,
  output: DeleteRadarValueListsValueListOutput,
  error: DeleteRadarValueListsValueListError,
};
/**
 * The makeRadarValueListsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeRadarValueListsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetRadarValueLists function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetRadarValueLists = Effect.fn("radarValueLists.GetRadarValueLists")(
      function* (input: GetRadarValueListsInput) {
        const response: GetRadarValueListsOutput = yield* client.invoke(
          GetRadarValueListsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostRadarValueLists function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostRadarValueLists = Effect.fn(
      "radarValueLists.PostRadarValueLists",
    )(function* (input: PostRadarValueListsInput) {
      const response: PostRadarValueListsOutput = yield* client.invoke(
        PostRadarValueListsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetRadarValueListsValueList function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetRadarValueListsValueList = Effect.fn(
      "radarValueLists.GetRadarValueListsValueList",
    )(function* (input: GetRadarValueListsValueListInput) {
      const response: GetRadarValueListsValueListOutput = yield* client.invoke(
        GetRadarValueListsValueListOperation,
        input,
      );
      return response;
    });
    /**
     * The PostRadarValueListsValueList function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostRadarValueListsValueList = Effect.fn(
      "radarValueLists.PostRadarValueListsValueList",
    )(function* (input: PostRadarValueListsValueListInput) {
      const response: PostRadarValueListsValueListOutput = yield* client.invoke(
        PostRadarValueListsValueListOperation,
        input,
      );
      return response;
    });
    /**
     * The DeleteRadarValueListsValueList function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteRadarValueListsValueList = Effect.fn(
      "radarValueLists.DeleteRadarValueListsValueList",
    )(function* (input: DeleteRadarValueListsValueListInput) {
      const response: DeleteRadarValueListsValueListOutput =
        yield* client.invoke(DeleteRadarValueListsValueListOperation, input);
      return response;
    });
    return {
      GetRadarValueLists,
      PostRadarValueLists,
      GetRadarValueListsValueList,
      PostRadarValueListsValueList,
      DeleteRadarValueListsValueList,
    };
  },
);
