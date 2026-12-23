// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripebilling_credit_grant } from "./models/billing.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_5 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetBillingCreditGrantsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      customer: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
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
export type GetBillingCreditGrantsInput =
  typeof GetBillingCreditGrantsInput.Type;
export const PostBillingCreditGrantsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.StructWithRest(
        Schema.Struct({
          monetary: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                currency: Schema.String.annotate({ format: "currency" }),
                value: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                  Schema.isLessThanOrEqualTo(999999999999).annotate({
                    expected: "a value less than or equal to 999999999999",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "monetary_amount_param" }),
          ),
          type: Schema.Literal("monetary"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "amount_param",
        description: "Amount of this credit grant.",
      }),
      applicability_config: Schema.StructWithRest(
        Schema.Struct({
          scope: Schema.StructWithRest(
            Schema.Struct({
              price_type: Schema.optionalKey(Schema.Literal("metered")),
              prices: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
                    }),
                    [
                      Schema.Record(
                        Schema.String,
                        Schema.Json.annotate({ expected: "JSON value" }),
                      ),
                    ],
                  ).annotate({ title: "applicable_price_param" }),
                ),
              ),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "scope_param" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "applicability_config_param",
        description:
          "Configuration specifying what this credit grant applies to. We currently only support `metered` prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them.",
      }),
      category: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("paid"),
          Schema.Literal("promotional"),
        ]).annotate({
          description:
            "The category of this credit grant. It defaults to `paid` if not specified.",
        }),
      ),
      customer: Schema.optionalKey(
        Schema.String.annotate({
          description: "ID of the customer receiving the billing credits.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      customer_account: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the account representing the customer receiving the billing credits.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      effective_at: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The time when the billing credits become effective-when they're eligible for use. It defaults to the current timestamp if not specified.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The time when the billing credits expire. If not specified, the billing credits don't expire.",
          format: "unix-time",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of key-value pairs that you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.",
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "A descriptive name shown in the Dashboard.",
        }).check(Schema.isMaxCodePoints(100)),
      ),
      priority: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The desired priority for applying this credit grant. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100.",
        }).check(Schema.isInt()),
      ),
    }),
);
export type PostBillingCreditGrantsInput =
  typeof PostBillingCreditGrantsInput.Type;
export const GetBillingCreditGrantsIdInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetBillingCreditGrantsIdInput =
  typeof GetBillingCreditGrantsIdInput.Type;
export const PostBillingCreditGrantsIdInput = /* @__PURE__ */ initializeSchema(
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
      expires_at: Schema.optionalKey(
        Schema.Union([
          Schema.Number.annotate({ format: "unix-time" }).check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "The time when the billing credits created by this credit grant expire. If set to empty, the billing credits never expire.",
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(Schema.isMaxCodePoints(500)),
        ).annotate({
          description:
            "Set of key-value pairs you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.",
        }),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostBillingCreditGrantsIdInput =
  typeof PostBillingCreditGrantsIdInput.Type;
export const PostBillingCreditGrantsIdExpireInput =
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
export type PostBillingCreditGrantsIdExpireInput =
  typeof PostBillingCreditGrantsIdExpireInput.Type;
export const PostBillingCreditGrantsIdVoidInput =
  PostBillingCreditGrantsIdExpireInput;
export type PostBillingCreditGrantsIdVoidInput =
  typeof PostBillingCreditGrantsIdVoidInput.Type;
export const GetBillingCreditGrantsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripebilling_credit_grant),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_5),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "BillingCreditGrantsResourceCreditGrantList",
      description: "",
    }),
);
export type GetBillingCreditGrantsOutput =
  typeof GetBillingCreditGrantsOutput.Type;
export const PostBillingCreditGrantsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripebilling_credit_grant,
);
export type PostBillingCreditGrantsOutput =
  typeof PostBillingCreditGrantsOutput.Type;
export const GetBillingCreditGrantsIdOutput = PostBillingCreditGrantsOutput;
export type GetBillingCreditGrantsIdOutput =
  typeof GetBillingCreditGrantsIdOutput.Type;
