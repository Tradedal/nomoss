// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_core_claimable_sandbox } from "./models/v2Accounts.js";
import {
  Stripev2_error,
  Stripev2_error_claimable_sandbox_account_not_configured,
  Stripev2_error_claimable_sandbox_app_public_version_missing,
  Stripev2_error_claimable_sandbox_app_test_version_missing,
  Stripev2_error_claimable_sandbox_app_testing_channel_install_limit_exceeded,
  Stripev2_error_claimable_sandbox_cannot_renew_link,
  Stripev2_error_claimable_sandbox_creation_rate_limit_exceeded,
  Stripev2_error_claimable_sandbox_monthly_quota_exceeded,
  Stripev2_error_claimable_sandbox_testing_creation_rate_limit_exceeded,
  Stripev2_error_idempotency_error,
  Stripev2_error_not_found,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostV2CoreClaimableSandboxesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      channel: Schema.optionalKey(
        Schema.Union([
          Schema.Literal("public"),
          Schema.Literal("testing"),
        ]).annotate({
          description:
            "The distribution channel used to pre-install your Stripe App on the claimable sandbox.\nUse `testing` to install your app's external test version or `public` to install its published version.\nThis field defaults to `public` if omitted.",
        }),
      ),
      enable_mcp_access: Schema.Boolean.annotate({
        description:
          "If true, returns a key that can be used with [Stripe's MCP server](https://docs.stripe.com/mcp).",
      }),
      onboarding_link_details: Schema.StructWithRest(
        Schema.Struct({
          refresh_url: Schema.String.annotate({
            description:
              "The URL the user will be redirected to if the onboarding link is expired or invalid.\nThe URL specified should attempt to generate a new onboarding link,\nand re-direct the user to this new onboarding link so that they can proceed with the onboarding flow.",
          }),
          return_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL offered to the user as a way back to your app after they claim the sandbox.",
            }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({ description: "Details about the onboarding link." }),
      prefill: Schema.StructWithRest(
        Schema.Struct({
          country: Schema.String.annotate({
            description:
              "Country in which the account holder resides, or in which the business is legally established.\nUse two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).",
          }),
          email: Schema.String.annotate({
            description:
              "Email address of the user who will claim the sandbox.\nStripe sends this address an invitation to claim the sandbox and a reminder before the unclaimed sandbox expires.",
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: "Name for the sandbox." }),
          ),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        description:
          "Values that are prefilled when a user claims the sandbox. When a user claims the sandbox, they will be able to update these values.",
      }),
    }),
  );
export type PostV2CoreClaimableSandboxesInput =
  typeof PostV2CoreClaimableSandboxesInput.Type;
export const GetV2CoreClaimableSandboxesIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
      include: Schema.optionalKey(
        Schema.Array(Schema.Literal("sandbox_details.api_keys")),
      ),
    }),
  );
export type GetV2CoreClaimableSandboxesIdInput =
  typeof GetV2CoreClaimableSandboxesIdInput.Type;
export const PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      onboarding_link_details: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            refresh_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The URL the user will be redirected to if the onboarding link is expired or invalid.\nIf omitted, the existing refresh URL is retained.\nThe URL should generate a new onboarding link and redirect the user to it.",
              }),
            ),
            return_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The URL offered to the user as a way back to your app after they claim the sandbox.\nIf omitted, the existing return URL is retained. Set to null to clear it.",
              }),
            ),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          description:
            "Details about the onboarding link. If omitted, existing details are reused.\nOmitted URL fields retain their existing values.",
        }),
      ),
      id: Schema.String,
    }),
  );
export type PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput =
  typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput.Type;
export const GetV2CoreClaimableSandboxesIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripev2_error_not_found, Stripev2_error], {
      mode: "oneOf",
    }),
  );
export type GetV2CoreClaimableSandboxesIdError =
  typeof GetV2CoreClaimableSandboxesIdError.Type;
export const PostV2CoreClaimableSandboxesOutput =
  /* @__PURE__ */ initializeSchema(() => Stripev2_core_claimable_sandbox);
export type PostV2CoreClaimableSandboxesOutput =
  typeof PostV2CoreClaimableSandboxesOutput.Type;
export const GetV2CoreClaimableSandboxesIdOutput =
  PostV2CoreClaimableSandboxesOutput;
export type GetV2CoreClaimableSandboxesIdOutput =
  typeof GetV2CoreClaimableSandboxesIdOutput.Type;
export const PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput =
  PostV2CoreClaimableSandboxesOutput;
export type PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput =
  typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput.Type;
