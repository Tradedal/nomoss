// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_radar_value_list_item,
  Stripeerror,
  Striperadar_value_list_item,
} from "./models/common.js";
import { schemaPattern_33 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetRadarValueListItemsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      value: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(800)),
      ),
      value_list: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetRadarValueListItemsInput =
  typeof GetRadarValueListItemsInput.Type;
export const PostRadarValueListItemsInput = /* @__PURE__ */ initializeSchema(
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
      value: Schema.String.annotate({
        description:
          "The value of the item (whose type must match the type of the parent value list).",
      }).check(Schema.isMaxCodePoints(800)),
      value_list: Schema.String.annotate({
        description:
          "The identifier of the value list which the created item will be added to.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostRadarValueListItemsInput =
  typeof PostRadarValueListItemsInput.Type;
export const GetRadarValueListItemsItemInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      item: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetRadarValueListItemsItemInput =
  typeof GetRadarValueListItemsItemInput.Type;
export const DeleteRadarValueListItemsItemInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteRadarValueListItemsItemInput =
  typeof DeleteRadarValueListItemsItemInput.Type;
export const GetRadarValueListItemsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Striperadar_value_list_item),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_33),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "RadarListListItemList", description: "" }),
);
export type GetRadarValueListItemsOutput =
  typeof GetRadarValueListItemsOutput.Type;
export const PostRadarValueListItemsOutput = /* @__PURE__ */ initializeSchema(
  () => Striperadar_value_list_item,
);
export type PostRadarValueListItemsOutput =
  typeof PostRadarValueListItemsOutput.Type;
export const GetRadarValueListItemsItemOutput = PostRadarValueListItemsOutput;
export type GetRadarValueListItemsItemOutput =
  typeof GetRadarValueListItemsItemOutput.Type;
export const DeleteRadarValueListItemsItemOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_radar_value_list_item);
export type DeleteRadarValueListItemsItemOutput =
  typeof DeleteRadarValueListItemsItemOutput.Type;
export const GetRadarValueListItemsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetRadarValueListItemsError =
  typeof GetRadarValueListItemsError.Type;
export const PostRadarValueListItemsError = GetRadarValueListItemsError;
export type PostRadarValueListItemsError =
  typeof PostRadarValueListItemsError.Type;
export const GetRadarValueListItemsItemError = GetRadarValueListItemsError;
export type GetRadarValueListItemsItemError =
  typeof GetRadarValueListItemsItemError.Type;
export const DeleteRadarValueListItemsItemError = GetRadarValueListItemsError;
export type DeleteRadarValueListItemsItemError =
  typeof DeleteRadarValueListItemsItemError.Type;

/**
 * The GetRadarValueListItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetRadarValueListItemsOperation: StripeOperation & {
  readonly input: typeof GetRadarValueListItemsInput;
  readonly output: typeof GetRadarValueListItemsOutput;
  readonly error: typeof GetRadarValueListItemsError;
} = {
  name: "GetRadarValueListItems",
  method: "GET",
  path: "/v1/radar/value_list_items",
  pathParameters: [],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "value",
    "value_list",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetRadarValueListItemsInput,
  output: GetRadarValueListItemsOutput,
  error: GetRadarValueListItemsError,
};
/**
 * The PostRadarValueListItemsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostRadarValueListItemsOperation: StripeOperation & {
  readonly input: typeof PostRadarValueListItemsInput;
  readonly output: typeof PostRadarValueListItemsOutput;
  readonly error: typeof PostRadarValueListItemsError;
} = {
  name: "PostRadarValueListItems",
  method: "POST",
  path: "/v1/radar/value_list_items",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostRadarValueListItemsInput,
  output: PostRadarValueListItemsOutput,
  error: PostRadarValueListItemsError,
};
/**
 * The GetRadarValueListItemsItemOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetRadarValueListItemsItemOperation: StripeOperation & {
  readonly input: typeof GetRadarValueListItemsItemInput;
  readonly output: typeof GetRadarValueListItemsItemOutput;
  readonly error: typeof GetRadarValueListItemsItemError;
} = {
  name: "GetRadarValueListItemsItem",
  method: "GET",
  path: "/v1/radar/value_list_items/{item}",
  pathParameters: ["item"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetRadarValueListItemsItemInput,
  output: GetRadarValueListItemsItemOutput,
  error: GetRadarValueListItemsItemError,
};
/**
 * The DeleteRadarValueListItemsItemOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteRadarValueListItemsItemOperation: StripeOperation & {
  readonly input: typeof DeleteRadarValueListItemsItemInput;
  readonly output: typeof DeleteRadarValueListItemsItemOutput;
  readonly error: typeof DeleteRadarValueListItemsItemError;
} = {
  name: "DeleteRadarValueListItemsItem",
  method: "DELETE",
  path: "/v1/radar/value_list_items/{item}",
  pathParameters: ["item"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteRadarValueListItemsItemInput,
  output: DeleteRadarValueListItemsItemOutput,
  error: DeleteRadarValueListItemsItemError,
};
/**
 * The makeRadarValueListItemsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeRadarValueListItemsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetRadarValueListItems function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetRadarValueListItems = Effect.fn(
      "radarValueListItems.GetRadarValueListItems",
    )(function* (input: GetRadarValueListItemsInput) {
      const response: GetRadarValueListItemsOutput = yield* client.invoke(
        GetRadarValueListItemsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostRadarValueListItems function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostRadarValueListItems = Effect.fn(
      "radarValueListItems.PostRadarValueListItems",
    )(function* (input: PostRadarValueListItemsInput) {
      const response: PostRadarValueListItemsOutput = yield* client.invoke(
        PostRadarValueListItemsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetRadarValueListItemsItem function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetRadarValueListItemsItem = Effect.fn(
      "radarValueListItems.GetRadarValueListItemsItem",
    )(function* (input: GetRadarValueListItemsItemInput) {
      const response: GetRadarValueListItemsItemOutput = yield* client.invoke(
        GetRadarValueListItemsItemOperation,
        input,
      );
      return response;
    });
    /**
     * The DeleteRadarValueListItemsItem function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteRadarValueListItemsItem = Effect.fn(
      "radarValueListItems.DeleteRadarValueListItemsItem",
    )(function* (input: DeleteRadarValueListItemsItemInput) {
      const response: DeleteRadarValueListItemsItemOutput =
        yield* client.invoke(DeleteRadarValueListItemsItemOperation, input);
      return response;
    });
    return {
      GetRadarValueListItems,
      PostRadarValueListItems,
      GetRadarValueListItemsItem,
      DeleteRadarValueListItemsItem,
    };
  },
);
