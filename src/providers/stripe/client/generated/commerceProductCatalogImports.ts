// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_commerce_product_catalog_import } from "./models/common.js";
import {
  Stripev2_error,
  Stripev2_error_not_found,
  Stripev2_error_resource_missing,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetV2CommerceProductCatalogImportsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      created: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      created_gt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      created_gte: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      created_lt: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      created_lte: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      feed_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("inventory"),
          Schema.Literal("pricing"),
          Schema.Literal("product"),
          Schema.Literal("promotion"),
        ]),
      ),
      limit: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      page: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("awaiting_upload"),
          Schema.Literal("failed"),
          Schema.Literal("processing"),
          Schema.Literal("succeeded"),
          Schema.Literal("succeeded_with_errors"),
        ]),
      ),
    }),
  );
export type GetV2CommerceProductCatalogImportsInput =
  typeof GetV2CommerceProductCatalogImportsInput.Type;
export const PostV2CommerceProductCatalogImportsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      feed_type: Schema.Union([
        Schema.Literal("inventory"),
        Schema.Literal("pricing"),
        Schema.Literal("product"),
        Schema.Literal("promotion"),
      ]).annotate({ description: "The type of catalog data to import." }),
      metadata: Schema.Record(Schema.String, Schema.String).annotate({
        description:
          "Additional information about the import in a structured format.",
      }),
      mode: Schema.Union([
        Schema.Literal("replace"),
        Schema.Literal("upsert"),
      ]).annotate({
        description:
          "The strategy for handling existing catalog data during import.",
      }),
    }),
  );
export type PostV2CommerceProductCatalogImportsInput =
  typeof PostV2CommerceProductCatalogImportsInput.Type;
export const GetV2CommerceProductCatalogImportsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
    }),
  );
export type GetV2CommerceProductCatalogImportsIdInput =
  typeof GetV2CommerceProductCatalogImportsIdInput.Type;
export const GetV2CommerceProductCatalogImportsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripev2_commerce_product_catalog_import).annotate({
          description: "List of ProductCatalogImport objects.",
        }),
        next_page_url: Schema.Union([
          Schema.String.annotate({
            description:
              "URL to fetch the next page of the list. If there are no more pages, the value is null.",
          }),
          Schema.Null,
        ]),
        previous_page_url: Schema.Union([
          Schema.String.annotate({
            description:
              "URL to fetch the previous page of the list. If there are no previous pages, the value is null.",
          }),
          Schema.Null,
        ]),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ),
  );
export type GetV2CommerceProductCatalogImportsOutput =
  typeof GetV2CommerceProductCatalogImportsOutput.Type;
export const PostV2CommerceProductCatalogImportsOutput =
  /* @__PURE__ */ initializeSchema(
    () => Stripev2_commerce_product_catalog_import,
  );
export type PostV2CommerceProductCatalogImportsOutput =
  typeof PostV2CommerceProductCatalogImportsOutput.Type;
export const GetV2CommerceProductCatalogImportsIdOutput =
  PostV2CommerceProductCatalogImportsOutput;
export type GetV2CommerceProductCatalogImportsIdOutput =
  typeof GetV2CommerceProductCatalogImportsIdOutput.Type;
export const GetV2CommerceProductCatalogImportsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripev2_error], {
      mode: "oneOf",
    }),
  );
export type GetV2CommerceProductCatalogImportsError =
  typeof GetV2CommerceProductCatalogImportsError.Type;
export const PostV2CommerceProductCatalogImportsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripev2_error_not_found, Stripev2_error], {
      mode: "oneOf",
    }),
  );
export type PostV2CommerceProductCatalogImportsError =
  typeof PostV2CommerceProductCatalogImportsError.Type;
export const GetV2CommerceProductCatalogImportsIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripev2_error_resource_missing, Stripev2_error], {
      mode: "oneOf",
    }),
  );
export type GetV2CommerceProductCatalogImportsIdError =
  typeof GetV2CommerceProductCatalogImportsIdError.Type;

