// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripedeleted_terminal_device_deploy_group,
  Stripeerror,
  Stripeterminal_device_deploy_group,
} from "./models/common.js";
import { schemaPattern_49 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTerminalDeviceDeployGroupsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_type: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("stripe_s700"),
          Schema.Literal("stripe_s700_devkit"),
          Schema.Literal("stripe_s710"),
          Schema.Literal("stripe_s710_devkit"),
          Schema.Literal("stripe_t600"),
          Schema.Literal("stripe_t600_devkit"),
          Schema.Literal("verifone_ux700"),
          Schema.Literal("verifone_ux700_devkit"),
          Schema.Literal("verifone_v660p"),
          Schema.Literal("verifone_v660p_devkit"),
        ]),
      ),
      ending_before: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      is_default: Schema.optionalKey(Schema.Boolean),
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      starting_after: Schema.optionalKey(
        Schema.String.check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type GetTerminalDeviceDeployGroupsInput =
  typeof GetTerminalDeviceDeployGroupsInput.Type;
export const PostTerminalDeviceDeployGroupsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      compatible_device_types: Schema.Array(
        Schema.Union([
          Schema.Literal("stripe_s700"),
          Schema.Literal("stripe_s700_devkit"),
          Schema.Literal("stripe_s710"),
          Schema.Literal("stripe_s710_devkit"),
          Schema.Literal("stripe_t600"),
          Schema.Literal("stripe_t600_devkit"),
          Schema.Literal("verifone_ux700"),
          Schema.Literal("verifone_ux700_devkit"),
          Schema.Literal("verifone_v660p"),
          Schema.Literal("verifone_v660p_devkit"),
        ]),
      ).annotate({
        description:
          "List of compatible device types for this device deploy group.",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      is_default: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether or not this is the default device deploy group.",
        }),
      ),
      name: Schema.String.annotate({
        description: "Name of the device deploy group.",
      }).check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeviceDeployGroupsInput =
  typeof PostTerminalDeviceDeployGroupsInput.Type;
export const GetTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_deploy_group: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupInput.Type;
export const PostTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      compatible_device_types: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("stripe_s700"),
            Schema.Literal("stripe_s700_devkit"),
            Schema.Literal("stripe_s710"),
            Schema.Literal("stripe_s710_devkit"),
            Schema.Literal("stripe_t600"),
            Schema.Literal("stripe_t600_devkit"),
            Schema.Literal("verifone_ux700"),
            Schema.Literal("verifone_ux700_devkit"),
            Schema.Literal("verifone_v660p"),
            Schema.Literal("verifone_v660p_devkit"),
          ]),
        ).annotate({
          description:
            "List of compatible device types for this device deploy group.",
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
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: "Name of the device deploy group.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
      device_deploy_group: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupInput.Type;
export const DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      device_deploy_group: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput =
  typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput.Type;
export const DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  /* @__PURE__ */ initializeSchema(
    () => Stripedeleted_terminal_device_deploy_group,
  );
export type DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput.Type;
export const GetTerminalDeviceDeployGroupsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeterminal_device_deploy_group),
        has_more: Schema.Boolean.annotate({
          description:
            "True if this list has another page of items after this one that can be fetched.",
        }),
        next_page_token: Schema.optionalKey(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ),
        object: Schema.Literal("list").annotate({
          description:
            "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
        }),
        url: Schema.String.annotate({
          description: "The URL where this list can be accessed.",
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_49),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({
      title: "TerminalDeviceDeployGroupDeviceDeployGroupList",
      description: "",
    }),
  );
export type GetTerminalDeviceDeployGroupsOutput =
  typeof GetTerminalDeviceDeployGroupsOutput.Type;
export const PostTerminalDeviceDeployGroupsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripeterminal_device_deploy_group);
export type PostTerminalDeviceDeployGroupsOutput =
  typeof PostTerminalDeviceDeployGroupsOutput.Type;
export const GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  PostTerminalDeviceDeployGroupsOutput;
export type GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput.Type;
export const PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  PostTerminalDeviceDeployGroupsOutput;
export type PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
  typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput.Type;
export const GetTerminalDeviceDeployGroupsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type GetTerminalDeviceDeployGroupsError =
  typeof GetTerminalDeviceDeployGroupsError.Type;
export const PostTerminalDeviceDeployGroupsError =
  GetTerminalDeviceDeployGroupsError;
export type PostTerminalDeviceDeployGroupsError =
  typeof PostTerminalDeviceDeployGroupsError.Type;
export const GetTerminalDeviceDeployGroupsDeviceDeployGroupError =
  GetTerminalDeviceDeployGroupsError;
export type GetTerminalDeviceDeployGroupsDeviceDeployGroupError =
  typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupError.Type;
export const PostTerminalDeviceDeployGroupsDeviceDeployGroupError =
  GetTerminalDeviceDeployGroupsError;
export type PostTerminalDeviceDeployGroupsDeviceDeployGroupError =
  typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupError.Type;
export const DeleteTerminalDeviceDeployGroupsDeviceDeployGroupError =
  GetTerminalDeviceDeployGroupsError;
export type DeleteTerminalDeviceDeployGroupsDeviceDeployGroupError =
  typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupError.Type;

