// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeforwarding_request } from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetForwardingRequestsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    created: Schema.optionalKey(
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
      ).annotate({ title: "created_param" }),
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
  }),
);
export type GetForwardingRequestsInput = typeof GetForwardingRequestsInput.Type;
export const PostForwardingRequestsInput = /* @__PURE__ */ initializeSchema(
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
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      payment_method: Schema.String.annotate({
        description:
          "The PaymentMethod to insert into the forwarded request. Forwarding previously consumed PaymentMethods is allowed.",
      }).check(Schema.isMaxCodePoints(5000)),
      replacements: Schema.Array(
        Schema.Union([
          Schema.Literal("card_cvc"),
          Schema.Literal("card_expiry"),
          Schema.Literal("card_number"),
          Schema.Literal("cardholder_name"),
          Schema.Literal("request_signature"),
        ]),
      ).annotate({
        description: "The field kinds to be replaced in the forwarded request.",
      }),
      request: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            body: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            headers: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isMaxCodePoints(5000)),
                    value: Schema.String.check(Schema.isMaxCodePoints(5000)),
                  }),
                  [
                    Schema.Record(
                      Schema.String,
                      Schema.Json.annotate({ expected: "JSON value" }),
                    ),
                  ],
                ).annotate({ title: "header_param" }),
              ),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "request_param",
          description:
            "The request body and headers to be sent to the destination endpoint.",
        }),
      ),
      url: Schema.String.annotate({
        description:
          "The destination URL for the forwarded request. Must be supported by the config.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostForwardingRequestsInput =
  typeof PostForwardingRequestsInput.Type;
export const GetForwardingRequestsIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetForwardingRequestsIdInput =
  typeof GetForwardingRequestsIdInput.Type;
export const GetForwardingRequestsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeforwarding_request),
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
        }).check(Schema.isMaxCodePoints(5000)),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "ForwardingRequestList",
      description: "List of ForwardingRequest data.",
    }),
);
export type GetForwardingRequestsOutput =
  typeof GetForwardingRequestsOutput.Type;
export const PostForwardingRequestsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeforwarding_request,
);
export type PostForwardingRequestsOutput =
  typeof PostForwardingRequestsOutput.Type;
export const GetForwardingRequestsIdOutput = PostForwardingRequestsOutput;
export type GetForwardingRequestsIdOutput =
  typeof GetForwardingRequestsIdOutput.Type;
export const GetForwardingRequestsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetForwardingRequestsError = typeof GetForwardingRequestsError.Type;
export const PostForwardingRequestsError = GetForwardingRequestsError;
export type PostForwardingRequestsError =
  typeof PostForwardingRequestsError.Type;
export const GetForwardingRequestsIdError = GetForwardingRequestsError;
export type GetForwardingRequestsIdError =
  typeof GetForwardingRequestsIdError.Type;

/**
 * The GetForwardingRequestsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetForwardingRequestsOperation: StripeOperation & {
  readonly input: typeof GetForwardingRequestsInput;
  readonly output: typeof GetForwardingRequestsOutput;
  readonly error: typeof GetForwardingRequestsError;
} = {
  name: "GetForwardingRequests",
  method: "GET",
  path: "/v1/forwarding/requests",
  pathParameters: [],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetForwardingRequestsInput,
  output: GetForwardingRequestsOutput,
  error: GetForwardingRequestsError,
};
/**
 * The PostForwardingRequestsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostForwardingRequestsOperation: StripeOperation & {
  readonly input: typeof PostForwardingRequestsInput;
  readonly output: typeof PostForwardingRequestsOutput;
  readonly error: typeof PostForwardingRequestsError;
} = {
  name: "PostForwardingRequests",
  method: "POST",
  path: "/v1/forwarding/requests",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostForwardingRequestsInput,
  output: PostForwardingRequestsOutput,
  error: PostForwardingRequestsError,
};
/**
 * The GetForwardingRequestsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetForwardingRequestsIdOperation: StripeOperation & {
  readonly input: typeof GetForwardingRequestsIdInput;
  readonly output: typeof GetForwardingRequestsIdOutput;
  readonly error: typeof GetForwardingRequestsIdError;
} = {
  name: "GetForwardingRequestsId",
  method: "GET",
  path: "/v1/forwarding/requests/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetForwardingRequestsIdInput,
  output: GetForwardingRequestsIdOutput,
  error: GetForwardingRequestsIdError,
};
/**
 * The makeForwardingRequestsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeForwardingRequestsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetForwardingRequests function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetForwardingRequests = Effect.fn(
      "forwardingRequests.GetForwardingRequests",
    )(function* (input: GetForwardingRequestsInput) {
      const response: GetForwardingRequestsOutput = yield* client.invoke(
        GetForwardingRequestsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostForwardingRequests function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostForwardingRequests = Effect.fn(
      "forwardingRequests.PostForwardingRequests",
    )(function* (input: PostForwardingRequestsInput) {
      const response: PostForwardingRequestsOutput = yield* client.invoke(
        PostForwardingRequestsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetForwardingRequestsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetForwardingRequestsId = Effect.fn(
      "forwardingRequests.GetForwardingRequestsId",
    )(function* (input: GetForwardingRequestsIdInput) {
      const response: GetForwardingRequestsIdOutput = yield* client.invoke(
        GetForwardingRequestsIdOperation,
        input,
      );
      return response;
    });
    return {
      GetForwardingRequests,
      PostForwardingRequests,
      GetForwardingRequestsId,
    };
  },
);