/**
 * The GetV2CommerceProductCatalogImportsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CommerceProductCatalogImportsOperation: StripeOperation & {
  readonly input: typeof GetV2CommerceProductCatalogImportsInput;
  readonly output: typeof GetV2CommerceProductCatalogImportsOutput;
  readonly error: typeof GetV2CommerceProductCatalogImportsError;
} = {
  name: "GetV2CommerceProductCatalogImports",
  method: "GET",
  path: "/v2/commerce/product_catalog/imports",
  pathParameters: [],
  queryParameters: [
    "created",
    "created_gt",
    "created_gte",
    "created_lt",
    "created_lte",
    "feed_type",
    "limit",
    "page",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CommerceProductCatalogImportsInput,
  output: GetV2CommerceProductCatalogImportsOutput,
  error: GetV2CommerceProductCatalogImportsError,
};
/**
 * The PostV2CommerceProductCatalogImportsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CommerceProductCatalogImportsOperation: StripeOperation & {
  readonly input: typeof PostV2CommerceProductCatalogImportsInput;
  readonly output: typeof PostV2CommerceProductCatalogImportsOutput;
  readonly error: typeof PostV2CommerceProductCatalogImportsError;
} = {
  name: "PostV2CommerceProductCatalogImports",
  method: "POST",
  path: "/v2/commerce/product_catalog/imports",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CommerceProductCatalogImportsInput,
  output: PostV2CommerceProductCatalogImportsOutput,
  error: PostV2CommerceProductCatalogImportsError,
};
/**
 * The GetV2CommerceProductCatalogImportsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CommerceProductCatalogImportsIdOperation: StripeOperation & {
  readonly input: typeof GetV2CommerceProductCatalogImportsIdInput;
  readonly output: typeof GetV2CommerceProductCatalogImportsIdOutput;
  readonly error: typeof GetV2CommerceProductCatalogImportsIdError;
} = {
  name: "GetV2CommerceProductCatalogImportsId",
  method: "GET",
  path: "/v2/commerce/product_catalog/imports/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CommerceProductCatalogImportsIdInput,
  output: GetV2CommerceProductCatalogImportsIdOutput,
  error: GetV2CommerceProductCatalogImportsIdError,
};
/**
 * The makeCommerceProductCatalogImportsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCommerceProductCatalogImportsClient =
  /* @__PURE__ */ Effect.gen(function* () {
    const client = yield* StripeClient;
    /**
     * The GetV2CommerceProductCatalogImports function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2CommerceProductCatalogImports = Effect.fn(
      "commerceProductCatalogImports.GetV2CommerceProductCatalogImports",
    )(function* (input: GetV2CommerceProductCatalogImportsInput) {
      const response: GetV2CommerceProductCatalogImportsOutput =
        yield* client.invoke(
          GetV2CommerceProductCatalogImportsOperation,
          input,
        );
      return response;
    });
    /**
     * The PostV2CommerceProductCatalogImports function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2CommerceProductCatalogImports = Effect.fn(
      "commerceProductCatalogImports.PostV2CommerceProductCatalogImports",
    )(function* (input: PostV2CommerceProductCatalogImportsInput) {
      const response: PostV2CommerceProductCatalogImportsOutput =
        yield* client.invoke(
          PostV2CommerceProductCatalogImportsOperation,
          input,
        );
      return response;
    });
    /**
     * The GetV2CommerceProductCatalogImportsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2CommerceProductCatalogImportsId = Effect.fn(
      "commerceProductCatalogImports.GetV2CommerceProductCatalogImportsId",
    )(function* (input: GetV2CommerceProductCatalogImportsIdInput) {
      const response: GetV2CommerceProductCatalogImportsIdOutput =
        yield* client.invoke(
          GetV2CommerceProductCatalogImportsIdOperation,
          input,
        );
      return response;
    });
    return {
      GetV2CommerceProductCatalogImports,
      PostV2CommerceProductCatalogImports,
      GetV2CommerceProductCatalogImportsId,
    };
  });
