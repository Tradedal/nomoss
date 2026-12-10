// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import { Stripev2_money_management_recipient_verification } from "./models/common.js";
import {
  Stripev2_error,
  Stripev2_error_idempotency_error,
  Stripev2_error_not_found,
  Stripev2_error_recipient_verification_account_not_configured_as_recipient,
  Stripev2_error_recipient_verification_invalid_payout_method_country,
  Stripev2_error_recipient_verification_invalid_payout_method_currency,
  Stripev2_error_recipient_verification_not_acknowledgable,
  Stripev2_error_recipient_verification_not_supported,
  Stripev2_error_recipient_verification_payout_method_not_found,
  Stripev2_error_recipient_verification_recipient_not_found,
} from "./models/v2Errors.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostV2MoneyManagementRecipientVerificationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      payout_method: Schema.String.annotate({
        description: "ID of the payout method.",
      }),
      recipient: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "ID of the recipient account. Required if the recipient is different from the sender. Omit for payouts to your own account.",
        }),
      ),
    }),
  );
export type PostV2MoneyManagementRecipientVerificationsInput =
  typeof PostV2MoneyManagementRecipientVerificationsInput.Type;
export const GetV2MoneyManagementRecipientVerificationsIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.String,
    }),
  );
export type GetV2MoneyManagementRecipientVerificationsIdInput =
  typeof GetV2MoneyManagementRecipientVerificationsIdInput.Type;
export const PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput =
  GetV2MoneyManagementRecipientVerificationsIdInput;
export type PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput =
  typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput.Type;
export const GetV2MoneyManagementRecipientVerificationsIdError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Stripev2_error_not_found, Stripev2_error], {
      mode: "oneOf",
    }),
  );
export type GetV2MoneyManagementRecipientVerificationsIdError =
  typeof GetV2MoneyManagementRecipientVerificationsIdError.Type;
export const PostV2MoneyManagementRecipientVerificationsOutput =
  /* @__PURE__ */ initializeSchema(
    () => Stripev2_money_management_recipient_verification,
  );
export type PostV2MoneyManagementRecipientVerificationsOutput =
  typeof PostV2MoneyManagementRecipientVerificationsOutput.Type;
export const GetV2MoneyManagementRecipientVerificationsIdOutput =
  PostV2MoneyManagementRecipientVerificationsOutput;
export type GetV2MoneyManagementRecipientVerificationsIdOutput =
  typeof GetV2MoneyManagementRecipientVerificationsIdOutput.Type;
export const PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput =
  PostV2MoneyManagementRecipientVerificationsOutput;
export type PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput =
  typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput.Type;
export const PostV2MoneyManagementRecipientVerificationsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_idempotency_error,
        Stripev2_error_recipient_verification_account_not_configured_as_recipient,
        Stripev2_error_recipient_verification_invalid_payout_method_country,
        Stripev2_error_recipient_verification_invalid_payout_method_currency,
        Stripev2_error_recipient_verification_not_supported,
        Stripev2_error_recipient_verification_payout_method_not_found,
        Stripev2_error_recipient_verification_recipient_not_found,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2MoneyManagementRecipientVerificationsError =
  typeof PostV2MoneyManagementRecipientVerificationsError.Type;
export const PostV2MoneyManagementRecipientVerificationsIdAcknowledgeError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Stripev2_error_not_found,
        Stripev2_error_recipient_verification_not_acknowledgable,
        Stripev2_error,
      ],
      {
        mode: "oneOf",
      },
    ),
  );
export type PostV2MoneyManagementRecipientVerificationsIdAcknowledgeError =
  typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeError.Type;

