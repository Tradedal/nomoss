// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripebilling_meter,
  Stripebilling_meter_event_summary,
} from "./models/billing.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_6, schemaPattern_7 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetBillingMetersInput = /* @__PURE__ */ initializeSchema(() =>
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
    status: Schema.optionalKey(
      Schema.Union([Schema.Literal("active"), Schema.Literal("inactive")]),
    ),
  }),
);
export type GetBillingMetersInput = typeof GetBillingMetersInput.Type;
export const PostBillingMetersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    customer_mapping: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          event_payload_key: Schema.String.check(Schema.isMaxCodePoints(100)),
          type: Schema.Literal("by_id"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "customer_mapping_param",
        description:
          "Fields that specify how to map a meter event to a customer.",
      }),
    ),
    default_aggregation: Schema.StructWithRest(
      Schema.Struct({
        formula: Schema.Union([
          Schema.Literal("count"),
          Schema.Literal("last"),
          Schema.Literal("sum"),
        ]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "aggregation_settings_param",
      description: "The default settings to aggregate a meter's events with.",
    }),
    display_name: Schema.String.annotate({
      description: "The meter\u2019s name. Not visible to the customer.",
    }).check(Schema.isMaxCodePoints(250)),
    event_name: Schema.String.annotate({
      description:
        "The name of the meter event to record usage for. Corresponds with the `event_name` field on meter events.",
    }).check(Schema.isMaxCodePoints(100)),
    event_time_window: Schema.optionalKey(
      Schema.Union([Schema.Literal("day"), Schema.Literal("hour")]).annotate({
        description:
          "The time window which meter events have been pre-aggregated for, if any.",
      }),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    value_settings: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          event_payload_key: Schema.String.check(Schema.isMaxCodePoints(100)),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "meter_value_settings_param",
        description:
          "Fields that specify how to calculate a meter event's value.",
      }),
    ),
  }),
);
export type PostBillingMetersInput = typeof PostBillingMetersInput.Type;
export const GetBillingMetersIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetBillingMetersIdInput = typeof GetBillingMetersIdInput.Type;
export const PostBillingMetersIdInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The meter\u2019s name. Not visible to the customer.",
      }).check(Schema.isMaxCodePoints(250)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    id: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostBillingMetersIdInput = typeof PostBillingMetersIdInput.Type;
export const PostBillingMetersIdDeactivateInput =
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
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostBillingMetersIdDeactivateInput =
  typeof PostBillingMetersIdDeactivateInput.Type;
export const GetBillingMetersIdEventSummariesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      customer: Schema.String.check(Schema.isMaxCodePoints(5000)),
      end_time: Schema.Number.annotate({ format: "unix-time" }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      start_time: Schema.Number.annotate({ format: "unix-time" }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      value_grouping_window: Schema.optionalKey(
        Schema.Union([Schema.Literal("day"), Schema.Literal("hour")]),
      ),
    }),
  );
export type GetBillingMetersIdEventSummariesInput =
  typeof GetBillingMetersIdEventSummariesInput.Type;
export const PostBillingMetersIdReactivateInput =
  PostBillingMetersIdDeactivateInput;
export type PostBillingMetersIdReactivateInput =
  typeof PostBillingMetersIdReactivateInput.Type;
export const GetBillingMetersIdEventSummariesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripebilling_meter_event_summary),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_7),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "BillingMeterResourceBillingMeterEventSummaryList",
      description: "",
    }),
  );
export type GetBillingMetersIdEventSummariesOutput =
  typeof GetBillingMetersIdEventSummariesOutput.Type;
export const GetBillingMetersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripebilling_meter),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_6),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({
    title: "BillingMeterResourceBillingMeterList",
    description: "",
  }),
);
export type GetBillingMetersOutput = typeof GetBillingMetersOutput.Type;
export const PostBillingMetersOutput = /* @__PURE__ */ initializeSchema(
  () => Stripebilling_meter,
);
export type PostBillingMetersOutput = typeof PostBillingMetersOutput.Type;
export const GetBillingMetersIdOutput = PostBillingMetersOutput;
export type GetBillingMetersIdOutput = typeof GetBillingMetersIdOutput.Type;
export const PostBillingMetersIdOutput = PostBillingMetersOutput;
export type PostBillingMetersIdOutput = typeof PostBillingMetersIdOutput.Type;
export const PostBillingMetersIdDeactivateOutput = PostBillingMetersOutput;
export type PostBillingMetersIdDeactivateOutput =
  typeof PostBillingMetersIdDeactivateOutput.Type;
