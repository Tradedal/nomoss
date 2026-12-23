// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_test_helpers_test_clock,
  Stripeerror,
  Stripetest_helpers_test_clock,
} from "./models/common.js";
import { schemaPattern_51 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTestHelpersTestClocksInput = /* @__PURE__ */ initializeSchema(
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
    }),
);
export type GetTestHelpersTestClocksInput =
  typeof GetTestHelpersTestClocksInput.Type;
export const PostTestHelpersTestClocksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Existing customer this test clock will be attached to. Once attached, customers can't be removed from a test clock.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      frozen_time: Schema.Number.annotate({
        description: "The initial frozen time for this test clock.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name for this test clock.",
        }).check(Schema.isMaxCodePoints(300)),
      ),
    }),
);
export type PostTestHelpersTestClocksInput =
  typeof PostTestHelpersTestClocksInput.Type;
export const GetTestHelpersTestClocksTestClockInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      test_clock: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetTestHelpersTestClocksTestClockInput =
  typeof GetTestHelpersTestClocksTestClockInput.Type;
export const DeleteTestHelpersTestClocksTestClockInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      test_clock: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteTestHelpersTestClocksTestClockInput =
  typeof DeleteTestHelpersTestClocksTestClockInput.Type;
export const PostTestHelpersTestClocksTestClockAdvanceInput =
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
      frozen_time: Schema.Number.annotate({
        description:
          "The time to advance the test clock. Must be after the test clock's current frozen time. Cannot be more than two intervals in the future from the shortest subscription in this test clock. If the test clock has no subscriptions, subscription schedules or other objects that bill on a recurring interval, it cannot be more than six years (72 months) in the future.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      test_clock: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTestHelpersTestClocksTestClockAdvanceInput =
  typeof PostTestHelpersTestClocksTestClockAdvanceInput.Type;
export const DeleteTestHelpersTestClocksTestClockOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_test_helpers_test_clock);
export type DeleteTestHelpersTestClocksTestClockOutput =
  typeof DeleteTestHelpersTestClocksTestClockOutput.Type;
export const GetTestHelpersTestClocksOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetest_helpers_test_clock),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_51),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "BillingClocksResourceBillingClockList",
      description: "",
    }),
);
export type GetTestHelpersTestClocksOutput =
  typeof GetTestHelpersTestClocksOutput.Type;
export const PostTestHelpersTestClocksOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetest_helpers_test_clock,
);
export type PostTestHelpersTestClocksOutput =
  typeof PostTestHelpersTestClocksOutput.Type;
export const GetTestHelpersTestClocksTestClockOutput =
  PostTestHelpersTestClocksOutput;
export type GetTestHelpersTestClocksTestClockOutput =
  typeof GetTestHelpersTestClocksTestClockOutput.Type;
export const PostTestHelpersTestClocksTestClockAdvanceOutput =
  PostTestHelpersTestClocksOutput;
export type PostTestHelpersTestClocksTestClockAdvanceOutput =
  typeof PostTestHelpersTestClocksTestClockAdvanceOutput.Type;
export const GetTestHelpersTestClocksError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTestHelpersTestClocksError =
  typeof GetTestHelpersTestClocksError.Type;
export const PostTestHelpersTestClocksError = GetTestHelpersTestClocksError;
export type PostTestHelpersTestClocksError =
  typeof PostTestHelpersTestClocksError.Type;
export const GetTestHelpersTestClocksTestClockError =
  GetTestHelpersTestClocksError;
export type GetTestHelpersTestClocksTestClockError =
  typeof GetTestHelpersTestClocksTestClockError.Type;
export const DeleteTestHelpersTestClocksTestClockError =
  GetTestHelpersTestClocksError;
export type DeleteTestHelpersTestClocksTestClockError =
  typeof DeleteTestHelpersTestClocksTestClockError.Type;
export const PostTestHelpersTestClocksTestClockAdvanceError =
  GetTestHelpersTestClocksError;
export type PostTestHelpersTestClocksTestClockAdvanceError =
  typeof PostTestHelpersTestClocksTestClockAdvanceError.Type;