/**
 * The PostV2MoneyManagementRecipientVerificationsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2MoneyManagementRecipientVerificationsOperation: StripeOperation & {
  readonly input: typeof PostV2MoneyManagementRecipientVerificationsInput;
  readonly output: typeof PostV2MoneyManagementRecipientVerificationsOutput;
  readonly error: typeof PostV2MoneyManagementRecipientVerificationsError;
} = {
  name: "PostV2MoneyManagementRecipientVerifications",
  method: "POST",
  path: "/v2/money_management/recipient_verifications",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/json",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2MoneyManagementRecipientVerificationsInput,
  output: PostV2MoneyManagementRecipientVerificationsOutput,
  error: PostV2MoneyManagementRecipientVerificationsError,
};
/**
 * The GetV2MoneyManagementRecipientVerificationsIdOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetV2MoneyManagementRecipientVerificationsIdOperation: StripeOperation & {
  readonly input: typeof GetV2MoneyManagementRecipientVerificationsIdInput;
  readonly output: typeof GetV2MoneyManagementRecipientVerificationsIdOutput;
  readonly error: typeof GetV2MoneyManagementRecipientVerificationsIdError;
} = {
  name: "GetV2MoneyManagementRecipientVerificationsId",
  method: "GET",
  path: "/v2/money_management/recipient_verifications/{id}",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetV2MoneyManagementRecipientVerificationsIdInput,
  output: GetV2MoneyManagementRecipientVerificationsIdOutput,
  error: GetV2MoneyManagementRecipientVerificationsIdError,
};
/**
 * The PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOperation: StripeOperation & {
  readonly input: typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput;
  readonly output: typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput;
  readonly error: typeof PostV2MoneyManagementRecipientVerificationsIdAcknowledgeError;
} = {
  name: "PostV2MoneyManagementRecipientVerificationsIdAcknowledge",
  method: "POST",
  path: "/v2/money_management/recipient_verifications/{id}/acknowledge",
  pathParameters: ["id"],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput,
  output: PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput,
  error: PostV2MoneyManagementRecipientVerificationsIdAcknowledgeError,
};
/**
 * The makeMoneyManagementRecipientVerificationsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeMoneyManagementRecipientVerificationsClient =
  /* @__PURE__ */ Effect.gen(function* () {
    const client = yield* StripeClient;
    /**
     * The PostV2MoneyManagementRecipientVerifications function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2MoneyManagementRecipientVerifications = Effect.fn(
      "moneyManagementRecipientVerifications.PostV2MoneyManagementRecipientVerifications",
    )(function* (input: PostV2MoneyManagementRecipientVerificationsInput) {
      const response: PostV2MoneyManagementRecipientVerificationsOutput =
        yield* client.invoke(
          PostV2MoneyManagementRecipientVerificationsOperation,
          input,
        );
      return response;
    });
    /**
     * The GetV2MoneyManagementRecipientVerificationsId function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetV2MoneyManagementRecipientVerificationsId = Effect.fn(
      "moneyManagementRecipientVerifications.GetV2MoneyManagementRecipientVerificationsId",
    )(function* (input: GetV2MoneyManagementRecipientVerificationsIdInput) {
      const response: GetV2MoneyManagementRecipientVerificationsIdOutput =
        yield* client.invoke(
          GetV2MoneyManagementRecipientVerificationsIdOperation,
          input,
        );
      return response;
    });
    /**
     * The PostV2MoneyManagementRecipientVerificationsIdAcknowledge function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostV2MoneyManagementRecipientVerificationsIdAcknowledge = Effect.fn(
      "moneyManagementRecipientVerifications.PostV2MoneyManagementRecipientVerificationsIdAcknowledge",
    )(function* (
      input: PostV2MoneyManagementRecipientVerificationsIdAcknowledgeInput,
    ) {
      const response: PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOutput =
        yield* client.invoke(
          PostV2MoneyManagementRecipientVerificationsIdAcknowledgeOperation,
          input,
        );
      return response;
    });
    return {
      PostV2MoneyManagementRecipientVerifications,
      GetV2MoneyManagementRecipientVerificationsId,
      PostV2MoneyManagementRecipientVerificationsIdAcknowledge,
    };
  });
