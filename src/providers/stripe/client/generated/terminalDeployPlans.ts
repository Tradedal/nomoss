// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripeerror, Stripeterminal_deploy_plan } from "./models/common.js";
import { schemaPattern_46 } from "./schemaPatterns.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const GetTerminalDeployPlansInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      device_deploy_group: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("active"),
            Schema.Literal("canceled"),
            Schema.Literal("completed"),
            Schema.Literal("paused"),
            Schema.Literal("submitted"),
          ]),
        ),
      ),
    }),
);
export type GetTerminalDeployPlansInput =
  typeof GetTerminalDeployPlansInput.Type;
export const PostTerminalDeployPlansInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Detailed explanation about changes introduced in the deploy plan",
        }).check(Schema.isMaxCodePoints(1000)),
      ),
      device_asset_versions_to_install: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of IDs of DeviceAssetVersion objects to install.",
        }),
      ),
      device_assets_to_uninstall: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "A list of IDs of DeviceAsset objects to uninstall. Any version of this asset will be uninstalled.",
        }),
      ),
      device_deploy_group: Schema.String.annotate({
        description: "The ID of DeviceDeployGroup to deploy asset versions to",
      }).check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      mandatory_update_configuration: Schema.StructWithRest(
        Schema.Struct({
          deferred: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                mandatory_at: Schema.Number.annotate({
                  format: "unix-time",
                }).check(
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
            ).annotate({ title: "deferred_param" }),
          ),
          immediate: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "empty_param_struct" }),
          ),
          never: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ).annotate({ title: "empty_param_struct" }),
          ),
          type: Schema.Union([
            Schema.Literal("deferred"),
            Schema.Literal("immediate"),
            Schema.Literal("never"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "mandatory_update_configuration_v2_param",
        description:
          "An object representing when updates should be enforced. Set `type` to `immediate`, `deferred`, or `never`.",
      }),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Brief explanation about changes introduced in the deploy plan",
        }).check(Schema.isMaxCodePoints(1000)),
      ),
      preferred_device_assets: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            android_apk: Schema.StructWithRest(
              Schema.Struct({
                default_launch_app: Schema.optionalKey(Schema.String),
              }),
              [
                Schema.Record(
                  Schema.String,
                  Schema.Json.annotate({ expected: "JSON value" }),
                ),
              ],
            ).annotate({ title: "android_apk_param" }),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "preferred_device_assets_v2_param",
          description: "Preferred device assets to use for the deployment",
        }),
      ),
      rollout_percentages: Schema.optionalKey(
        Schema.Array(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ).annotate({
          description:
            "Percentages that deploy plan should go through during rollout",
        }),
      ),
    }),
);
export type PostTerminalDeployPlansInput =
  typeof PostTerminalDeployPlansInput.Type;
export const GetTerminalDeployPlansDeployPlanInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deploy_plan: Schema.String.check(Schema.isMaxCodePoints(5000)),
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
    }),
  );
export type GetTerminalDeployPlansDeployPlanInput =
  typeof GetTerminalDeployPlansDeployPlanInput.Type;
export const PostTerminalDeployPlansDeployPlanActivateInput =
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
      deploy_plan: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeployPlansDeployPlanActivateInput =
  typeof PostTerminalDeployPlansDeployPlanActivateInput.Type;
export const PostTerminalDeployPlansDeployPlanAdvanceInput =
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
      target_rollout_percentage: Schema.Number.annotate({
        description:
          "Rollout percentage to which the deploy plan should advance.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
      deploy_plan: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type PostTerminalDeployPlansDeployPlanAdvanceInput =
  typeof PostTerminalDeployPlansDeployPlanAdvanceInput.Type;
export const PostTerminalDeployPlansDeployPlanPauseInput =
  PostTerminalDeployPlansDeployPlanActivateInput;
export type PostTerminalDeployPlansDeployPlanPauseInput =
  typeof PostTerminalDeployPlansDeployPlanPauseInput.Type;
export const GetTerminalDeployPlansOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(Stripeterminal_deploy_plan),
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
        }).check(Schema.isMaxCodePoints(5000), schemaPattern_46),
      }),
      [
        Schema.Record(
          Schema.String,
          Schema.Json.annotate({ expected: "JSON value" }),
        ),
      ],
    ).annotate({ title: "TerminalDeployPlanDeployPlanList", description: "" }),
);
export type GetTerminalDeployPlansOutput =
  typeof GetTerminalDeployPlansOutput.Type;
export const PostTerminalDeployPlansOutput = /* @__PURE__ */ initializeSchema(
  () => Stripeterminal_deploy_plan,
);
export type PostTerminalDeployPlansOutput =
  typeof PostTerminalDeployPlansOutput.Type;
export const GetTerminalDeployPlansDeployPlanOutput =
  PostTerminalDeployPlansOutput;
