// biome-ignore-all lint/complexity/useRegexLiterals: Preserve the provider pattern source and flags.
import { Effect, Function as Fn, Schema } from "effect";
import { StripeClient } from "../stripeClient.js";
import type { StripeOperation } from "../stripeClientModel.js";
import { stripeApiBaseUrl, stripeApiVersion } from "./configuration.js";
import {
  Stripeerror,
  Stripefinancial_connections_session,
} from "./models/common.js";

const initializeSchema = /* @__PURE__ */ Fn.apply(undefined);
export const PostFinancialConnectionsSessionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      account_holder: Schema.StructWithRest(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          customer: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          customer_account: Schema.optionalKey(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ),
          type: Schema.Union([
            Schema.Literal("account"),
            Schema.Literal("customer"),
          ]),
        }),
        [
          Schema.Record(
            Schema.String,
            Schema.Json.annotate({ expected: "JSON value" }),
          ),
        ],
      ).annotate({
        title: "accountholder_params",
        description: "The account holder to link accounts for.",
      }),
      expand: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.isMaxCodePoints(5000)),
        ).annotate({
          description:
            "Specifies which fields in the response should be expanded.",
        }),
      ),
      filters: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            account_subcategories: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.Literal("checking"),
                  Schema.Literal("credit_card"),
                  Schema.Literal("line_of_credit"),
                  Schema.Literal("mortgage"),
                  Schema.Literal("savings"),
                ]),
              ),
            ),
            country: Schema.optionalKey(
              Schema.String.check(Schema.isMaxCodePoints(5000)),
            ),
            require_payment_method_support: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("all"),
                Schema.Literal("at_least_one"),
                Schema.Literal("none"),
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
          title: "filters_params",
          description: "Filters to restrict the kinds of accounts to collect.",
        }),
      ),
      limits: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            accounts: Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              ),
              Schema.Literal(""),
            ]),
          }),
          [
            Schema.Record(
              Schema.String,
              Schema.Json.annotate({ expected: "JSON value" }),
            ),
          ],
        ).annotate({
          title: "limits_params",
          description: "Settings for configuring Session-specific limits.",
        }),
      ),
      manual_entry: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            mode: Schema.optionalKey(
              Schema.Union([
                Schema.Literal("automatic"),
                Schema.Literal("disabled"),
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
          title: "manual_entry_params",
          description: "Customize manual entry behavior",
        }),
      ),
      permissions: Schema.Array(
        Schema.Union([
          Schema.Literal("balances"),
          Schema.Literal("ownership"),
          Schema.Literal("payment_method"),
          Schema.Literal("transactions"),
        ]),
      ).annotate({
        description:
          "List of data features that you would like to request access to.\n\nPossible values are `balances`, `transactions`, `ownership`, and `payment_method`.",
      }),
      prefetch: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Literal("balances"),
            Schema.Literal("ownership"),
            Schema.Literal("transactions"),
          ]),
        ).annotate({
          description:
            "List of data features that you would like to retrieve upon account creation.",
        }),
      ),
      return_url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "For webview integrations only. Upon completing OAuth login in the native browser, the user will be redirected to this URL to return to your app.",
        }).check(Schema.isMaxCodePoints(5000)),
      ),
    }),
  );
export type PostFinancialConnectionsSessionsInput =
  typeof PostFinancialConnectionsSessionsInput.Type;
export const GetFinancialConnectionsSessionsSessionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isMaxCodePoints(5000))),
      ),
      session: Schema.String.check(Schema.isMaxCodePoints(5000)),
    }),
  );
export type GetFinancialConnectionsSessionsSessionInput =
  typeof GetFinancialConnectionsSessionsSessionInput.Type;
export const PostFinancialConnectionsSessionsError =
  /* @__PURE__ */ initializeSchema(() => Stripeerror);
export type PostFinancialConnectionsSessionsError =
  typeof PostFinancialConnectionsSessionsError.Type;
