// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripetransfer, Stripetransfer_reversal } from "./models/transfers.js";
import { schemaPattern_54 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTransfersInput = /* @__PURE__ */ initializeSchema(() =>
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
    destination: Schema.optionalKey(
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
    transfer_group: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    ),
  }),
);
export type GetTransfersInput = typeof GetTransfersInput.Type;
export const PostTransfersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "A positive integer in cents (or local equivalent) representing how much to transfer.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(99999999999999).annotate({
          expected: "a value less than or equal to 99999999999999",
        }),
      ),
    ),
    currency: Schema.String.annotate({
      description:
        "Three-letter [ISO code for currency](https://www.iso.org/iso-4217-currency-codes.html) in lowercase. Must be a [supported currency](https://docs.stripe.com/currencies).",
      format: "currency",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    destination: Schema.String.annotate({
      description:
        'The ID of a connected Stripe account. <a href="/docs/connect/separate-charges-and-transfers">See the Connect documentation</a> for details.',
    }),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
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
    source_transaction: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "You can use this parameter to transfer funds from a charge before they are added to your available balance. A pending balance will transfer immediately but the funds will not become available until the original charge becomes available. [See the Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-availability) for details.",
      }),
    ),
    source_type: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("bank_account"),
        Schema.Literal("card"),
        Schema.Literal("fpx"),
      ]).annotate({
        description:
          "The source balance to use for this transfer. One of `bank_account`, `card`, or `fpx`. For most users, this will default to `card`.",
      }),
    ),
    transfer_group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string that identifies this transaction as part of a group. See the [Connect documentation](https://docs.stripe.com/connect/separate-charges-and-transfers#transfer-options) for details.",
      }),
    ),
  }),
);
export type PostTransfersInput = typeof PostTransfersInput.Type;
export const GetTransfersIdReversalsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
);
export type GetTransfersIdReversalsInput =
  typeof GetTransfersIdReversalsInput.Type;
export const PostTransfersIdReversalsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      amount: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "A positive integer in cents (or local equivalent) representing how much of this transfer to reverse. Can only reverse up to the unreversed amount remaining of the transfer. Partial transfer reversals are only allowed for transfers to Stripe Accounts. Defaults to the entire transfer amount.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "An arbitrary string which you can attach to a reversal object. This will be unset if you POST an empty value.",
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
      metadata: Schema.optionalKey(
        Schema.Union([
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      refund_application_fee: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Boolean indicating whether the application fee should be refunded when reversing this transfer. If a full transfer reversal is given, the full application fee will be refunded. Otherwise, the application fee will be refunded with an amount proportional to the amount of the transfer reversed.",
        }),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type PostTransfersIdReversalsInput =
  typeof PostTransfersIdReversalsInput.Type;
export const GetTransfersTransferInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type GetTransfersTransferInput = typeof GetTransfersTransferInput.Type;
export const PostTransfersTransferInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An arbitrary string attached to the object. Often useful for displaying to users.",
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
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
          "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
      }),
    ),
    transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
  }),
);
export type PostTransfersTransferInput = typeof PostTransfersTransferInput.Type;
export const GetTransfersTransferReversalsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetTransfersTransferReversalsIdInput =
  typeof GetTransfersTransferReversalsIdInput.Type;
export const PostTransfersTransferReversalsIdInput =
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
      metadata: Schema.optionalKey(
        Schema.Union([
          Schema.Record(
            Schema.String,
            Schema.String.check(Schema.isMaxCodePoints(500)),
          ),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.",
        }),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
      transfer: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTransfersTransferReversalsIdInput =
  typeof PostTransfersTransferReversalsIdInput.Type;
export const GetTransfersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripetransfer).annotate({
        description: "Details about each object.",
      }),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_54),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "TransferList", description: "" }),
);
export type GetTransfersOutput = typeof GetTransfersOutput.Type;
export const PostTransfersOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetransfer,
);
export type PostTransfersOutput = typeof PostTransfersOutput.Type;
export const GetTransfersTransferOutput = PostTransfersOutput;
export type GetTransfersTransferOutput = typeof GetTransfersTransferOutput.Type;
export const PostTransfersTransferOutput = PostTransfersOutput;
export type PostTransfersTransferOutput =
  typeof PostTransfersTransferOutput.Type;
export const GetTransfersIdReversalsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripetransfer_reversal).annotate({
          description: "Details about each object.",
        }),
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
    ).annotate({ title: "TransferReversalList", description: "" }),
);
export type GetTransfersIdReversalsOutput =
  typeof GetTransfersIdReversalsOutput.Type;