export type GetTerminalDeployPlansDeployPlanOutput =
  typeof GetTerminalDeployPlansDeployPlanOutput.Type;
export const PostTerminalDeployPlansDeployPlanActivateOutput =
  PostTerminalDeployPlansOutput;
export type PostTerminalDeployPlansDeployPlanActivateOutput =
  typeof PostTerminalDeployPlansDeployPlanActivateOutput.Type;
export const PostTerminalDeployPlansDeployPlanAdvanceOutput =
  PostTerminalDeployPlansOutput;
export type PostTerminalDeployPlansDeployPlanAdvanceOutput =
  typeof PostTerminalDeployPlansDeployPlanAdvanceOutput.Type;
export const PostTerminalDeployPlansDeployPlanPauseOutput =
  PostTerminalDeployPlansOutput;
export type PostTerminalDeployPlansDeployPlanPauseOutput =
  typeof PostTerminalDeployPlansDeployPlanPauseOutput.Type;
export const GetTerminalDeployPlansError = /* @__PURE__ */ initializeSchema(
  () => Stripeerror,
);
export type GetTerminalDeployPlansError =
  typeof GetTerminalDeployPlansError.Type;
export const PostTerminalDeployPlansError = GetTerminalDeployPlansError;
export type PostTerminalDeployPlansError =
  typeof PostTerminalDeployPlansError.Type;
export const GetTerminalDeployPlansDeployPlanError =
  GetTerminalDeployPlansError;
export type GetTerminalDeployPlansDeployPlanError =
  typeof GetTerminalDeployPlansDeployPlanError.Type;
export const PostTerminalDeployPlansDeployPlanActivateError =
  GetTerminalDeployPlansError;
export type PostTerminalDeployPlansDeployPlanActivateError =
  typeof PostTerminalDeployPlansDeployPlanActivateError.Type;
export const PostTerminalDeployPlansDeployPlanAdvanceError =
  GetTerminalDeployPlansError;
export type PostTerminalDeployPlansDeployPlanAdvanceError =
  typeof PostTerminalDeployPlansDeployPlanAdvanceError.Type;
export const PostTerminalDeployPlansDeployPlanPauseError =
  GetTerminalDeployPlansError;
export type PostTerminalDeployPlansDeployPlanPauseError =
  typeof PostTerminalDeployPlansDeployPlanPauseError.Type;

