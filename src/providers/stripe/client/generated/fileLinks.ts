// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripefile_link } from "./models/common.js";
import { schemaPattern_14 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetFileLinksInput = /* @__PURE__ */ initializeSchema(() =>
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
    ending_before: Schema.optionalKey(Schema.String),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    expired: Schema.optionalKey(Schema.Boolean),
    file: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(5000))),
    limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    starting_after: Schema.optionalKey(Schema.String),
  }),
);
export type GetFileLinksInput = typeof GetFileLinksInput.Type;
export const PostFileLinksInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The link isn't usable after this future timestamp.",
        format: "unix-time",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    file: Schema.String.annotate({
      description:
        "The ID of the file. The file's `purpose` must be one of the following: `business_icon`, `business_logo`, `customer_signature`, `dispute_evidence`, `finance_report_run`, `financial_account_statement`, `identity_document_downloadable`, `issuing_regulatory_reporting`, `pci_document`, `selfie`, `sigma_scheduled_query`, `tax_document_user_upload`, `terminal_android_apk`, or `terminal_reader_splashscreen`.",
    }).check(Schema.isMaxCodePoints(5000)),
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
  }),
);
export type PostFileLinksInput = typeof PostFileLinksInput.Type;
export const GetFileLinksLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
    ),
    link: Schema.String,
  }),
);
export type GetFileLinksLinkInput = typeof GetFileLinksLinkInput.Type;
export const PostFileLinksLinkInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("now"),
        Schema.Number.annotate({ format: "unix-time" }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
        Schema.Literal(""),
      ]).annotate({
        description:
          "A future timestamp after which the link will no longer be usable, or `now` to expire the link immediately.",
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
    link: Schema.String,
  }),
);
export type PostFileLinksLinkInput = typeof PostFileLinksLinkInput.Type;
export const GetFileLinksOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripefile_link).annotate({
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_14),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "FileResourceFileLinkList", description: "" }),
);
export type GetFileLinksOutput = typeof GetFileLinksOutput.Type;
export const PostFileLinksOutput = /* @__PURE__ */ initializeSchema(
  () => Stripefile_link,
);
export type PostFileLinksOutput = typeof PostFileLinksOutput.Type;
export const GetFileLinksLinkOutput = PostFileLinksOutput;
export type GetFileLinksLinkOutput = typeof GetFileLinksLinkOutput.Type;
export const PostFileLinksLinkOutput = PostFileLinksOutput;
export type PostFileLinksLinkOutput = typeof PostFileLinksLinkOutput.Type;
export const GetFileLinksError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetFileLinksError = typeof GetFileLinksError.Type;
export const PostFileLinksError = GetFileLinksError;
export type PostFileLinksError = typeof PostFileLinksError.Type;
export const GetFileLinksLinkError = GetFileLinksError;
export type GetFileLinksLinkError = typeof GetFileLinksLinkError.Type;
export const PostFileLinksLinkError = GetFileLinksError;
export type PostFileLinksLinkError = typeof PostFileLinksLinkError.Type;

/**
 * The GetFileLinksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetFileLinksOperation: StripeOperation & {
  readonly input: typeof GetFileLinksInput;
  readonly output: typeof GetFileLinksOutput;
  readonly error: typeof GetFileLinksError;
} = {
  name: "GetFileLinks",
  method: "GET",
  path: "/v1/file_links",
  pathParameters: [],
  queryParameters: [
    "created",
    "ending_before",
    "expand",
    "expired",
    "file",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetFileLinksInput,
  output: GetFileLinksOutput,
  error: GetFileLinksError,
};
/**
 * The PostFileLinksOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostFileLinksOperation: StripeOperation & {
  readonly input: typeof PostFileLinksInput;
  readonly output: typeof PostFileLinksOutput;
  readonly error: typeof PostFileLinksError;
} = {
  name: "PostFileLinks",
  method: "POST",
  path: "/v1/file_links",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostFileLinksInput,
  output: PostFileLinksOutput,
  error: PostFileLinksError,
};
/**
 * The GetFileLinksLinkOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetFileLinksLinkOperation: StripeOperation & {
  readonly input: typeof GetFileLinksLinkInput;
  readonly output: typeof GetFileLinksLinkOutput;
  readonly error: typeof GetFileLinksLinkError;
} = {
  name: "GetFileLinksLink",
  method: "GET",
  path: "/v1/file_links/{link}",
  pathParameters: ["link"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetFileLinksLinkInput,
  output: GetFileLinksLinkOutput,
  error: GetFileLinksLinkError,
};
/**
 * The PostFileLinksLinkOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostFileLinksLinkOperation: StripeOperation & {
  readonly input: typeof PostFileLinksLinkInput;
  readonly output: typeof PostFileLinksLinkOutput;
  readonly error: typeof PostFileLinksLinkError;
} = {
  name: "PostFileLinksLink",
  method: "POST",
  path: "/v1/file_links/{link}",
  pathParameters: ["link"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostFileLinksLinkInput,
  output: PostFileLinksLinkOutput,
  error: PostFileLinksLinkError,
};
/**
 * The makeFileLinksClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeFileLinksClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetFileLinks function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetFileLinks = Effect.fn("fileLinks.GetFileLinks")(function* (
    input: GetFileLinksInput,
  ) {
    const response: GetFileLinksOutput = yield* client.invoke(
      GetFileLinksOperation,
      input,
    );
    return response;
  });
  /**
   * The PostFileLinks function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostFileLinks = Effect.fn("fileLinks.PostFileLinks")(function* (
    input: PostFileLinksInput,
  ) {
    const response: PostFileLinksOutput = yield* client.invoke(
      PostFileLinksOperation,
      input,
    );
    return response;
  });
  /**
   * The GetFileLinksLink function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetFileLinksLink = Effect.fn("fileLinks.GetFileLinksLink")(function* (
    input: GetFileLinksLinkInput,
  ) {
    const response: GetFileLinksLinkOutput = yield* client.invoke(
      GetFileLinksLinkOperation,
      input,
    );
    return response;
  });
  /**
   * The PostFileLinksLink function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostFileLinksLink = Effect.fn("fileLinks.PostFileLinksLink")(function* (
    input: PostFileLinksLinkInput,
  ) {
    const response: PostFileLinksLinkOutput = yield* client.invoke(
      PostFileLinksLinkOperation,
      input,
    );
    return response;
  });
  return {
    GetFileLinks,
    PostFileLinks,
    GetFileLinksLink,
    PostFileLinksLink,
  };
});