export const PostTransfersIdReversalsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetransfer_reversal,
);
export type PostTransfersIdReversalsOutput =
  typeof PostTransfersIdReversalsOutput.Type;
export const GetTransfersTransferReversalsIdOutput =
  PostTransfersIdReversalsOutput;
export type GetTransfersTransferReversalsIdOutput =
  typeof GetTransfersTransferReversalsIdOutput.Type;
export const PostTransfersTransferReversalsIdOutput =
  PostTransfersIdReversalsOutput;
export type PostTransfersTransferReversalsIdOutput =
  typeof PostTransfersTransferReversalsIdOutput.Type;
export const GetTransfersError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTransfersError = typeof GetTransfersError.Type;
export const PostTransfersError = GetTransfersError;
export type PostTransfersError = typeof PostTransfersError.Type;
export const GetTransfersIdReversalsError = GetTransfersError;
export type GetTransfersIdReversalsError =
  typeof GetTransfersIdReversalsError.Type;
export const PostTransfersIdReversalsError = GetTransfersError;
export type PostTransfersIdReversalsError =
  typeof PostTransfersIdReversalsError.Type;
export const GetTransfersTransferError = GetTransfersError;
export type GetTransfersTransferError = typeof GetTransfersTransferError.Type;
export const PostTransfersTransferError = GetTransfersError;
export type PostTransfersTransferError = typeof PostTransfersTransferError.Type;
export const GetTransfersTransferReversalsIdError = GetTransfersError;
export type GetTransfersTransferReversalsIdError =
  typeof GetTransfersTransferReversalsIdError.Type;
export const PostTransfersTransferReversalsIdError = GetTransfersError;
export type PostTransfersTransferReversalsIdError =
  typeof PostTransfersTransferReversalsIdError.Type;

