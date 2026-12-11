// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripetax_location } from "./models/catalog.js";
import { Stripeerror } from "./models/common.js";
import { schemaPattern_42 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTaxLocationsInput = /* @__PURE__ */ initializeSchema(() =>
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
    type: Schema.Literal("performance"),
  }),
);
export type GetTaxLocationsInput = typeof GetTaxLocationsInput.Type;
export const PostTaxLocationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    address: Schema.StructWithRest(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Literal(""),
          ]),
        ),
        country: Schema.String.check(Schema.isMaxCodePoints(5000)),
        line1: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Literal(""),
          ]),
        ),
        line2: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Literal(""),
          ]),
        ),
        postal_code: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Literal(""),
          ]),
        ),
        state: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(Schema.isMaxCodePoints(5000)),
            Schema.Literal(""),
          ]),
        ),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "tax_location_address",
      description: "The physical address of the tax location.",
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Details to identify the tax location by its venue, types of events held, or available services, such as "A spacious auditorium suitable for large concerts and events.".',
      }).check(Schema.isMaxCodePoints(5000)),
    ),
    expand: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))).annotate({
        description:
          "Specifies which fields in the response should be expanded.",
      }),
    ),
    type: Schema.Literal("performance").annotate({
      description:
        'The type of tax location. The only supported value is "performance".',
    }),
  }),
);
export type PostTaxLocationsInput = typeof PostTaxLocationsInput.Type;
export const GetTaxLocationsLocationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      location: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
);
export type GetTaxLocationsLocationInput =
  typeof GetTaxLocationsLocationInput.Type;
export const GetTaxLocationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.StructWithRest(
    Schema.Struct({
      data: Schema.Array(Stripetax_location).annotate({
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
      }).check(Schema.isMaxCodePoints(5000), schemaPattern_42),
    }),
    [
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
  ).annotate({ title: "TaxLocationList", description: "" }),
);
export type GetTaxLocationsOutput = typeof GetTaxLocationsOutput.Type;
export const PostTaxLocationsOutput = /* @__PURE__ */ initializeSchema(
  () => Stripetax_location,
);
export type PostTaxLocationsOutput = typeof PostTaxLocationsOutput.Type;
export const GetTaxLocationsLocationOutput = PostTaxLocationsOutput;
export type GetTaxLocationsLocationOutput =
  typeof GetTaxLocationsLocationOutput.Type;
export const GetTaxLocationsError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTaxLocationsError = typeof GetTaxLocationsError.Type;
export const PostTaxLocationsError = GetTaxLocationsError;
export type PostTaxLocationsError = typeof PostTaxLocationsError.Type;
export const GetTaxLocationsLocationError = GetTaxLocationsError;
export type GetTaxLocationsLocationError =
  typeof GetTaxLocationsLocationError.Type;

/**
 * The GetTaxLocationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxLocationsOperation: StripeOperation & {
  readonly input: typeof GetTaxLocationsInput;
  readonly output: typeof GetTaxLocationsOutput;
  readonly error: typeof GetTaxLocationsError;
} = {
  name: "GetTaxLocations",
  method: "GET",
  path: "/v1/tax/locations",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "type",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxLocationsInput,
  output: GetTaxLocationsOutput,
  error: GetTaxLocationsError,
};
/**
 * The PostTaxLocationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTaxLocationsOperation: StripeOperation & {
  readonly input: typeof PostTaxLocationsInput;
  readonly output: typeof PostTaxLocationsOutput;
  readonly error: typeof PostTaxLocationsError;
} = {
  name: "PostTaxLocations",
  method: "POST",
  path: "/v1/tax/locations",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTaxLocationsInput,
  output: PostTaxLocationsOutput,
  error: PostTaxLocationsError,
};
/**
 * The GetTaxLocationsLocationOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTaxLocationsLocationOperation: StripeOperation & {
  readonly input: typeof GetTaxLocationsLocationInput;
  readonly output: typeof GetTaxLocationsLocationOutput;
  readonly error: typeof GetTaxLocationsLocationError;
} = {
  name: "GetTaxLocationsLocation",
  method: "GET",
  path: "/v1/tax/locations/{location}",
  pathParameters: ["location"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTaxLocationsLocationInput,
  output: GetTaxLocationsLocationOutput,
  error: GetTaxLocationsLocationError,
};
/**
 * The makeTaxLocationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTaxLocationsClient = /* @__PURE__ */ Effect.gen(function* () {
  const client = yield* StripeClient;
  /**
   * The GetTaxLocations function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxLocations = Effect.fn("taxLocations.GetTaxLocations")(function* (
    input: GetTaxLocationsInput,
  ) {
    const response: GetTaxLocationsOutput = yield* client.invoke(
      GetTaxLocationsOperation,
      input,
    );
    return response;
  });
  /**
   * The PostTaxLocations function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const PostTaxLocations = Effect.fn("taxLocations.PostTaxLocations")(
    function* (input: PostTaxLocationsInput) {
      const response: PostTaxLocationsOutput = yield* client.invoke(
        PostTaxLocationsOperation,
        input,
      );
      return response;
    },
  );
  /**
   * The GetTaxLocationsLocation function validates its request before it invokes Stripe.
   * The result is the decoded response. Failures in transport or validation
   * and modeled Stripe errors propagate to the caller.
   */
  const GetTaxLocationsLocation = Effect.fn(
    "taxLocations.GetTaxLocationsLocation",
  )(function* (input: GetTaxLocationsLocationInput) {
    const response: GetTaxLocationsLocationOutput = yield* client.invoke(
      GetTaxLocationsLocationOperation,
      input,
    );
    return response;
  });
  return {
    GetTaxLocations,
    PostTaxLocations,
    GetTaxLocationsLocation,
  };
});