export const PostV2CoreClaimableSandboxesError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_claimable_sandbox_account_not_configured,
        Stripev2_error_claimable_sandbox_app_public_version_missing,
        Stripev2_error_claimable_sandbox_app_test_version_missing,
        Stripev2_error_claimable_sandbox_app_testing_channel_install_limit_exceeded,
        Stripev2_error_claimable_sandbox_creation_rate_limit_exceeded,
        Stripev2_error_claimable_sandbox_monthly_quota_exceeded,
        Stripev2_error_claimable_sandbox_testing_creation_rate_limit_exceeded,
        Stripev2_error_idempotency_error,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreClaimableSandboxesError =
  typeof PostV2CoreClaimableSandboxesError.Type;
export const PostV2CoreClaimableSandboxesIdRenewOnboardingLinkError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [Stripev2_error_claimable_sandbox_cannot_renew_link, Stripev2_error],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2CoreClaimableSandboxesIdRenewOnboardingLinkError =
  typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkError.Type;

/**
 * The PostV2CoreClaimableSandboxesOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreClaimableSandboxesOperation: StripeOperation & {
  readonly input: typeof PostV2CoreClaimableSandboxesInput;
  readonly output: typeof PostV2CoreClaimableSandboxesOutput;
  readonly error: typeof PostV2CoreClaimableSandboxesError;
} = {
  name: "PostV2CoreClaimableSandboxes",
  method: "POST",
  path: "/v2/core/claimable_sandboxes",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreClaimableSandboxesInput,
  output: PostV2CoreClaimableSandboxesOutput,
  error: PostV2CoreClaimableSandboxesError,
};
/**
 * The GetV2CoreClaimableSandboxesIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2CoreClaimableSandboxesIdOperation: StripeOperation & {
  readonly input: typeof GetV2CoreClaimableSandboxesIdInput;
  readonly output: typeof GetV2CoreClaimableSandboxesIdOutput;
  readonly error: typeof GetV2CoreClaimableSandboxesIdError;
} = {
  name: "GetV2CoreClaimableSandboxesId",
  method: "GET",
  path: "/v2/core/claimable_sandboxes/{id}",
  pathParameters: ["id"],
  queryParameters: ["include"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2CoreClaimableSandboxesIdInput,
  output: GetV2CoreClaimableSandboxesIdOutput,
  error: GetV2CoreClaimableSandboxesIdError,
};
/**
 * The PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOperation: StripeOperation & {
  readonly input: typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput;
  readonly output: typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput;
  readonly error: typeof PostV2CoreClaimableSandboxesIdRenewOnboardingLinkError;
} = {
  name: "PostV2CoreClaimableSandboxesIdRenewOnboardingLink",
  method: "POST",
  path: "/v2/core/claimable_sandboxes/{id}/renew_onboarding_link",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput,
  output: PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput,
  error: PostV2CoreClaimableSandboxesIdRenewOnboardingLinkError,
};
/**
 * The makeCoreClaimableSandboxesClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeCoreClaimableSandboxesClient = /* @__PURE__ */ Effect.gen(
  function* () {
    const client = yield* StripeClient;
    /**
     * The PostV2CoreClaimableSandboxes function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2CoreClaimableSandboxes = Effect.fn(
      "coreClaimableSandboxes.PostV2CoreClaimableSandboxes",
    )(function* (input: PostV2CoreClaimableSandboxesInput) {
      const response: PostV2CoreClaimableSandboxesOutput = yield* client.invoke(
        PostV2CoreClaimableSandboxesOperation,
        input,
      );
      return response;
    });
    /**
     * The GetV2CoreClaimableSandboxesId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2CoreClaimableSandboxesId = Effect.fn(
      "coreClaimableSandboxes.GetV2CoreClaimableSandboxesId",
    )(function* (input: GetV2CoreClaimableSandboxesIdInput) {
      const response: GetV2CoreClaimableSandboxesIdOutput =
        yield* client.invoke(GetV2CoreClaimableSandboxesIdOperation, input);
      return response;
    });
    /**
     * The PostV2CoreClaimableSandboxesIdRenewOnboardingLink function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2CoreClaimableSandboxesIdRenewOnboardingLink = Effect.fn(
      "coreClaimableSandboxes.PostV2CoreClaimableSandboxesIdRenewOnboardingLink",
    )(function* (
      input: PostV2CoreClaimableSandboxesIdRenewOnboardingLinkInput,
    ) {
      const response: PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOutput =
        yield* client.invoke(
          PostV2CoreClaimableSandboxesIdRenewOnboardingLinkOperation,
          input,
        );
      return response;
    });
    return {
      PostV2CoreClaimableSandboxes,
      GetV2CoreClaimableSandboxesId,
      PostV2CoreClaimableSandboxesIdRenewOnboardingLink,
    };
  },
);