/**
 * The GetTerminalDeployPlansOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeployPlansOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeployPlansInput;
  readonly output: typeof GetTerminalDeployPlansOutput;
  readonly error: typeof GetTerminalDeployPlansError;
} = {
  name: "GetTerminalDeployPlans",
  method: "GET",
  path: "/v1/terminal/deploy_plans",
  pathParameters: [],
  queryParameters: [
    "device_deploy_group",
    "ending_before",
    "expand",
    "limit",
    "starting_after",
    "status",
  ],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeployPlansInput,
  output: GetTerminalDeployPlansOutput,
  error: GetTerminalDeployPlansError,
};
/**
 * The PostTerminalDeployPlansOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeployPlansOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeployPlansInput;
  readonly output: typeof PostTerminalDeployPlansOutput;
  readonly error: typeof PostTerminalDeployPlansError;
} = {
  name: "PostTerminalDeployPlans",
  method: "POST",
  path: "/v1/terminal/deploy_plans",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeployPlansInput,
  output: PostTerminalDeployPlansOutput,
  error: PostTerminalDeployPlansError,
};
/**
 * The GetTerminalDeployPlansDeployPlanOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetTerminalDeployPlansDeployPlanOperation: StripeOperation & {
  readonly input: typeof GetTerminalDeployPlansDeployPlanInput;
  readonly output: typeof GetTerminalDeployPlansDeployPlanOutput;
  readonly error: typeof GetTerminalDeployPlansDeployPlanError;
} = {
  name: "GetTerminalDeployPlansDeployPlan",
  method: "GET",
  path: "/v1/terminal/deploy_plans/{deploy_plan}",
  pathParameters: ["deploy_plan"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetTerminalDeployPlansDeployPlanInput,
  output: GetTerminalDeployPlansDeployPlanOutput,
  error: GetTerminalDeployPlansDeployPlanError,
};
/**
 * The PostTerminalDeployPlansDeployPlanActivateOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeployPlansDeployPlanActivateOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeployPlansDeployPlanActivateInput;
  readonly output: typeof PostTerminalDeployPlansDeployPlanActivateOutput;
  readonly error: typeof PostTerminalDeployPlansDeployPlanActivateError;
} = {
  name: "PostTerminalDeployPlansDeployPlanActivate",
  method: "POST",
  path: "/v1/terminal/deploy_plans/{deploy_plan}/activate",
  pathParameters: ["deploy_plan"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeployPlansDeployPlanActivateInput,
  output: PostTerminalDeployPlansDeployPlanActivateOutput,
  error: PostTerminalDeployPlansDeployPlanActivateError,
};
/**
 * The PostTerminalDeployPlansDeployPlanAdvanceOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeployPlansDeployPlanAdvanceOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeployPlansDeployPlanAdvanceInput;
  readonly output: typeof PostTerminalDeployPlansDeployPlanAdvanceOutput;
  readonly error: typeof PostTerminalDeployPlansDeployPlanAdvanceError;
} = {
  name: "PostTerminalDeployPlansDeployPlanAdvance",
  method: "POST",
  path: "/v1/terminal/deploy_plans/{deploy_plan}/advance",
  pathParameters: ["deploy_plan"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeployPlansDeployPlanAdvanceInput,
  output: PostTerminalDeployPlansDeployPlanAdvanceOutput,
  error: PostTerminalDeployPlansDeployPlanAdvanceError,
};
/**
 * The PostTerminalDeployPlansDeployPlanPauseOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostTerminalDeployPlansDeployPlanPauseOperation: StripeOperation & {
  readonly input: typeof PostTerminalDeployPlansDeployPlanPauseInput;
  readonly output: typeof PostTerminalDeployPlansDeployPlanPauseOutput;
  readonly error: typeof PostTerminalDeployPlansDeployPlanPauseError;
} = {
  name: "PostTerminalDeployPlansDeployPlanPause",
  method: "POST",
  path: "/v1/terminal/deploy_plans/{deploy_plan}/pause",
  pathParameters: ["deploy_plan"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostTerminalDeployPlansDeployPlanPauseInput,
  output: PostTerminalDeployPlansDeployPlanPauseOutput,
  error: PostTerminalDeployPlansDeployPlanPauseError,
};
/**
 * The makeTerminalDeployPlansClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeTerminalDeployPlansClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The GetTerminalDeployPlans function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeployPlans = Effect.fn(
      "terminalDeployPlans.GetTerminalDeployPlans",
    )(function* (input: GetTerminalDeployPlansInput) {
      const response: GetTerminalDeployPlansOutput = yield* client.invoke(
        GetTerminalDeployPlansOperation,
        input,
      );
      return response;
    });
    /**
     * The PostTerminalDeployPlans function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeployPlans = Effect.fn(
      "terminalDeployPlans.PostTerminalDeployPlans",
    )(function* (input: PostTerminalDeployPlansInput) {
      const response: PostTerminalDeployPlansOutput = yield* client.invoke(
        PostTerminalDeployPlansOperation,
        input,
      );
      return response;
    });
    /**
     * The GetTerminalDeployPlansDeployPlan function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetTerminalDeployPlansDeployPlan = Effect.fn(
      "terminalDeployPlans.GetTerminalDeployPlansDeployPlan",
    )(function* (input: GetTerminalDeployPlansDeployPlanInput) {
      const response: GetTerminalDeployPlansDeployPlanOutput =
        yield* client.invoke(GetTerminalDeployPlansDeployPlanOperation, input);
      return response;
    });
    /**
     * The PostTerminalDeployPlansDeployPlanActivate function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeployPlansDeployPlanActivate = Effect.fn(
      "terminalDeployPlans.PostTerminalDeployPlansDeployPlanActivate",
    )(function* (input: PostTerminalDeployPlansDeployPlanActivateInput) {
      const response: PostTerminalDeployPlansDeployPlanActivateOutput =
        yield* client.invoke(
          PostTerminalDeployPlansDeployPlanActivateOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeployPlansDeployPlanAdvance function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeployPlansDeployPlanAdvance = Effect.fn(
      "terminalDeployPlans.PostTerminalDeployPlansDeployPlanAdvance",
    )(function* (input: PostTerminalDeployPlansDeployPlanAdvanceInput) {
      const response: PostTerminalDeployPlansDeployPlanAdvanceOutput =
        yield* client.invoke(
          PostTerminalDeployPlansDeployPlanAdvanceOperation,
          input,
        );
      return response;
    });
    /**
     * The PostTerminalDeployPlansDeployPlanPause function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostTerminalDeployPlansDeployPlanPause = Effect.fn(
      "terminalDeployPlans.PostTerminalDeployPlansDeployPlanPause",
    )(function* (input: PostTerminalDeployPlansDeployPlanPauseInput) {
      const response: PostTerminalDeployPlansDeployPlanPauseOutput =
        yield* client.invoke(
          PostTerminalDeployPlansDeployPlanPauseOperation,
          input,
        );
      return response;
    });
    return {
      GetTerminalDeployPlans,
      PostTerminalDeployPlans,
      GetTerminalDeployPlansDeployPlan,
      PostTerminalDeployPlansDeployPlanActivate,
      PostTerminalDeployPlansDeployPlanAdvance,
      PostTerminalDeployPlansDeployPlanPause,
    };
  },
);