/**
 * The GetTerminalDeviceDeployGroupsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceDeployGroupsOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceDeployGroupsInput;
  readonly output: typeof GetTerminalDeviceDeployGroupsOutput;
  readonly error: typeof GetTerminalDeviceDeployGroupsError;
} = {
  name: "GetTerminalDeviceDeployGroups",
  method: "GET",
  path: "/v1/terminal/device_deploy_groups",
  pathParameters: [],
  queryParameters: [
    "device_type",
    "ending_before",
    "expand",
    "is_default",
    "limit",
    "starting_after",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceDeployGroupsInput,
  output: GetTerminalDeviceDeployGroupsOutput,
  error: GetTerminalDeviceDeployGroupsError,
};
/**
 * The PostTerminalDeviceDeployGroupsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceDeployGroupsOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceDeployGroupsInput;
  readonly output: typeof PostTerminalDeviceDeployGroupsOutput;
  readonly error: typeof PostTerminalDeviceDeployGroupsError;
} = {
  name: "PostTerminalDeviceDeployGroups",
  method: "POST",
  path: "/v1/terminal/device_deploy_groups",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceDeployGroupsInput,
  output: PostTerminalDeviceDeployGroupsOutput,
  error: PostTerminalDeviceDeployGroupsError,
};
/**
 * The GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupInput;
  readonly output: typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput;
  readonly error: typeof GetTerminalDeviceDeployGroupsDeviceDeployGroupError;
} = {
  name: "GetTerminalDeviceDeployGroupsDeviceDeployGroup",
  method: "GET",
  path: "/v1/terminal/device_deploy_groups/{device_deploy_group}",
  pathParameters: ["device_deploy_group"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeviceDeployGroupsDeviceDeployGroupInput,
  output: GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput,
  error: GetTerminalDeviceDeployGroupsDeviceDeployGroupError,
};
/**
 * The PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupInput;
  readonly output: typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput;
  readonly error: typeof PostTerminalDeviceDeployGroupsDeviceDeployGroupError;
} = {
  name: "PostTerminalDeviceDeployGroupsDeviceDeployGroup",
  method: "POST",
  path: "/v1/terminal/device_deploy_groups/{device_deploy_group}",
  pathParameters: ["device_deploy_group"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeviceDeployGroupsDeviceDeployGroupInput,
  output: PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput,
  error: PostTerminalDeviceDeployGroupsDeviceDeployGroupError,
};
/**
 * The DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOperation: StripeOperation & {
  readonly input: typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput;
  readonly output: typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput;
  readonly error: typeof DeleteTerminalDeviceDeployGroupsDeviceDeployGroupError;
} = {
  name: "DeleteTerminalDeviceDeployGroupsDeviceDeployGroup",
  method: "DELETE",
  path: "/v1/terminal/device_deploy_groups/{device_deploy_group}",
  pathParameters: ["device_deploy_group"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput,
  output: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput,
  error: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupError,
};
/**
 * The makeTerminalDeviceDeployGroupsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTerminalDeviceDeployGroupsClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTerminalDeviceDeployGroups function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceDeployGroups = Effect.fn(
      "terminalDeviceDeployGroups.GetTerminalDeviceDeployGroups",
    )(function* (input: GetTerminalDeviceDeployGroupsInput) {
      const response: GetTerminalDeviceDeployGroupsOutput =
        yield* client.invoke(GetTerminalDeviceDeployGroupsOperation, input);
      return response;
    });
    /**
     * The PostTerminalDeviceDeployGroups function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceDeployGroups = Effect.fn(
      "terminalDeviceDeployGroups.PostTerminalDeviceDeployGroups",
    )(function* (input: PostTerminalDeviceDeployGroupsInput) {
      const response: PostTerminalDeviceDeployGroupsOutput =
        yield* client.invoke(PostTerminalDeviceDeployGroupsOperation, input);
      return response;
    });
    /**
     * The GetTerminalDeviceDeployGroupsDeviceDeployGroup function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeviceDeployGroupsDeviceDeployGroup = Effect.fn(
      "terminalDeviceDeployGroups.GetTerminalDeviceDeployGroupsDeviceDeployGroup",
    )(function* (input: GetTerminalDeviceDeployGroupsDeviceDeployGroupInput) {
      const response: GetTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
        yield* client.invoke(
          GetTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeviceDeployGroupsDeviceDeployGroup function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeviceDeployGroupsDeviceDeployGroup = Effect.fn(
      "terminalDeviceDeployGroups.PostTerminalDeviceDeployGroupsDeviceDeployGroup",
    )(function* (input: PostTerminalDeviceDeployGroupsDeviceDeployGroupInput) {
      const response: PostTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
        yield* client.invoke(
          PostTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
          input,
        );
      return response;
    });
    /**
     * The DeleteTerminalDeviceDeployGroupsDeviceDeployGroup function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const DeleteTerminalDeviceDeployGroupsDeviceDeployGroup = Effect.fn(
      "terminalDeviceDeployGroups.DeleteTerminalDeviceDeployGroupsDeviceDeployGroup",
    )(function* (
      input: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupInput,
    ) {
      const response: DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOutput =
        yield* client.invoke(
          DeleteTerminalDeviceDeployGroupsDeviceDeployGroupOperation,
          input,
        );
      return response;
    });
    return {
      GetTerminalDeviceDeployGroups,
      PostTerminalDeviceDeployGroups,
      GetTerminalDeviceDeployGroupsDeviceDeployGroup,
      PostTerminalDeviceDeployGroupsDeviceDeployGroup,
      DeleteTerminalDeviceDeployGroupsDeviceDeployGroup,
    };
  },
);