export const PostBillingCreditGrantsIdOutput = PostBillingCreditGrantsOutput;
export type PostBillingCreditGrantsIdOutput =
  typeof PostBillingCreditGrantsIdOutput.Type;
export const PostBillingCreditGrantsIdExpireOutput =
  PostBillingCreditGrantsOutput;
export type PostBillingCreditGrantsIdExpireOutput =
  typeof PostBillingCreditGrantsIdExpireOutput.Type;
export const PostBillingCreditGrantsIdVoidOutput =
  PostBillingCreditGrantsOutput;
export type PostBillingCreditGrantsIdVoidOutput =
  typeof PostBillingCreditGrantsIdVoidOutput.Type;
export const GetBillingCreditGrantsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetBillingCreditGrantsError =
  typeof GetBillingCreditGrantsError.Type;
export const PostBillingCreditGrantsError = GetBillingCreditGrantsError;
export type PostBillingCreditGrantsError =
  typeof PostBillingCreditGrantsError.Type;
export const GetBillingCreditGrantsIdError = GetBillingCreditGrantsError;
export type GetBillingCreditGrantsIdError =
  typeof GetBillingCreditGrantsIdError.Type;
export const PostBillingCreditGrantsIdError = GetBillingCreditGrantsError;
export type PostBillingCreditGrantsIdError =
  typeof PostBillingCreditGrantsIdError.Type;
export const PostBillingCreditGrantsIdExpireError = GetBillingCreditGrantsError;
export type PostBillingCreditGrantsIdExpireError =
  typeof PostBillingCreditGrantsIdExpireError.Type;
export const PostBillingCreditGrantsIdVoidError = GetBillingCreditGrantsError;
export type PostBillingCreditGrantsIdVoidError =
  typeof PostBillingCreditGrantsIdVoidError.Type;