export const PostBillingMetersIdReactivateOutput = PostBillingMetersOutput;
export type PostBillingMetersIdReactivateOutput =
  typeof PostBillingMetersIdReactivateOutput.Type;
export const GetBillingMetersError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetBillingMetersError = typeof GetBillingMetersError.Type;
export const PostBillingMetersError = GetBillingMetersError;
export type PostBillingMetersError = typeof PostBillingMetersError.Type;
export const GetBillingMetersIdError = GetBillingMetersError;
export type GetBillingMetersIdError = typeof GetBillingMetersIdError.Type;
export const PostBillingMetersIdError = GetBillingMetersError;
export type PostBillingMetersIdError = typeof PostBillingMetersIdError.Type;
export const PostBillingMetersIdDeactivateError = GetBillingMetersError;
export type PostBillingMetersIdDeactivateError =
  typeof PostBillingMetersIdDeactivateError.Type;
export const GetBillingMetersIdEventSummariesError = GetBillingMetersError;
export type GetBillingMetersIdEventSummariesError =
  typeof GetBillingMetersIdEventSummariesError.Type;
export const PostBillingMetersIdReactivateError = GetBillingMetersError;
export type PostBillingMetersIdReactivateError =
  typeof PostBillingMetersIdReactivateError.Type;

/**
 * The GetBillingMetersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingMetersOperation: StripeOperation & {
  readonly input: typeof GetBillingMetersInput;
  readonly output: typeof GetBillingMetersOutput;
  readonly error: typeof GetBillingMetersError;
} = {
  name: "GetBillingMeters",
  method: "GET",
  path: "/v1/billing/meters",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingMetersInput,
  output: GetBillingMetersOutput,
  error: GetBillingMetersError,
};
/**
 * The PostBillingMetersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingMetersOperation: StripeOperation & {
  readonly input: typeof PostBillingMetersInput;
  readonly output: typeof PostBillingMetersOutput;
  readonly error: typeof PostBillingMetersError;
} = {
  name: "PostBillingMeters",
  method: "POST",
  path: "/v1/billing/meters",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingMetersInput,
  output: PostBillingMetersOutput,
  error: PostBillingMetersError,
};
/**
 * The GetBillingMetersIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingMetersIdOperation: StripeOperation & {
  readonly input: typeof GetBillingMetersIdInput;
  readonly output: typeof GetBillingMetersIdOutput;
  readonly error: typeof GetBillingMetersIdError;
} = {
  name: "GetBillingMetersId",
  method: "GET",
  path: "/v1/billing/meters/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingMetersIdInput,
  output: GetBillingMetersIdOutput,
  error: GetBillingMetersIdError,
};
/**
 * The PostBillingMetersIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingMetersIdOperation: StripeOperation & {
  readonly input: typeof PostBillingMetersIdInput;
  readonly output: typeof PostBillingMetersIdOutput;
  readonly error: typeof PostBillingMetersIdError;
} = {
  name: "PostBillingMetersId",
  method: "POST",
  path: "/v1/billing/meters/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingMetersIdInput,
  output: PostBillingMetersIdOutput,
  error: PostBillingMetersIdError,
};
/**
 * The PostBillingMetersIdDeactivateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingMetersIdDeactivateOperation: StripeOperation & {
  readonly input: typeof PostBillingMetersIdDeactivateInput;
  readonly output: typeof PostBillingMetersIdDeactivateOutput;
  readonly error: typeof PostBillingMetersIdDeactivateError;
} = {
  name: "PostBillingMetersIdDeactivate",
  method: "POST",
  path: "/v1/billing/meters/{id}/deactivate",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingMetersIdDeactivateInput,
  output: PostBillingMetersIdDeactivateOutput,
  error: PostBillingMetersIdDeactivateError,
};
/**
 * The GetBillingMetersIdEventSummariesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingMetersIdEventSummariesOperation: StripeOperation & {
  readonly input: typeof GetBillingMetersIdEventSummariesInput;
  readonly output: typeof GetBillingMetersIdEventSummariesOutput;
  readonly error: typeof GetBillingMetersIdEventSummariesError;
} = {
  name: "GetBillingMetersIdEventSummaries",
  method: "GET",
  path: "/v1/billing/meters/{id}/event_summaries",
  pathParameters: ["id"],
  queryParameters: [
    "customer",
    "end_time",
    "ending_before",
    "expand",
    "limit",
    "start_time",
    "starting_after",
    "value_grouping_window",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingMetersIdEventSummariesInput,
  output: GetBillingMetersIdEventSummariesOutput,
  error: GetBillingMetersIdEventSummariesError,
};
/**
 * The PostBillingMetersIdReactivateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingMetersIdReactivateOperation: StripeOperation & {
  readonly input: typeof PostBillingMetersIdReactivateInput;
  readonly output: typeof PostBillingMetersIdReactivateOutput;
  readonly error: typeof PostBillingMetersIdReactivateError;
} = {
  name: "PostBillingMetersIdReactivate",
  method: "POST",
  path: "/v1/billing/meters/{id}/reactivate",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingMetersIdReactivateInput,
  output: PostBillingMetersIdReactivateOutput,
  error: PostBillingMetersIdReactivateError,
};
/**
 * The makeBillingMetersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeBillingMetersClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetBillingMeters function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetBillingMeters = Effect.fn("billingMeters.GetBillingMeters")(
    function* (input: GetBillingMetersInput) {
      const response: GetBillingMetersOutput = yield* client.invoke(
        GetBillingMetersOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostBillingMeters function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostBillingMeters = Effect.fn("billingMeters.PostBillingMeters")(
    function* (input: PostBillingMetersInput) {
      const response: PostBillingMetersOutput = yield* client.invoke(
        PostBillingMetersOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetBillingMetersId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetBillingMetersId = Effect.fn("billingMeters.GetBillingMetersId")(
    function* (input: GetBillingMetersIdInput) {
      const response: GetBillingMetersIdOutput = yield* client.invoke(
        GetBillingMetersIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostBillingMetersId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostBillingMetersId = Effect.fn("billingMeters.PostBillingMetersId")(
    function* (input: PostBillingMetersIdInput) {
      const response: PostBillingMetersIdOutput = yield* client.invoke(
        PostBillingMetersIdOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostBillingMetersIdDeactivate function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostBillingMetersIdDeactivate = Effect.fn(
    "billingMeters.PostBillingMetersIdDeactivate",
  )(function* (input: PostBillingMetersIdDeactivateInput) {
    const response: PostBillingMetersIdDeactivateOutput = yield* client.invoke(
      PostBillingMetersIdDeactivateOperation,
      input,
    );
    return response;
  });
  /**
   * The GetBillingMetersIdEventSummaries function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetBillingMetersIdEventSummaries = Effect.fn(
    "billingMeters.GetBillingMetersIdEventSummaries",
  )(function* (input: GetBillingMetersIdEventSummariesInput) {
    const response: GetBillingMetersIdEventSummariesOutput =
      yield* client.invoke(GetBillingMetersIdEventSummariesOperation, input);
    return response;
  });
  /**
   * The PostBillingMetersIdReactivate function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostBillingMetersIdReactivate = Effect.fn(
    "billingMeters.PostBillingMetersIdReactivate",
  )(function* (input: PostBillingMetersIdReactivateInput) {
    const response: PostBillingMetersIdReactivateOutput = yield* client.invoke(
      PostBillingMetersIdReactivateOperation,
      input,
    );
    return response;
  });
  return {
    GetBillingMeters,
    PostBillingMeters,
    GetBillingMetersId,
    PostBillingMetersId,
    PostBillingMetersIdDeactivate,
    GetBillingMetersIdEventSummaries,
    PostBillingMetersIdReactivate,
  };
});
