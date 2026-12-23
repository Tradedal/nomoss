// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripeapple_pay_domain,
  Stripedeleted_apple_pay_domain,
  Stripeerror,
} from "./models/common.js";
import { schemaPattern_2 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetApplePayDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domain_name: Schema.optionalKey(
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
export type GetApplePayDomainsInput = typeof GetApplePayDomainsInput.Type;
export const PostApplePayDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domain_name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
  }),
);
export type PostApplePayDomainsInput = typeof PostApplePayDomainsInput.Type;
export const GetApplePayDomainsDomainInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domain: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
);
export type GetApplePayDomainsDomainInput =
  typeof GetApplePayDomainsDomainInput.Type;
export const DeleteApplePayDomainsDomainInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domain: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteApplePayDomainsDomainInput =
  typeof DeleteApplePayDomainsDomainInput.Type;
export const GetApplePayDomainsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripeapple_pay_domain),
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_2),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "ApplePayDomainList", description: "" }),
);
export type GetApplePayDomainsOutput = typeof GetApplePayDomainsOutput.Type;
export const PostApplePayDomainsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeapple_pay_domain,
);
export type PostApplePayDomainsOutput = typeof PostApplePayDomainsOutput.Type;
export const GetApplePayDomainsDomainOutput = PostApplePayDomainsOutput;
export type GetApplePayDomainsDomainOutput =
  typeof GetApplePayDomainsDomainOutput.Type;
export const DeleteApplePayDomainsDomainOutput =
  /* @__PURE__ */ initializeSchema(() => Stripedeleted_apple_pay_domain);
export type DeleteApplePayDomainsDomainOutput =
  typeof DeleteApplePayDomainsDomainOutput.Type;
export const GetApplePayDomainsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetApplePayDomainsError = typeof GetApplePayDomainsError.Type;
export const PostApplePayDomainsError = GetApplePayDomainsError;
export type PostApplePayDomainsError = typeof PostApplePayDomainsError.Type;
export const GetApplePayDomainsDomainError = GetApplePayDomainsError;
export type GetApplePayDomainsDomainError =
  typeof GetApplePayDomainsDomainError.Type;
export const DeleteApplePayDomainsDomainError = GetApplePayDomainsError;
export type DeleteApplePayDomainsDomainError =
  typeof DeleteApplePayDomainsDomainError.Type;

/**
 * The GetApplePayDomainsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetApplePayDomainsOperation: StripeOperation & {
  readonly input: typeof GetApplePayDomainsInput;
  readonly output: typeof GetApplePayDomainsOutput;
  readonly error: typeof GetApplePayDomainsError;
} = {
  name: "GetApplePayDomains",
  method: "GET",
  path: "/v1/apple_pay/domains",
  pathParameters: [],
  queryParameters: [
    "domain_name",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetApplePayDomainsInput,
  output: GetApplePayDomainsOutput,
  error: GetApplePayDomainsError,
};
/**
 * The PostApplePayDomainsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostApplePayDomainsOperation: StripeOperation & {
  readonly input: typeof PostApplePayDomainsInput;
  readonly output: typeof PostApplePayDomainsOutput;
  readonly error: typeof PostApplePayDomainsError;
} = {
  name: "PostApplePayDomains",
  method: "POST",
  path: "/v1/apple_pay/domains",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostApplePayDomainsInput,
  output: PostApplePayDomainsOutput,
  error: PostApplePayDomainsError,
};
/**
 * The GetApplePayDomainsDomainOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetApplePayDomainsDomainOperation: StripeOperation & {
  readonly input: typeof GetApplePayDomainsDomainInput;
  readonly output: typeof GetApplePayDomainsDomainOutput;
  readonly error: typeof GetApplePayDomainsDomainError;
} = {
  name: "GetApplePayDomainsDomain",
  method: "GET",
  path: "/v1/apple_pay/domains/{domain}",
  pathParameters: ["domain"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetApplePayDomainsDomainInput,
  output: GetApplePayDomainsDomainOutput,
  error: GetApplePayDomainsDomainError,
};
/**
 * The DeleteApplePayDomainsDomainOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteApplePayDomainsDomainOperation: StripeOperation & {
  readonly input: typeof DeleteApplePayDomainsDomainInput;
  readonly output: typeof DeleteApplePayDomainsDomainOutput;
  readonly error: typeof DeleteApplePayDomainsDomainError;
} = {
  name: "DeleteApplePayDomainsDomain",
  method: "DELETE",
  path: "/v1/apple_pay/domains/{domain}",
  pathParameters: ["domain"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteApplePayDomainsDomainInput,
  output: DeleteApplePayDomainsDomainOutput,
  error: DeleteApplePayDomainsDomainError,
};
/**
 * The makeApplePayDomainsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeApplePayDomainsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetApplePayDomains function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetApplePayDomains = Effect.fn("applePayDomains.GetApplePayDomains")(
      function* (input: GetApplePayDomainsInput) {
        const response: GetApplePayDomainsOutput = yield* client.invoke(
          GetApplePayDomainsOperation,
          input,
        );
        return response;
      },
    );
    /**
     * The PostApplePayDomains function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostApplePayDomains = Effect.fn(
      "applePayDomains.PostApplePayDomains",
    )(function* (input: PostApplePayDomainsInput) {
      const response: PostApplePayDomainsOutput = yield* client.invoke(
        PostApplePayDomainsOperation,
        input,
      );
      return response;
    });
    /**
     * The GetApplePayDomainsDomain function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetApplePayDomainsDomain = Effect.fn(
      "applePayDomains.GetApplePayDomainsDomain",
    )(function* (input: GetApplePayDomainsDomainInput) {
      const response: GetApplePayDomainsDomainOutput = yield* client.invoke(
        GetApplePayDomainsDomainOperation,
        input,
      );
      return response;
    });
    /**
     * The DeleteApplePayDomainsDomain function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteApplePayDomainsDomain = Effect.fn(
      "applePayDomains.DeleteApplePayDomainsDomain",
    )(function* (input: DeleteApplePayDomainsDomainInput) {
      const response: DeleteApplePayDomainsDomainOutput = yield* client.invoke(
        DeleteApplePayDomainsDomainOperation,
        input,
      );
      return response;
    });
    return {
      GetApplePayDomains,
      PostApplePayDomains,
      GetApplePayDomainsDomain,
      DeleteApplePayDomainsDomain,
    };
  },
);
