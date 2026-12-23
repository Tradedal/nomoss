// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror } from "./models/common.js";
import { Stripeissuing_personalization_design } from "./models/issuing.js";
import { schemaPattern_21 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetIssuingPersonalizationDesignsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      lookup_keys: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(200))),
      ),
      preferences: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            is_default: Schema.optionalKey(Schema.Boolean),
            is_platform_default: Schema.optionalKey(Schema.Boolean),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({ title: "preferences_list_param" }),
      ),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("inactive"),
          Schema.Literal("rejected"),
          Schema.Literal("review"),
        ]),
      ),
    }),
  );
export type GetIssuingPersonalizationDesignsInput =
  typeof GetIssuingPersonalizationDesignsInput.Type;
export const PostIssuingPersonalizationDesignsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      card_logo: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The file for the card logo, for use with physical bundles that support card logos. Must have a `purpose` value of `issuing_logo`.",
        }),
      ),
      carrier_text: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            footer_body: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(200)),
                Schema.Literal(""),
              ]),
            ),
            footer_title: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(30)),
                Schema.Literal(""),
              ]),
            ),
            header_body: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(200)),
                Schema.Literal(""),
              ]),
            ),
            header_title: Schema.optionalKey(
              Schema.Union([
                Schema.String.check(Schema.isMaxCodePoints(30)),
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
          title: "carrier_text_param",
          description:
            "Hash containing carrier text, for use with physical bundles that support carrier text.",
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
      lookup_key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "A lookup key used to retrieve personalization designs dynamically from a static string. This may be up to 200 characters.",
        }).check(Schema.isMaxCodePoints(200)),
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
      name: Schema.optionalKey(
        Schema.String.annotate({ description: "Friendly display name." }).check(
          Schema.isMaxCodePoints(200),
        ),
      ),
      physical_bundle: Schema.String.annotate({
        description:
          "The physical bundle object belonging to this personalization design.",
      }).check(Schema.isMaxCodePoints(5000)),
      preferences: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            is_default: Schema.Boolean,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "preferences_param",
          description:
            "Information on whether this personalization design is used to create cards when one is not specified.",
        }),
      ),
      transfer_lookup_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to true, will atomically remove the lookup key from the existing personalization design, and assign it to this personalization design.",
        }),
      ),
    }),
  );
export type PostIssuingPersonalizationDesignsInput =
  typeof PostIssuingPersonalizationDesignsInput.Type;
export const GetIssuingPersonalizationDesignsPersonalizationDesignInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      personalization_design: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetIssuingPersonalizationDesignsPersonalizationDesignInput =
  typeof GetIssuingPersonalizationDesignsPersonalizationDesignInput.Type;
export const PostIssuingPersonalizationDesignsPersonalizationDesignInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      card_logo: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Literal("")]).annotate({
          description:
            "The file for the card logo, for use with physical bundles that support card logos. Must have a `purpose` value of `issuing_logo`.",
        }),
      ),
      carrier_text: Schema.optionalKey(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              footer_body: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                  Schema.Literal(""),
                ]),
              ),
              footer_title: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(30)),
                  Schema.Literal(""),
                ]),
              ),
              header_body: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(200)),
                  Schema.Literal(""),
                ]),
              ),
              header_title: Schema.optionalKey(
                Schema.Union([
                  Schema.String.check(Schema.isMaxCodePoints(30)),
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
          ).annotate({ title: "carrier_text_param" }),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Hash containing carrier text, for use with physical bundles that support carrier text.",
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
      lookup_key: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(200)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "A lookup key used to retrieve personalization designs dynamically from a static string. This may be up to 200 characters.",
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
      name: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(200)),
          Schema.Literal(""),
        ]).annotate({
          description:
            "Friendly display name. Providing an empty string will set the field to null.",
        }),
      ),
      physical_bundle: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The physical bundle object belonging to this personalization design.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      preferences: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            is_default: Schema.Boolean,
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "preferences_param",
          description:
            "Information on whether this personalization design is used to create cards when one is not specified.",
        }),
      ),
      transfer_lookup_key: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "If set to true, will atomically remove the lookup key from the existing personalization design, and assign it to this personalization design.",
        }),
      ),
      personalization_design: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostIssuingPersonalizationDesignsPersonalizationDesignInput =
  typeof PostIssuingPersonalizationDesignsPersonalizationDesignInput.Type;
export const GetIssuingPersonalizationDesignsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeissuing_personalization_design),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_21),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "IssuingPersonalizationDesignList", description: "" }),
  );
export type GetIssuingPersonalizationDesignsOutput =
  typeof GetIssuingPersonalizationDesignsOutput.Type;
export const PostIssuingPersonalizationDesignsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeissuing_personalization_design);
export type PostIssuingPersonalizationDesignsOutput =
  typeof PostIssuingPersonalizationDesignsOutput.Type;
export const GetIssuingPersonalizationDesignsPersonalizationDesignOutput =
  PostIssuingPersonalizationDesignsOutput;
export type GetIssuingPersonalizationDesignsPersonalizationDesignOutput =
  typeof GetIssuingPersonalizationDesignsPersonalizationDesignOutput.Type;
export const PostIssuingPersonalizationDesignsPersonalizationDesignOutput =
  PostIssuingPersonalizationDesignsOutput;
export type PostIssuingPersonalizationDesignsPersonalizationDesignOutput =
  typeof PostIssuingPersonalizationDesignsPersonalizationDesignOutput.Type;
export const GetIssuingPersonalizationDesignsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetIssuingPersonalizationDesignsError =
  typeof GetIssuingPersonalizationDesignsError.Type;
export const PostIssuingPersonalizationDesignsError =
  GetIssuingPersonalizationDesignsError;
export type PostIssuingPersonalizationDesignsError =
  typeof PostIssuingPersonalizationDesignsError.Type;
export const GetIssuingPersonalizationDesignsPersonalizationDesignError =
  GetIssuingPersonalizationDesignsError;
export type GetIssuingPersonalizationDesignsPersonalizationDesignError =
  typeof GetIssuingPersonalizationDesignsPersonalizationDesignError.Type;
export const PostIssuingPersonalizationDesignsPersonalizationDesignError =
  GetIssuingPersonalizationDesignsError;
export type PostIssuingPersonalizationDesignsPersonalizationDesignError =
  typeof PostIssuingPersonalizationDesignsPersonalizationDesignError.Type;