/**
 * The GetTestHelpersTestClocksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTestHelpersTestClocksOperation: StripeOperation & {
  readonly input: typeof GetTestHelpersTestClocksInput;
  readonly output: typeof GetTestHelpersTestClocksOutput;
  readonly error: typeof GetTestHelpersTestClocksError;
} = {
  name: "GetTestHelpersTestClocks",
  method: "GET",
  path: "/v1/test_helpers/test_clocks",
  pathParameters: [],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTestHelpersTestClocksInput,
  output: GetTestHelpersTestClocksOutput,
  error: GetTestHelpersTestClocksError,
};
/**
 * The PostTestHelpersTestClocksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTestHelpersTestClocksOperation: StripeOperation & {
  readonly input: typeof PostTestHelpersTestClocksInput;
  readonly output: typeof PostTestHelpersTestClocksOutput;
  readonly error: typeof PostTestHelpersTestClocksError;
} = {
  name: "PostTestHelpersTestClocks",
  method: "POST",
  path: "/v1/test_helpers/test_clocks",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTestHelpersTestClocksInput,
  output: PostTestHelpersTestClocksOutput,
  error: PostTestHelpersTestClocksError,
};
/**
 * The GetTestHelpersTestClocksTestClockOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTestHelpersTestClocksTestClockOperation: StripeOperation & {
  readonly input: typeof GetTestHelpersTestClocksTestClockInput;
  readonly output: typeof GetTestHelpersTestClocksTestClockOutput;
  readonly error: typeof GetTestHelpersTestClocksTestClockError;
} = {
  name: "GetTestHelpersTestClocksTestClock",
  method: "GET",
  path: "/v1/test_helpers/test_clocks/{test_clock}",
  pathParameters: ["test_clock"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTestHelpersTestClocksTestClockInput,
  output: GetTestHelpersTestClocksTestClockOutput,
  error: GetTestHelpersTestClocksTestClockError,
};
/**
 * The DeleteTestHelpersTestClocksTestClockOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteTestHelpersTestClocksTestClockOperation: StripeOperation & {
  readonly input: typeof DeleteTestHelpersTestClocksTestClockInput;
  readonly output: typeof DeleteTestHelpersTestClocksTestClockOutput;
  readonly error: typeof DeleteTestHelpersTestClocksTestClockError;
} = {
  name: "DeleteTestHelpersTestClocksTestClock",
  method: "DELETE",
  path: "/v1/test_helpers/test_clocks/{test_clock}",
  pathParameters: ["test_clock"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteTestHelpersTestClocksTestClockInput,
  output: DeleteTestHelpersTestClocksTestClockOutput,
  error: DeleteTestHelpersTestClocksTestClockError,
};
/**
 * The PostTestHelpersTestClocksTestClockAdvanceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTestHelpersTestClocksTestClockAdvanceOperation: StripeOperation & {
  readonly input: typeof PostTestHelpersTestClocksTestClockAdvanceInput;
  readonly output: typeof PostTestHelpersTestClocksTestClockAdvanceOutput;
  readonly error: typeof PostTestHelpersTestClocksTestClockAdvanceError;
} = {
  name: "PostTestHelpersTestClocksTestClockAdvance",
  method: "POST",
  path: "/v1/test_helpers/test_clocks/{test_clock}/advance",
  pathParameters: ["test_clock"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTestHelpersTestClocksTestClockAdvanceInput,
  output: PostTestHelpersTestClocksTestClockAdvanceOutput,
  error: PostTestHelpersTestClocksTestClockAdvanceError,
};
/**
 * The makeTestHelpersTestClocksClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTestHelpersTestClocksClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTestHelpersTestClocks function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTestHelpersTestClocks = Effect.fn(
      "testHelpersTestClocks.GetTestHelpersTestClocks",
    )(function* (input: GetTestHelpersTestClocksInput) {
      const response: GetTestHelpersTestClocksOutput = yield* client.invoke(
        GetTestHelpersTestClocksOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTestHelpersTestClocks function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTestHelpersTestClocks = Effect.fn(
      "testHelpersTestClocks.PostTestHelpersTestClocks",
    )(function* (input: PostTestHelpersTestClocksInput) {
      const response: PostTestHelpersTestClocksOutput = yield* client.invoke(
        PostTestHelpersTestClocksOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTestHelpersTestClocksTestClock function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTestHelpersTestClocksTestClock = Effect.fn(
      "testHelpersTestClocks.GetTestHelpersTestClocksTestClock",
    )(function* (input: GetTestHelpersTestClocksTestClockInput) {
      const response: GetTestHelpersTestClocksTestClockOutput =
        yield* client.invoke(GetTestHelpersTestClocksTestClockOperation, input);
      return response;
    });
    /**
     * The DeleteTestHelpersTestClocksTestClock function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteTestHelpersTestClocksTestClock = Effect.fn(
      "testHelpersTestClocks.DeleteTestHelpersTestClocksTestClock",
    )(function* (input: DeleteTestHelpersTestClocksTestClockInput) {
      const response: DeleteTestHelpersTestClocksTestClockOutput =
        yield* client.invoke(
          DeleteTestHelpersTestClocksTestClockOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTestHelpersTestClocksTestClockAdvance function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTestHelpersTestClocksTestClockAdvance = Effect.fn(
      "testHelpersTestClocks.PostTestHelpersTestClocksTestClockAdvance",
    )(function* (input: PostTestHelpersTestClocksTestClockAdvanceInput) {
      const response: PostTestHelpersTestClocksTestClockAdvanceOutput =
        yield* client.invoke(
          PostTestHelpersTestClocksTestClockAdvanceOperation,
          input,
        );
      return response;
    });
    return {
      GetTestHelpersTestClocks,
      PostTestHelpersTestClocks,
      GetTestHelpersTestClocksTestClock,
      DeleteTestHelpersTestClocksTestClock,
      PostTestHelpersTestClocksTestClockAdvance,
    };
  },
);