/**
 * The GetBillingCreditGrantsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingCreditGrantsOperation: StripeOperation & {
  readonly input: typeof GetBillingCreditGrantsInput;
  readonly output: typeof GetBillingCreditGrantsOutput;
  readonly error: typeof GetBillingCreditGrantsError;
} = {
  name: "GetBillingCreditGrants",
  method: "GET",
  path: "/v1/billing/credit_grants",
  pathParameters: [],
  queryParameters: [
    "customer",
    "customer_account",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingCreditGrantsInput,
  output: GetBillingCreditGrantsOutput,
  error: GetBillingCreditGrantsError,
};
/**
 * The PostBillingCreditGrantsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingCreditGrantsOperation: StripeOperation & {
  readonly input: typeof PostBillingCreditGrantsInput;
  readonly output: typeof PostBillingCreditGrantsOutput;
  readonly error: typeof PostBillingCreditGrantsError;
} = {
  name: "PostBillingCreditGrants",
  method: "POST",
  path: "/v1/billing/credit_grants",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingCreditGrantsInput,
  output: PostBillingCreditGrantsOutput,
  error: PostBillingCreditGrantsError,
};
/**
 * The GetBillingCreditGrantsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetBillingCreditGrantsIdOperation: StripeOperation & {
  readonly input: typeof GetBillingCreditGrantsIdInput;
  readonly output: typeof GetBillingCreditGrantsIdOutput;
  readonly error: typeof GetBillingCreditGrantsIdError;
} = {
  name: "GetBillingCreditGrantsId",
  method: "GET",
  path: "/v1/billing/credit_grants/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetBillingCreditGrantsIdInput,
  output: GetBillingCreditGrantsIdOutput,
  error: GetBillingCreditGrantsIdError,
};
/**
 * The PostBillingCreditGrantsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingCreditGrantsIdOperation: StripeOperation & {
  readonly input: typeof PostBillingCreditGrantsIdInput;
  readonly output: typeof PostBillingCreditGrantsIdOutput;
  readonly error: typeof PostBillingCreditGrantsIdError;
} = {
  name: "PostBillingCreditGrantsId",
  method: "POST",
  path: "/v1/billing/credit_grants/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingCreditGrantsIdInput,
  output: PostBillingCreditGrantsIdOutput,
  error: PostBillingCreditGrantsIdError,
};
/**
 * The PostBillingCreditGrantsIdExpireOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingCreditGrantsIdExpireOperation: StripeOperation & {
  readonly input: typeof PostBillingCreditGrantsIdExpireInput;
  readonly output: typeof PostBillingCreditGrantsIdExpireOutput;
  readonly error: typeof PostBillingCreditGrantsIdExpireError;
} = {
  name: "PostBillingCreditGrantsIdExpire",
  method: "POST",
  path: "/v1/billing/credit_grants/{id}/expire",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingCreditGrantsIdExpireInput,
  output: PostBillingCreditGrantsIdExpireOutput,
  error: PostBillingCreditGrantsIdExpireError,
};
/**
 * The PostBillingCreditGrantsIdVoidOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostBillingCreditGrantsIdVoidOperation: StripeOperation & {
  readonly input: typeof PostBillingCreditGrantsIdVoidInput;
  readonly output: typeof PostBillingCreditGrantsIdVoidOutput;
  readonly error: typeof PostBillingCreditGrantsIdVoidError;
} = {
  name: "PostBillingCreditGrantsIdVoid",
  method: "POST",
  path: "/v1/billing/credit_grants/{id}/void",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostBillingCreditGrantsIdVoidInput,
  output: PostBillingCreditGrantsIdVoidOutput,
  error: PostBillingCreditGrantsIdVoidError,
};
/**
 * The makeBillingCreditGrantsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeBillingCreditGrantsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetBillingCreditGrants function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetBillingCreditGrants = Effect.fn(
      "billingCreditGrants.GetBillingCreditGrants",
    )(function* (input: GetBillingCreditGrantsInput) {
      const response: GetBillingCreditGrantsOutput = yield* client.invoke(
        GetBillingCreditGrantsOperation,
        input,
      );
      return response;
    });
    /**
     * The PostBillingCreditGrants function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingCreditGrants = Effect.fn(
      "billingCreditGrants.PostBillingCreditGrants",
    )(function* (input: PostBillingCreditGrantsInput) {
      const response: PostBillingCreditGrantsOutput = yield* client.invoke(
        PostBillingCreditGrantsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetBillingCreditGrantsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetBillingCreditGrantsId = Effect.fn(
      "billingCreditGrants.GetBillingCreditGrantsId",
    )(function* (input: GetBillingCreditGrantsIdInput) {
      const response: GetBillingCreditGrantsIdOutput = yield* client.invoke(
        GetBillingCreditGrantsIdOperation,
        input,
      );
      return response;
    });
    /**
     * The PostBillingCreditGrantsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingCreditGrantsId = Effect.fn(
      "billingCreditGrants.PostBillingCreditGrantsId",
    )(function* (input: PostBillingCreditGrantsIdInput) {
      const response: PostBillingCreditGrantsIdOutput = yield* client.invoke(
        PostBillingCreditGrantsIdOperation,
        input,
      );
      return response;
    });
    /**
     * The PostBillingCreditGrantsIdExpire function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingCreditGrantsIdExpire = Effect.fn(
      "billingCreditGrants.PostBillingCreditGrantsIdExpire",
    )(function* (input: PostBillingCreditGrantsIdExpireInput) {
      const response: PostBillingCreditGrantsIdExpireOutput =
        yield* client.invoke(PostBillingCreditGrantsIdExpireOperation, input);
      return response;
    });
    /**
     * The PostBillingCreditGrantsIdVoid function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostBillingCreditGrantsIdVoid = Effect.fn(
      "billingCreditGrants.PostBillingCreditGrantsIdVoid",
    )(function* (input: PostBillingCreditGrantsIdVoidInput) {
      const response: PostBillingCreditGrantsIdVoidOutput =
        yield* client.invoke(PostBillingCreditGrantsIdVoidOperation, input);
      return response;
    });
    return {
      GetBillingCreditGrants,
      PostBillingCreditGrants,
      GetBillingCreditGrantsId,
      PostBillingCreditGrantsId,
      PostBillingCreditGrantsIdExpire,
      PostBillingCreditGrantsIdVoid,
    };
  },
);
