// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeproduct_catalog_trial_offer } from "./models/catalog.js";
import { Stripeerror } from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetProductCatalogTrialOffersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(Schema.Boolean),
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
      prices: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetProductCatalogTrialOffersInput =
  typeof GetProductCatalogTrialOffersInput.Type;
export const PostProductCatalogTrialOffersInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether the trial offer can be used for new subscriptions. Defaults to true.",
        }),
      ),
      duration: Schema.StructWithRest(
        Schema.Struct({
          relative: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                iterations: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                ),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "trial_offer_duration_relative_param" }),
          ),
          type: Schema.Literal("relative"),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "trial_offer_duration_param",
        description: "Duration of one service period of the trial.",
      }),
      end_behavior: Schema.StructWithRest(
        Schema.Struct({
          transition: Schema.StructWithRest(
            Schema.Struct({
              price: Schema.String.check(Schema.isMaxCodePoints(5000)),
            }),
            [
              Schema.Record(
                Schema.String,
                Schema.Json.annotate({ expected: "JSON value" }),
              ),
            ],
          ).annotate({ title: "trial_offer_end_behavior_transition_param" }),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "trial_offer_end_behavior_param",
        description: "Define behavior that occurs at the end of the trial.",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      nickname: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A brief description of the trial offer, hidden from customers.",
        }).check(Schema.isMaxCodePoints(255)),
      ),
      price: Schema.String.annotate({
        description:
          "Price configuration during the trial period (amount, billing scheme, etc).",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostProductCatalogTrialOffersInput =
  typeof PostProductCatalogTrialOffersInput.Type;
export const GetProductCatalogTrialOffersIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetProductCatalogTrialOffersIdInput =
  typeof GetProductCatalogTrialOffersIdInput.Type;
export const PostProductCatalogTrialOffersIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "Whether the trial offer can be used for new purchases.",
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
      id: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostProductCatalogTrialOffersIdInput =
  typeof PostProductCatalogTrialOffersIdInput.Type;
export const GetProductCatalogTrialOffersOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeproduct_catalog_trial_offer).annotate({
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
    ).annotate({ title: "TrialOfferList", description: "" }),
  );
export type GetProductCatalogTrialOffersOutput =
  typeof GetProductCatalogTrialOffersOutput.Type;
export const PostProductCatalogTrialOffersOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeproduct_catalog_trial_offer);
export type PostProductCatalogTrialOffersOutput =
  typeof PostProductCatalogTrialOffersOutput.Type;
export const GetProductCatalogTrialOffersIdOutput =
  PostProductCatalogTrialOffersOutput;
export type GetProductCatalogTrialOffersIdOutput =
  typeof GetProductCatalogTrialOffersIdOutput.Type;
export const PostProductCatalogTrialOffersIdOutput =
  PostProductCatalogTrialOffersOutput;
export type PostProductCatalogTrialOffersIdOutput =
  typeof PostProductCatalogTrialOffersIdOutput.Type;
export const GetProductCatalogTrialOffersError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetProductCatalogTrialOffersError =
  typeof GetProductCatalogTrialOffersError.Type;
export const PostProductCatalogTrialOffersError =
  GetProductCatalogTrialOffersError;
export type PostProductCatalogTrialOffersError =
  typeof PostProductCatalogTrialOffersError.Type;
export const GetProductCatalogTrialOffersIdError =
  GetProductCatalogTrialOffersError;
export type GetProductCatalogTrialOffersIdError =
  typeof GetProductCatalogTrialOffersIdError.Type;
export const PostProductCatalogTrialOffersIdError =
  GetProductCatalogTrialOffersError;
export type PostProductCatalogTrialOffersIdError =
  typeof PostProductCatalogTrialOffersIdError.Type;