/**
 * The GetTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTransfersOperation: StripeOperation & {
  readonly input: typeof GetTransfersInput;
  readonly output: typeof GetTransfersOutput;
  readonly error: typeof GetTransfersError;
} = {
  name: "GetTransfers",
  method: "GET",
  path: "/v1/transfers",
  pathParameters: [],
  queryParameters: [
    "created",
    "destination",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "transfer_group",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTransfersInput,
  output: GetTransfersOutput,
  error: GetTransfersError,
};
/**
 * The PostTransfersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTransfersOperation: StripeOperation & {
  readonly input: typeof PostTransfersInput;
  readonly output: typeof PostTransfersOutput;
  readonly error: typeof PostTransfersError;
} = {
  name: "PostTransfers",
  method: "POST",
  path: "/v1/transfers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTransfersInput,
  output: PostTransfersOutput,
  error: PostTransfersError,
};
/**
 * The GetTransfersIdReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTransfersIdReversalsOperation: StripeOperation & {
  readonly input: typeof GetTransfersIdReversalsInput;
  readonly output: typeof GetTransfersIdReversalsOutput;
  readonly error: typeof GetTransfersIdReversalsError;
} = {
  name: "GetTransfersIdReversals",
  method: "GET",
  path: "/v1/transfers/{id}/reversals",
  pathParameters: ["id"],
  queryParameters: ["ending_before", "expand", "limit", "starting_after"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTransfersIdReversalsInput,
  output: GetTransfersIdReversalsOutput,
  error: GetTransfersIdReversalsError,
};
/**
 * The PostTransfersIdReversalsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTransfersIdReversalsOperation: StripeOperation & {
  readonly input: typeof PostTransfersIdReversalsInput;
  readonly output: typeof PostTransfersIdReversalsOutput;
  readonly error: typeof PostTransfersIdReversalsError;
} = {
  name: "PostTransfersIdReversals",
  method: "POST",
  path: "/v1/transfers/{id}/reversals",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTransfersIdReversalsInput,
  output: PostTransfersIdReversalsOutput,
  error: PostTransfersIdReversalsError,
};
/**
 * The GetTransfersTransferOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTransfersTransferOperation: StripeOperation & {
  readonly input: typeof GetTransfersTransferInput;
  readonly output: typeof GetTransfersTransferOutput;
  readonly error: typeof GetTransfersTransferError;
} = {
  name: "GetTransfersTransfer",
  method: "GET",
  path: "/v1/transfers/{transfer}",
  pathParameters: ["transfer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTransfersTransferInput,
  output: GetTransfersTransferOutput,
  error: GetTransfersTransferError,
};
/**
 * The PostTransfersTransferOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTransfersTransferOperation: StripeOperation & {
  readonly input: typeof PostTransfersTransferInput;
  readonly output: typeof PostTransfersTransferOutput;
  readonly error: typeof PostTransfersTransferError;
} = {
  name: "PostTransfersTransfer",
  method: "POST",
  path: "/v1/transfers/{transfer}",
  pathParameters: ["transfer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTransfersTransferInput,
  output: PostTransfersTransferOutput,
  error: PostTransfersTransferError,
};
/**
 * The GetTransfersTransferReversalsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTransfersTransferReversalsIdOperation: StripeOperation & {
  readonly input: typeof GetTransfersTransferReversalsIdInput;
  readonly output: typeof GetTransfersTransferReversalsIdOutput;
  readonly error: typeof GetTransfersTransferReversalsIdError;
} = {
  name: "GetTransfersTransferReversalsId",
  method: "GET",
  path: "/v1/transfers/{transfer}/reversals/{id}",
  pathParameters: ["id", "transfer"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTransfersTransferReversalsIdInput,
  output: GetTransfersTransferReversalsIdOutput,
  error: GetTransfersTransferReversalsIdError,
};
/**
 * The PostTransfersTransferReversalsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTransfersTransferReversalsIdOperation: StripeOperation & {
  readonly input: typeof PostTransfersTransferReversalsIdInput;
  readonly output: typeof PostTransfersTransferReversalsIdOutput;
  readonly error: typeof PostTransfersTransferReversalsIdError;
} = {
  name: "PostTransfersTransferReversalsId",
  method: "POST",
  path: "/v1/transfers/{transfer}/reversals/{id}",
  pathParameters: ["id", "transfer"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTransfersTransferReversalsIdInput,
  output: PostTransfersTransferReversalsIdOutput,
  error: PostTransfersTransferReversalsIdError,
};
/**
 * The makeTransfersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTransfersClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetTransfers function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTransfers = Effect.fn("transfers.GetTransfers")(function* (
    input: GetTransfersInput,
  ) {
    const response: GetTransfersOutput = yield* client.invoke(
      GetTransfersOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTransfers function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTransfers = Effect.fn("transfers.PostTransfers")(function* (
    input: PostTransfersInput,
  ) {
    const response: PostTransfersOutput = yield* client.invoke(
      PostTransfersOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTransfersIdReversals function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTransfersIdReversals = Effect.fn(
    "transfers.GetTransfersIdReversals",
  )(function* (input: GetTransfersIdReversalsInput) {
    const response: GetTransfersIdReversalsOutput = yield* client.invoke(
      GetTransfersIdReversalsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTransfersIdReversals function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTransfersIdReversals = Effect.fn(
    "transfers.PostTransfersIdReversals",
  )(function* (input: PostTransfersIdReversalsInput) {
    const response: PostTransfersIdReversalsOutput = yield* client.invoke(
      PostTransfersIdReversalsOperation,
      input,
    );
    return response;
  });
  /**
   * The GetTransfersTransfer function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTransfersTransfer = Effect.fn("transfers.GetTransfersTransfer")(
    function* (input: GetTransfersTransferInput) {
      const response: GetTransfersTransferOutput = yield* client.invoke(
        GetTransfersTransferOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The PostTransfersTransfer function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTransfersTransfer = Effect.fn("transfers.PostTransfersTransfer")(
    function* (input: PostTransfersTransferInput) {
      const response: PostTransfersTransferOutput = yield* client.invoke(
        PostTransfersTransferOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetTransfersTransferReversalsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTransfersTransferReversalsId = Effect.fn(
    "transfers.GetTransfersTransferReversalsId",
  )(function* (input: GetTransfersTransferReversalsIdInput) {
    const response: GetTransfersTransferReversalsIdOutput =
      yield* client.invoke(GetTransfersTransferReversalsIdOperation, input);
    return response;
  });
  /**
   * The PostTransfersTransferReversalsId function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTransfersTransferReversalsId = Effect.fn(
    "transfers.PostTransfersTransferReversalsId",
  )(function* (input: PostTransfersTransferReversalsIdInput) {
    const response: PostTransfersTransferReversalsIdOutput =
      yield* client.invoke(PostTransfersTransferReversalsIdOperation, input);
    return response;
  });
  return {
    GetTransfers,
    PostTransfers,
    GetTransfersIdReversals,
    PostTransfersIdReversals,
    GetTransfersTransfer,
    PostTransfersTransfer,
    GetTransfersTransferReversalsId,
    PostTransfersTransferReversalsId,
  };
});