export const GetFinancialConnectionsSessionsSessionError =
  PostFinancialConnectionsSessionsError;
export type GetFinancialConnectionsSessionsSessionError =
  typeof GetFinancialConnectionsSessionsSessionError.Type;
export const PostFinancialConnectionsSessionsOutput =
  /* @__PURE__ */ initializeSchema(() => Stripefinancial_connections_session);
export type PostFinancialConnectionsSessionsOutput =
  typeof PostFinancialConnectionsSessionsOutput.Type;
export const GetFinancialConnectionsSessionsSessionOutput =
  PostFinancialConnectionsSessionsOutput;
export type GetFinancialConnectionsSessionsSessionOutput =
  typeof GetFinancialConnectionsSessionsSessionOutput.Type;

/**
 * The PostFinancialConnectionsSessionsOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const PostFinancialConnectionsSessionsOperation: StripeOperation & {
  readonly input: typeof PostFinancialConnectionsSessionsInput;
  readonly output: typeof PostFinancialConnectionsSessionsOutput;
  readonly error: typeof PostFinancialConnectionsSessionsError;
} = {
  name: "PostFinancialConnectionsSessions",
  method: "POST",
  path: "/v1/financial_connections/sessions",
  pathParameters: [],
  queryParameters: [],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: PostFinancialConnectionsSessionsInput,
  output: PostFinancialConnectionsSessionsOutput,
  error: PostFinancialConnectionsSessionsError,
};
/**
 * The GetFinancialConnectionsSessionsSessionOperation value selects the schemas
 * that validate requests and decode responses for this API version.
 */
export const GetFinancialConnectionsSessionsSessionOperation: StripeOperation & {
  readonly input: typeof GetFinancialConnectionsSessionsSessionInput;
  readonly output: typeof GetFinancialConnectionsSessionsSessionOutput;
  readonly error: typeof GetFinancialConnectionsSessionsSessionError;
} = {
  name: "GetFinancialConnectionsSessionsSession",
  method: "GET",
  path: "/v1/financial_connections/sessions/{session}",
  pathParameters: ["session"],
  queryParameters: ["expand"],
  contentType: "application/x-www-form-urlencoded",
  apiVersion: stripeApiVersion,
  baseUrl: stripeApiBaseUrl,
  input: GetFinancialConnectionsSessionsSessionInput,
  output: GetFinancialConnectionsSessionsSessionOutput,
  error: GetFinancialConnectionsSessionsSessionError,
};
/**
 * The makeFinancialConnectionsSessionsClient Effect obtains the application's StripeClient service.
 * Its result exposes functions with the contracts fixed by this specification.
 */
export const makeFinancialConnectionsSessionsClient =
  /* @__PURE__ */ Effect.gen(function* () {
    const client = yield* StripeClient;
    /**
     * The PostFinancialConnectionsSessions function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const PostFinancialConnectionsSessions = Effect.fn(
      "financialConnectionsSessions.PostFinancialConnectionsSessions",
    )(function* (input: PostFinancialConnectionsSessionsInput) {
      const response: PostFinancialConnectionsSessionsOutput =
        yield* client.invoke(PostFinancialConnectionsSessionsOperation, input);
      return response;
    });
    /**
     * The GetFinancialConnectionsSessionsSession function validates its request before it invokes Stripe.
     * The result is the decoded response. Failures in transport or validation
     * and modeled Stripe errors propagate to the caller.
     */
    const GetFinancialConnectionsSessionsSession = Effect.fn(
      "financialConnectionsSessions.GetFinancialConnectionsSessionsSession",
    )(function* (input: GetFinancialConnectionsSessionsSessionInput) {
      const response: GetFinancialConnectionsSessionsSessionOutput =
        yield* client.invoke(
          GetFinancialConnectionsSessionsSessionOperation,
          input,
        );
      return response;
    });
    return {
      PostFinancialConnectionsSessions,
      GetFinancialConnectionsSessionsSession,
    };
  });