/**
 * The GetIssuingPersonalizationDesignsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetIssuingPersonalizationDesignsOperation: StripeOperation & {
  readonly input: typeof GetIssuingPersonalizationDesignsInput;
  readonly output: typeof GetIssuingPersonalizationDesignsOutput;
  readonly error: typeof GetIssuingPersonalizationDesignsError;
} = {
  name: "GetIssuingPersonalizationDesigns",
  method: "GET",
  path: "/v1/issuing/personalization_designs",
  pathParameters: [],
  queryParameters: [
    "ending_before",
    "expand",
    "limit",
    "lookup_keys",
    "preferences",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetIssuingPersonalizationDesignsInput,
  output: GetIssuingPersonalizationDesignsOutput,
  error: GetIssuingPersonalizationDesignsError,
};
/**
 * The PostIssuingPersonalizationDesignsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostIssuingPersonalizationDesignsOperation: StripeOperation & {
  readonly input: typeof PostIssuingPersonalizationDesignsInput;
  readonly output: typeof PostIssuingPersonalizationDesignsOutput;
  readonly error: typeof PostIssuingPersonalizationDesignsError;
} = {
  name: "PostIssuingPersonalizationDesigns",
  method: "POST",
  path: "/v1/issuing/personalization_designs",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostIssuingPersonalizationDesignsInput,
  output: PostIssuingPersonalizationDesignsOutput,
  error: PostIssuingPersonalizationDesignsError,
};
/**
 * The GetIssuingPersonalizationDesignsPersonalizationDesignOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetIssuingPersonalizationDesignsPersonalizationDesignOperation: StripeOperation & {
  readonly input: typeof GetIssuingPersonalizationDesignsPersonalizationDesignInput;
  readonly output: typeof GetIssuingPersonalizationDesignsPersonalizationDesignOutput;
  readonly error: typeof GetIssuingPersonalizationDesignsPersonalizationDesignError;
} = {
  name: "GetIssuingPersonalizationDesignsPersonalizationDesign",
  method: "GET",
  path: "/v1/issuing/personalization_designs/{personalization_design}",
  pathParameters: ["personalization_design"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetIssuingPersonalizationDesignsPersonalizationDesignInput,
  output: GetIssuingPersonalizationDesignsPersonalizationDesignOutput,
  error: GetIssuingPersonalizationDesignsPersonalizationDesignError,
};
/**
 * The PostIssuingPersonalizationDesignsPersonalizationDesignOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostIssuingPersonalizationDesignsPersonalizationDesignOperation: StripeOperation & {
  readonly input: typeof PostIssuingPersonalizationDesignsPersonalizationDesignInput;
  readonly output: typeof PostIssuingPersonalizationDesignsPersonalizationDesignOutput;
  readonly error: typeof PostIssuingPersonalizationDesignsPersonalizationDesignError;
} = {
  name: "PostIssuingPersonalizationDesignsPersonalizationDesign",
  method: "POST",
  path: "/v1/issuing/personalization_designs/{personalization_design}",
  pathParameters: ["personalization_design"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostIssuingPersonalizationDesignsPersonalizationDesignInput,
  output: PostIssuingPersonalizationDesignsPersonalizationDesignOutput,
  error: PostIssuingPersonalizationDesignsPersonalizationDesignError,
};
/**
 * The makeIssuingPersonalizationDesignsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeIssuingPersonalizationDesignsClient =
  /* @__PURE__ */ Effect.gen(function* () {
    const client = yield* StripeClient;
    /**
     * The GetIssuingPersonalizationDesigns function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetIssuingPersonalizationDesigns = Effect.fn(
      "issuingPersonalizationDesigns.GetIssuingPersonalizationDesigns",
    )(function* (input: GetIssuingPersonalizationDesignsInput) {
      const response: GetIssuingPersonalizationDesignsOutput =
        yield* client.invoke(GetIssuingPersonalizationDesignsOperation, input);
      return response;
    });
    /**
     * The PostIssuingPersonalizationDesigns function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostIssuingPersonalizationDesigns = Effect.fn(
      "issuingPersonalizationDesigns.PostIssuingPersonalizationDesigns",
    )(function* (input: PostIssuingPersonalizationDesignsInput) {
      const response: PostIssuingPersonalizationDesignsOutput =
        yield* client.invoke(PostIssuingPersonalizationDesignsOperation, input);
      return response;
    });
    /**
     * The GetIssuingPersonalizationDesignsPersonalizationDesign function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetIssuingPersonalizationDesignsPersonalizationDesign = Effect.fn(
      "issuingPersonalizationDesigns.GetIssuingPersonalizationDesignsPersonalizationDesign",
    )(function* (
      input: GetIssuingPersonalizationDesignsPersonalizationDesignInput,
    ) {
      const response: GetIssuingPersonalizationDesignsPersonalizationDesignOutput =
        yield* client.invoke(
          GetIssuingPersonalizationDesignsPersonalizationDesignOperation,
          input,
        );
      return response;
    });
    /**
     * The PostIssuingPersonalizationDesignsPersonalizationDesign function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostIssuingPersonalizationDesignsPersonalizationDesign = Effect.fn(
      "issuingPersonalizationDesigns.PostIssuingPersonalizationDesignsPersonalizationDesign",
    )(function* (
      input: PostIssuingPersonalizationDesignsPersonalizationDesignInput,
    ) {
      const response: PostIssuingPersonalizationDesignsPersonalizationDesignOutput =
        yield* client.invoke(
          PostIssuingPersonalizationDesignsPersonalizationDesignOperation,
          input,
        );
      return response;
    });
    return {
      GetIssuingPersonalizationDesigns,
      PostIssuingPersonalizationDesigns,
      GetIssuingPersonalizationDesignsPersonalizationDesign,
      PostIssuingPersonalizationDesignsPersonalizationDesign,
    };
  });