/**
 * The GetProductCatalogTrialOffersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductCatalogTrialOffersOperation: StripeOperation & {
  readonly input: typeof GetProductCatalogTrialOffersInput;
  readonly output: typeof GetProductCatalogTrialOffersOutput;
  readonly error: typeof GetProductCatalogTrialOffersError;
} = {
  name: "GetProductCatalogTrialOffers",
  method: "GET",
  path: "/v1/product_catalog/trial_offers",
  pathParameters: [],
  queryParameters: [
    "active",
    "created",
    "ending_before",
    "expand",
    "limit",
    "prices",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductCatalogTrialOffersInput,
  output: GetProductCatalogTrialOffersOutput,
  error: GetProductCatalogTrialOffersError,
};
/**
 * The PostProductCatalogTrialOffersOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostProductCatalogTrialOffersOperation: StripeOperation & {
  readonly input: typeof PostProductCatalogTrialOffersInput;
  readonly output: typeof PostProductCatalogTrialOffersOutput;
  readonly error: typeof PostProductCatalogTrialOffersError;
} = {
  name: "PostProductCatalogTrialOffers",
  method: "POST",
  path: "/v1/product_catalog/trial_offers",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostProductCatalogTrialOffersInput,
  output: PostProductCatalogTrialOffersOutput,
  error: PostProductCatalogTrialOffersError,
};
/**
 * The GetProductCatalogTrialOffersIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetProductCatalogTrialOffersIdOperation: StripeOperation & {
  readonly input: typeof GetProductCatalogTrialOffersIdInput;
  readonly output: typeof GetProductCatalogTrialOffersIdOutput;
  readonly error: typeof GetProductCatalogTrialOffersIdError;
} = {
  name: "GetProductCatalogTrialOffersId",
  method: "GET",
  path: "/v1/product_catalog/trial_offers/{id}",
  pathParameters: ["id"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetProductCatalogTrialOffersIdInput,
  output: GetProductCatalogTrialOffersIdOutput,
  error: GetProductCatalogTrialOffersIdError,
};
/**
 * The PostProductCatalogTrialOffersIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostProductCatalogTrialOffersIdOperation: StripeOperation & {
  readonly input: typeof PostProductCatalogTrialOffersIdInput;
  readonly output: typeof PostProductCatalogTrialOffersIdOutput;
  readonly error: typeof PostProductCatalogTrialOffersIdError;
} = {
  name: "PostProductCatalogTrialOffersId",
  method: "POST",
  path: "/v1/product_catalog/trial_offers/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostProductCatalogTrialOffersIdInput,
  output: PostProductCatalogTrialOffersIdOutput,
  error: PostProductCatalogTrialOffersIdError,
};
/**
 * The makeProductCatalogTrialOffersClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeProductCatalogTrialOffersClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetProductCatalogTrialOffers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetProductCatalogTrialOffers = Effect.fn(
      "productCatalogTrialOffers.GetProductCatalogTrialOffers",
    )(function* (input: GetProductCatalogTrialOffersInput) {
      const response: GetProductCatalogTrialOffersOutput = yield* client.invoke(
        GetProductCatalogTrialOffersOperation,
        input,
      );
      return response;
    });
    /**
     * The PostProductCatalogTrialOffers function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostProductCatalogTrialOffers = Effect.fn(
      "productCatalogTrialOffers.PostProductCatalogTrialOffers",
    )(function* (input: PostProductCatalogTrialOffersInput) {
      const response: PostProductCatalogTrialOffersOutput =
        yield* client.invoke(PostProductCatalogTrialOffersOperation, input);
      return response;
    });
    /**
     * The GetProductCatalogTrialOffersId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetProductCatalogTrialOffersId = Effect.fn(
      "productCatalogTrialOffers.GetProductCatalogTrialOffersId",
    )(function* (input: GetProductCatalogTrialOffersIdInput) {
      const response: GetProductCatalogTrialOffersIdOutput =
        yield* client.invoke(GetProductCatalogTrialOffersIdOperation, input);
      return response;
    });
    /**
     * The PostProductCatalogTrialOffersId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostProductCatalogTrialOffersId = Effect.fn(
      "productCatalogTrialOffers.PostProductCatalogTrialOffersId",
    )(function* (input: PostProductCatalogTrialOffersIdInput) {
      const response: PostProductCatalogTrialOffersIdOutput =
        yield* client.invoke(PostProductCatalogTrialOffersIdOperation, input);
      return response;
    });
    return {
      GetProductCatalogTrialOffers,
      PostProductCatalogTrialOffers,
      GetProductCatalogTrialOffersId,
      PostProductCatalogTrialOffersId,
    };
  },
);
