import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import type { SchemaError } from "effect/Schema";
import * as Schema from "effect/Schema";
import type * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Schemas from "./schemas.js";

export * from "./schemas.js";

export interface OperationConfig {
  /**
   * Whether or not the response should be included in the value returned from
   * an operation.
   *
   * If set to `true`, a tuple of `[A, HttpClientResponse]` will be returned,
   * where `A` is the success type of the operation.
   *
   * If set to `false`, only the success type of the operation will be returned.
   */
  readonly includeResponse?: boolean | undefined;
}

/**
 * A utility type which optionally includes the response in the return result
 * of an operation based upon the value of the `includeResponse` configuration
 * option.
 */
export type WithOptionalResponse<
  A,
  Config extends OperationConfig | undefined,
> = Config extends {
  readonly includeResponse: true;
}
  ? [A, HttpClientResponse.HttpClientResponse]
  : Config extends { readonly includeResponse?: false | undefined } | undefined
    ? A
    : A | [A, HttpClientResponse.HttpClientResponse];

export const make = <E, R>(
  httpClient: HttpClient.HttpClient.With<E, R>,
  options: {
    readonly transformClient?:
      | ((
          client: HttpClient.HttpClient.With<E, R>,
        ) => Effect.Effect<HttpClient.HttpClient.With<E, R>>)
      | undefined;
  } = {},
): AccountClient<E, R> => {
  const unexpectedStatus = (response: HttpClientResponse.HttpClientResponse) =>
    Effect.flatMap(
      Effect.orElseSucceed(response.json, () => "Unexpected status code"),
      (description) =>
        Effect.fail(
          new HttpClientError.HttpClientError({
            reason: new HttpClientError.StatusCodeError({
              request: response.request,
              response,
              description:
                typeof description === "string"
                  ? description
                  : JSON.stringify(description),
            }),
          }),
        ),
    );
  const withResponse =
    <Config extends OperationConfig>(config: Config | undefined) =>
    (
      f: (
        response: HttpClientResponse.HttpClientResponse,
      ) => Effect.Effect<any, any>,
    ): ((
      request: HttpClientRequest.HttpClientRequest,
    ) => Effect.Effect<any, any, R>) => {
      const withOptionalResponse = (
        config?.includeResponse
          ? (response: HttpClientResponse.HttpClientResponse) =>
              Effect.map(f(response), (a) => [a, response])
          : (response: HttpClientResponse.HttpClientResponse) => f(response)
      ) as any;
      return options?.transformClient
        ? (request) =>
            Effect.flatMap(
              Effect.flatMap(options.transformClient!(httpClient), (client) =>
                client.execute(request),
              ),
              withOptionalResponse,
            )
        : (request) =>
            Effect.flatMap(httpClient.execute(request), withOptionalResponse);
    };
  const decodeSuccess =
    <Schema extends Schema.Constraint>(schema: Schema) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      HttpClientResponse.schemaBodyJson(schema)(response);
  const decodeError =
    <const Tag extends string, Schema extends Schema.Constraint>(
      tag: Tag,
      schema: Schema,
    ) =>
    (response: HttpClientResponse.HttpClientResponse) =>
      Effect.flatMap(
        HttpClientResponse.schemaBodyJson(schema)(response),
        (cause) => Effect.fail(AccountClientError(tag, cause, response)),
      );
  return {
    httpClient,
    AcceptPrimaryEmailUpdate: (
      options: Parameters<AccountClient["AcceptPrimaryEmailUpdate"]>[0],
    ) =>
      HttpClientRequest.post("/acceptPrimaryEmailUpdate").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.AcceptPrimaryEmailUpdate200),
            "400": decodeError(
              "AcceptPrimaryEmailUpdate400",
              Schemas.AcceptPrimaryEmailUpdate400,
            ),
            "403": decodeError(
              "AcceptPrimaryEmailUpdate403",
              Schemas.AcceptPrimaryEmailUpdate403,
            ),
            "404": decodeError(
              "AcceptPrimaryEmailUpdate404",
              Schemas.AcceptPrimaryEmailUpdate404,
            ),
            "409": decodeError(
              "AcceptPrimaryEmailUpdate409",
              Schemas.AcceptPrimaryEmailUpdate409,
            ),
            "429": decodeError(
              "AcceptPrimaryEmailUpdate429",
              Schemas.AcceptPrimaryEmailUpdate429,
            ),
            "500": decodeError(
              "AcceptPrimaryEmailUpdate500",
              Schemas.AcceptPrimaryEmailUpdate500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    DeleteAlternateContact: (
      options: Parameters<AccountClient["DeleteAlternateContact"]>[0],
    ) =>
      HttpClientRequest.post("/deleteAlternateContact").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError(
              "DeleteAlternateContact400",
              Schemas.DeleteAlternateContact400,
            ),
            "403": decodeError(
              "DeleteAlternateContact403",
              Schemas.DeleteAlternateContact403,
            ),
            "404": decodeError(
              "DeleteAlternateContact404",
              Schemas.DeleteAlternateContact404,
            ),
            "429": decodeError(
              "DeleteAlternateContact429",
              Schemas.DeleteAlternateContact429,
            ),
            "500": decodeError(
              "DeleteAlternateContact500",
              Schemas.DeleteAlternateContact500,
            ),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    DisableRegion: (options: Parameters<AccountClient["DisableRegion"]>[0]) =>
      HttpClientRequest.post("/disableRegion").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError("DisableRegion400", Schemas.DisableRegion400),
            "403": decodeError("DisableRegion403", Schemas.DisableRegion403),
            "409": decodeError("DisableRegion409", Schemas.DisableRegion409),
            "429": decodeError("DisableRegion429", Schemas.DisableRegion429),
            "500": decodeError("DisableRegion500", Schemas.DisableRegion500),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    EnableRegion: (options: Parameters<AccountClient["EnableRegion"]>[0]) =>
      HttpClientRequest.post("/enableRegion").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError("EnableRegion400", Schemas.EnableRegion400),
            "403": decodeError("EnableRegion403", Schemas.EnableRegion403),
            "409": decodeError("EnableRegion409", Schemas.EnableRegion409),
            "429": decodeError("EnableRegion429", Schemas.EnableRegion429),
            "500": decodeError("EnableRegion500", Schemas.EnableRegion500),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetAccountInformation: (
      options: Parameters<AccountClient["GetAccountInformation"]>[0],
    ) =>
      HttpClientRequest.post("/getAccountInformation").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetAccountInformation200),
            "400": decodeError(
              "GetAccountInformation400",
              Schemas.GetAccountInformation400,
            ),
            "403": decodeError(
              "GetAccountInformation403",
              Schemas.GetAccountInformation403,
            ),
            "429": decodeError(
              "GetAccountInformation429",
              Schemas.GetAccountInformation429,
            ),
            "500": decodeError(
              "GetAccountInformation500",
              Schemas.GetAccountInformation500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetAlternateContact: (
      options: Parameters<AccountClient["GetAlternateContact"]>[0],
    ) =>
      HttpClientRequest.post("/getAlternateContact").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetAlternateContact200),
            "400": decodeError(
              "GetAlternateContact400",
              Schemas.GetAlternateContact400,
            ),
            "403": decodeError(
              "GetAlternateContact403",
              Schemas.GetAlternateContact403,
            ),
            "404": decodeError(
              "GetAlternateContact404",
              Schemas.GetAlternateContact404,
            ),
            "429": decodeError(
              "GetAlternateContact429",
              Schemas.GetAlternateContact429,
            ),
            "500": decodeError(
              "GetAlternateContact500",
              Schemas.GetAlternateContact500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetContactInformation: (
      options: Parameters<AccountClient["GetContactInformation"]>[0],
    ) =>
      HttpClientRequest.post("/getContactInformation").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetContactInformation200),
            "400": decodeError(
              "GetContactInformation400",
              Schemas.GetContactInformation400,
            ),
            "403": decodeError(
              "GetContactInformation403",
              Schemas.GetContactInformation403,
            ),
            "404": decodeError(
              "GetContactInformation404",
              Schemas.GetContactInformation404,
            ),
            "429": decodeError(
              "GetContactInformation429",
              Schemas.GetContactInformation429,
            ),
            "500": decodeError(
              "GetContactInformation500",
              Schemas.GetContactInformation500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetGovCloudAccountInformation: (
      options: Parameters<AccountClient["GetGovCloudAccountInformation"]>[0],
    ) =>
      HttpClientRequest.post("/getGovCloudAccountInformation").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetGovCloudAccountInformation200),
            "400": decodeError(
              "GetGovCloudAccountInformation400",
              Schemas.GetGovCloudAccountInformation400,
            ),
            "403": decodeError(
              "GetGovCloudAccountInformation403",
              Schemas.GetGovCloudAccountInformation403,
            ),
            "404": decodeError(
              "GetGovCloudAccountInformation404",
              Schemas.GetGovCloudAccountInformation404,
            ),
            "424": decodeError(
              "GetGovCloudAccountInformation424",
              Schemas.GetGovCloudAccountInformation424,
            ),
            "429": decodeError(
              "GetGovCloudAccountInformation429",
              Schemas.GetGovCloudAccountInformation429,
            ),
            "500": decodeError(
              "GetGovCloudAccountInformation500",
              Schemas.GetGovCloudAccountInformation500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetPrimaryEmail: (
      options: Parameters<AccountClient["GetPrimaryEmail"]>[0],
    ) =>
      HttpClientRequest.post("/getPrimaryEmail").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetPrimaryEmail200),
            "400": decodeError(
              "GetPrimaryEmail400",
              Schemas.GetPrimaryEmail400,
            ),
            "403": decodeError(
              "GetPrimaryEmail403",
              Schemas.GetPrimaryEmail403,
            ),
            "404": decodeError(
              "GetPrimaryEmail404",
              Schemas.GetPrimaryEmail404,
            ),
            "429": decodeError(
              "GetPrimaryEmail429",
              Schemas.GetPrimaryEmail429,
            ),
            "500": decodeError(
              "GetPrimaryEmail500",
              Schemas.GetPrimaryEmail500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetPrimaryEmailUpdateStatus: (
      options: Parameters<AccountClient["GetPrimaryEmailUpdateStatus"]>[0],
    ) =>
      HttpClientRequest.post("/getPrimaryEmailUpdateStatus").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetPrimaryEmailUpdateStatus200),
            "400": decodeError(
              "GetPrimaryEmailUpdateStatus400",
              Schemas.GetPrimaryEmailUpdateStatus400,
            ),
            "403": decodeError(
              "GetPrimaryEmailUpdateStatus403",
              Schemas.GetPrimaryEmailUpdateStatus403,
            ),
            "404": decodeError(
              "GetPrimaryEmailUpdateStatus404",
              Schemas.GetPrimaryEmailUpdateStatus404,
            ),
            "429": decodeError(
              "GetPrimaryEmailUpdateStatus429",
              Schemas.GetPrimaryEmailUpdateStatus429,
            ),
            "500": decodeError(
              "GetPrimaryEmailUpdateStatus500",
              Schemas.GetPrimaryEmailUpdateStatus500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    GetRegionOptStatus: (
      options: Parameters<AccountClient["GetRegionOptStatus"]>[0],
    ) =>
      HttpClientRequest.post("/getRegionOptStatus").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.GetRegionOptStatus200),
            "400": decodeError(
              "GetRegionOptStatus400",
              Schemas.GetRegionOptStatus400,
            ),
            "403": decodeError(
              "GetRegionOptStatus403",
              Schemas.GetRegionOptStatus403,
            ),
            "429": decodeError(
              "GetRegionOptStatus429",
              Schemas.GetRegionOptStatus429,
            ),
            "500": decodeError(
              "GetRegionOptStatus500",
              Schemas.GetRegionOptStatus500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    ListRegions: (options: Parameters<AccountClient["ListRegions"]>[0]) =>
      HttpClientRequest.post("/listRegions").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.ListRegions200),
            "400": decodeError("ListRegions400", Schemas.ListRegions400),
            "403": decodeError("ListRegions403", Schemas.ListRegions403),
            "429": decodeError("ListRegions429", Schemas.ListRegions429),
            "500": decodeError("ListRegions500", Schemas.ListRegions500),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    PutAccountName: (options: Parameters<AccountClient["PutAccountName"]>[0]) =>
      HttpClientRequest.post("/putAccountName").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError("PutAccountName400", Schemas.PutAccountName400),
            "403": decodeError("PutAccountName403", Schemas.PutAccountName403),
            "429": decodeError("PutAccountName429", Schemas.PutAccountName429),
            "500": decodeError("PutAccountName500", Schemas.PutAccountName500),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    PutAlternateContact: (
      options: Parameters<AccountClient["PutAlternateContact"]>[0],
    ) =>
      HttpClientRequest.post("/putAlternateContact").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError(
              "PutAlternateContact400",
              Schemas.PutAlternateContact400,
            ),
            "403": decodeError(
              "PutAlternateContact403",
              Schemas.PutAlternateContact403,
            ),
            "429": decodeError(
              "PutAlternateContact429",
              Schemas.PutAlternateContact429,
            ),
            "500": decodeError(
              "PutAlternateContact500",
              Schemas.PutAlternateContact500,
            ),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    PutContactInformation: (
      options: Parameters<AccountClient["PutContactInformation"]>[0],
    ) =>
      HttpClientRequest.post("/putContactInformation").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "400": decodeError(
              "PutContactInformation400",
              Schemas.PutContactInformation400,
            ),
            "403": decodeError(
              "PutContactInformation403",
              Schemas.PutContactInformation403,
            ),
            "429": decodeError(
              "PutContactInformation429",
              Schemas.PutContactInformation429,
            ),
            "500": decodeError(
              "PutContactInformation500",
              Schemas.PutContactInformation500,
            ),
            "200": () => Effect.void,
            orElse: unexpectedStatus,
          }),
        ),
      ),
    SendPhoneNumberVerification: (
      options: Parameters<AccountClient["SendPhoneNumberVerification"]>[0],
    ) =>
      HttpClientRequest.post("/sendPhoneNumberVerification").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.SendPhoneNumberVerification200),
            "400": decodeError(
              "SendPhoneNumberVerification400",
              Schemas.SendPhoneNumberVerification400,
            ),
            "403": decodeError(
              "SendPhoneNumberVerification403",
              Schemas.SendPhoneNumberVerification403,
            ),
            "404": decodeError(
              "SendPhoneNumberVerification404",
              Schemas.SendPhoneNumberVerification404,
            ),
            "409": decodeError(
              "SendPhoneNumberVerification409",
              Schemas.SendPhoneNumberVerification409,
            ),
            "429": decodeError(
              "SendPhoneNumberVerification429",
              Schemas.SendPhoneNumberVerification429,
            ),
            "500": decodeError(
              "SendPhoneNumberVerification500",
              Schemas.SendPhoneNumberVerification500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    StartPrimaryEmailUpdate: (
      options: Parameters<AccountClient["StartPrimaryEmailUpdate"]>[0],
    ) =>
      HttpClientRequest.post("/startPrimaryEmailUpdate").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.StartPrimaryEmailUpdate200),
            "400": decodeError(
              "StartPrimaryEmailUpdate400",
              Schemas.StartPrimaryEmailUpdate400,
            ),
            "403": decodeError(
              "StartPrimaryEmailUpdate403",
              Schemas.StartPrimaryEmailUpdate403,
            ),
            "404": decodeError(
              "StartPrimaryEmailUpdate404",
              Schemas.StartPrimaryEmailUpdate404,
            ),
            "409": decodeError(
              "StartPrimaryEmailUpdate409",
              Schemas.StartPrimaryEmailUpdate409,
            ),
            "429": decodeError(
              "StartPrimaryEmailUpdate429",
              Schemas.StartPrimaryEmailUpdate429,
            ),
            "500": decodeError(
              "StartPrimaryEmailUpdate500",
              Schemas.StartPrimaryEmailUpdate500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
    VerifyPhoneNumber: (
      options: Parameters<AccountClient["VerifyPhoneNumber"]>[0],
    ) =>
      HttpClientRequest.post("/verifyPhoneNumber").pipe(
        HttpClientRequest.bodyJsonUnsafe(options.payload),
        withResponse(options.config)(
          HttpClientResponse.matchStatus({
            "2xx": decodeSuccess(Schemas.VerifyPhoneNumber200),
            "400": decodeError(
              "VerifyPhoneNumber400",
              Schemas.VerifyPhoneNumber400,
            ),
            "403": decodeError(
              "VerifyPhoneNumber403",
              Schemas.VerifyPhoneNumber403,
            ),
            "404": decodeError(
              "VerifyPhoneNumber404",
              Schemas.VerifyPhoneNumber404,
            ),
            "409": decodeError(
              "VerifyPhoneNumber409",
              Schemas.VerifyPhoneNumber409,
            ),
            "429": decodeError(
              "VerifyPhoneNumber429",
              Schemas.VerifyPhoneNumber429,
            ),
            "500": decodeError(
              "VerifyPhoneNumber500",
              Schemas.VerifyPhoneNumber500,
            ),
            orElse: unexpectedStatus,
          }),
        ),
      ),
  };
};

export interface AccountClient<E = HttpClientError.HttpClientError, R = never> {
  readonly httpClient: HttpClient.HttpClient.With<E, R>;
  /**
   * <p>Accepts the request that originated from <a>StartPrimaryEmailUpdate</a> to update the primary email address (also known as the root user email address) for the specified account.</p>
   */
  readonly AcceptPrimaryEmailUpdate: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.AcceptPrimaryEmailUpdateRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.AcceptPrimaryEmailUpdate200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "AcceptPrimaryEmailUpdate400",
          Schemas.AcceptPrimaryEmailUpdate400
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate403",
          Schemas.AcceptPrimaryEmailUpdate403
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate404",
          Schemas.AcceptPrimaryEmailUpdate404
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate409",
          Schemas.AcceptPrimaryEmailUpdate409
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate429",
          Schemas.AcceptPrimaryEmailUpdate429
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate500",
          Schemas.AcceptPrimaryEmailUpdate500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.AcceptPrimaryEmailUpdateRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.AcceptPrimaryEmailUpdate200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "AcceptPrimaryEmailUpdate400",
          Schemas.AcceptPrimaryEmailUpdate400
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate403",
          Schemas.AcceptPrimaryEmailUpdate403
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate404",
          Schemas.AcceptPrimaryEmailUpdate404
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate409",
          Schemas.AcceptPrimaryEmailUpdate409
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate429",
          Schemas.AcceptPrimaryEmailUpdate429
        >
      | AccountClientError<
          "AcceptPrimaryEmailUpdate500",
          Schemas.AcceptPrimaryEmailUpdate500
        >,
      R
    >;
  };
  /**
   * <p>Deletes the specified alternate contact from an Amazon Web Services account.</p> <p>For complete details about how to use the alternate contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-alternate.html">Update the alternate contacts for your Amazon Web Services account</a>.</p> <note> <p>Before you can update the alternate contact information for an Amazon Web Services account that is managed by Organizations, you must first enable integration between Amazon Web Services Account Management and Organizations. For more information, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/using-orgs-trusted-access.html">Enable trusted access for Amazon Web Services Account Management</a>.</p> </note>
   */
  readonly DeleteAlternateContact: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.DeleteAlternateContactRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "DeleteAlternateContact400",
          Schemas.DeleteAlternateContact400
        >
      | AccountClientError<
          "DeleteAlternateContact403",
          Schemas.DeleteAlternateContact403
        >
      | AccountClientError<
          "DeleteAlternateContact404",
          Schemas.DeleteAlternateContact404
        >
      | AccountClientError<
          "DeleteAlternateContact429",
          Schemas.DeleteAlternateContact429
        >
      | AccountClientError<
          "DeleteAlternateContact500",
          Schemas.DeleteAlternateContact500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.DeleteAlternateContactRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "DeleteAlternateContact400",
          Schemas.DeleteAlternateContact400
        >
      | AccountClientError<
          "DeleteAlternateContact403",
          Schemas.DeleteAlternateContact403
        >
      | AccountClientError<
          "DeleteAlternateContact404",
          Schemas.DeleteAlternateContact404
        >
      | AccountClientError<
          "DeleteAlternateContact429",
          Schemas.DeleteAlternateContact429
        >
      | AccountClientError<
          "DeleteAlternateContact500",
          Schemas.DeleteAlternateContact500
        >,
      R
    >;
  };
  /**
   * <p>Disables (opts-out) a particular Region for an account.</p> <note> <p>The act of disabling a Region will remove all IAM access to any resources that reside in that Region.</p> </note>
   */
  readonly DisableRegion: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.DisableRegionRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"DisableRegion400", Schemas.DisableRegion400>
      | AccountClientError<"DisableRegion403", Schemas.DisableRegion403>
      | AccountClientError<"DisableRegion409", Schemas.DisableRegion409>
      | AccountClientError<"DisableRegion429", Schemas.DisableRegion429>
      | AccountClientError<"DisableRegion500", Schemas.DisableRegion500>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.DisableRegionRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"DisableRegion400", Schemas.DisableRegion400>
      | AccountClientError<"DisableRegion403", Schemas.DisableRegion403>
      | AccountClientError<"DisableRegion409", Schemas.DisableRegion409>
      | AccountClientError<"DisableRegion429", Schemas.DisableRegion429>
      | AccountClientError<"DisableRegion500", Schemas.DisableRegion500>,
      R
    >;
  };
  /**
   * <p>Enables (opts-in) a particular Region for an account.</p>
   */
  readonly EnableRegion: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.EnableRegionRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"EnableRegion400", Schemas.EnableRegion400>
      | AccountClientError<"EnableRegion403", Schemas.EnableRegion403>
      | AccountClientError<"EnableRegion409", Schemas.EnableRegion409>
      | AccountClientError<"EnableRegion429", Schemas.EnableRegion429>
      | AccountClientError<"EnableRegion500", Schemas.EnableRegion500>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.EnableRegionRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"EnableRegion400", Schemas.EnableRegion400>
      | AccountClientError<"EnableRegion403", Schemas.EnableRegion403>
      | AccountClientError<"EnableRegion409", Schemas.EnableRegion409>
      | AccountClientError<"EnableRegion429", Schemas.EnableRegion429>
      | AccountClientError<"EnableRegion500", Schemas.EnableRegion500>,
      R
    >;
  };
  /**
   * <p>Retrieves information about the specified account including its account name, account ID, account creation date and time, and account state. To use this API, an IAM user or role must have the <code>account:GetAccountInformation</code> IAM permission. </p>
   */
  readonly GetAccountInformation: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetAccountInformationRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetAccountInformation200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetAccountInformation400",
          Schemas.GetAccountInformation400
        >
      | AccountClientError<
          "GetAccountInformation403",
          Schemas.GetAccountInformation403
        >
      | AccountClientError<
          "GetAccountInformation429",
          Schemas.GetAccountInformation429
        >
      | AccountClientError<
          "GetAccountInformation500",
          Schemas.GetAccountInformation500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetAccountInformationRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.GetAccountInformation200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetAccountInformation400",
          Schemas.GetAccountInformation400
        >
      | AccountClientError<
          "GetAccountInformation403",
          Schemas.GetAccountInformation403
        >
      | AccountClientError<
          "GetAccountInformation429",
          Schemas.GetAccountInformation429
        >
      | AccountClientError<
          "GetAccountInformation500",
          Schemas.GetAccountInformation500
        >,
      R
    >;
  };
  /**
   * <p>Retrieves the specified alternate contact attached to an Amazon Web Services account.</p> <p>For complete details about how to use the alternate contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-alternate.html">Update the alternate contacts for your Amazon Web Services account</a>.</p> <note> <p>Before you can update the alternate contact information for an Amazon Web Services account that is managed by Organizations, you must first enable integration between Amazon Web Services Account Management and Organizations. For more information, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/using-orgs-trusted-access.html">Enable trusted access for Amazon Web Services Account Management</a>.</p> </note>
   */
  readonly GetAlternateContact: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetAlternateContactRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetAlternateContact200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetAlternateContact400",
          Schemas.GetAlternateContact400
        >
      | AccountClientError<
          "GetAlternateContact403",
          Schemas.GetAlternateContact403
        >
      | AccountClientError<
          "GetAlternateContact404",
          Schemas.GetAlternateContact404
        >
      | AccountClientError<
          "GetAlternateContact429",
          Schemas.GetAlternateContact429
        >
      | AccountClientError<
          "GetAlternateContact500",
          Schemas.GetAlternateContact500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetAlternateContactRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetAlternateContact200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetAlternateContact400",
          Schemas.GetAlternateContact400
        >
      | AccountClientError<
          "GetAlternateContact403",
          Schemas.GetAlternateContact403
        >
      | AccountClientError<
          "GetAlternateContact404",
          Schemas.GetAlternateContact404
        >
      | AccountClientError<
          "GetAlternateContact429",
          Schemas.GetAlternateContact429
        >
      | AccountClientError<
          "GetAlternateContact500",
          Schemas.GetAlternateContact500
        >,
      R
    >;
  };
  /**
   * <p>Retrieves the primary contact information of an Amazon Web Services account.</p> <p>For complete details about how to use the primary contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html">Update the primary contact for your Amazon Web Services account</a>.</p>
   */
  readonly GetContactInformation: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetContactInformationRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetContactInformation200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetContactInformation400",
          Schemas.GetContactInformation400
        >
      | AccountClientError<
          "GetContactInformation403",
          Schemas.GetContactInformation403
        >
      | AccountClientError<
          "GetContactInformation404",
          Schemas.GetContactInformation404
        >
      | AccountClientError<
          "GetContactInformation429",
          Schemas.GetContactInformation429
        >
      | AccountClientError<
          "GetContactInformation500",
          Schemas.GetContactInformation500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetContactInformationRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.GetContactInformation200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetContactInformation400",
          Schemas.GetContactInformation400
        >
      | AccountClientError<
          "GetContactInformation403",
          Schemas.GetContactInformation403
        >
      | AccountClientError<
          "GetContactInformation404",
          Schemas.GetContactInformation404
        >
      | AccountClientError<
          "GetContactInformation429",
          Schemas.GetContactInformation429
        >
      | AccountClientError<
          "GetContactInformation500",
          Schemas.GetContactInformation500
        >,
      R
    >;
  };
  /**
   * <p>Retrieves information about the GovCloud account linked to the specified standard account (if it exists) including the GovCloud account ID and state. To use this API, an IAM user or role must have the <code>account:GetGovCloudAccountInformation</code> IAM permission. </p>
   */
  readonly GetGovCloudAccountInformation: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetGovCloudAccountInformationRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetGovCloudAccountInformation200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetGovCloudAccountInformation400",
          Schemas.GetGovCloudAccountInformation400
        >
      | AccountClientError<
          "GetGovCloudAccountInformation403",
          Schemas.GetGovCloudAccountInformation403
        >
      | AccountClientError<
          "GetGovCloudAccountInformation404",
          Schemas.GetGovCloudAccountInformation404
        >
      | AccountClientError<
          "GetGovCloudAccountInformation424",
          Schemas.GetGovCloudAccountInformation424
        >
      | AccountClientError<
          "GetGovCloudAccountInformation429",
          Schemas.GetGovCloudAccountInformation429
        >
      | AccountClientError<
          "GetGovCloudAccountInformation500",
          Schemas.GetGovCloudAccountInformation500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetGovCloudAccountInformationRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.GetGovCloudAccountInformation200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetGovCloudAccountInformation400",
          Schemas.GetGovCloudAccountInformation400
        >
      | AccountClientError<
          "GetGovCloudAccountInformation403",
          Schemas.GetGovCloudAccountInformation403
        >
      | AccountClientError<
          "GetGovCloudAccountInformation404",
          Schemas.GetGovCloudAccountInformation404
        >
      | AccountClientError<
          "GetGovCloudAccountInformation424",
          Schemas.GetGovCloudAccountInformation424
        >
      | AccountClientError<
          "GetGovCloudAccountInformation429",
          Schemas.GetGovCloudAccountInformation429
        >
      | AccountClientError<
          "GetGovCloudAccountInformation500",
          Schemas.GetGovCloudAccountInformation500
        >,
      R
    >;
  };
  /**
   * <p>Retrieves the primary email address for the specified account.</p>
   */
  readonly GetPrimaryEmail: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetPrimaryEmailRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetPrimaryEmail200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"GetPrimaryEmail400", Schemas.GetPrimaryEmail400>
      | AccountClientError<"GetPrimaryEmail403", Schemas.GetPrimaryEmail403>
      | AccountClientError<"GetPrimaryEmail404", Schemas.GetPrimaryEmail404>
      | AccountClientError<"GetPrimaryEmail429", Schemas.GetPrimaryEmail429>
      | AccountClientError<"GetPrimaryEmail500", Schemas.GetPrimaryEmail500>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetPrimaryEmailRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetPrimaryEmail200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"GetPrimaryEmail400", Schemas.GetPrimaryEmail400>
      | AccountClientError<"GetPrimaryEmail403", Schemas.GetPrimaryEmail403>
      | AccountClientError<"GetPrimaryEmail404", Schemas.GetPrimaryEmail404>
      | AccountClientError<"GetPrimaryEmail429", Schemas.GetPrimaryEmail429>
      | AccountClientError<"GetPrimaryEmail500", Schemas.GetPrimaryEmail500>,
      R
    >;
  };
  /**
   * <p>Retrieves the status of the most recent primary email update for the specified account. For complete details about how to update the primary email address, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-root-user-email.html">Update the primary email address for your AWS account</a>.</p>
   */
  readonly GetPrimaryEmailUpdateStatus: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetPrimaryEmailUpdateStatusRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetPrimaryEmailUpdateStatus200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus400",
          Schemas.GetPrimaryEmailUpdateStatus400
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus403",
          Schemas.GetPrimaryEmailUpdateStatus403
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus404",
          Schemas.GetPrimaryEmailUpdateStatus404
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus429",
          Schemas.GetPrimaryEmailUpdateStatus429
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus500",
          Schemas.GetPrimaryEmailUpdateStatus500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetPrimaryEmailUpdateStatusRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.GetPrimaryEmailUpdateStatus200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus400",
          Schemas.GetPrimaryEmailUpdateStatus400
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus403",
          Schemas.GetPrimaryEmailUpdateStatus403
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus404",
          Schemas.GetPrimaryEmailUpdateStatus404
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus429",
          Schemas.GetPrimaryEmailUpdateStatus429
        >
      | AccountClientError<
          "GetPrimaryEmailUpdateStatus500",
          Schemas.GetPrimaryEmailUpdateStatus500
        >,
      R
    >;
  };
  /**
   * <p>Retrieves the opt-in status of a particular Region.</p>
   */
  readonly GetRegionOptStatus: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetRegionOptStatusRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetRegionOptStatus200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetRegionOptStatus400",
          Schemas.GetRegionOptStatus400
        >
      | AccountClientError<
          "GetRegionOptStatus403",
          Schemas.GetRegionOptStatus403
        >
      | AccountClientError<
          "GetRegionOptStatus429",
          Schemas.GetRegionOptStatus429
        >
      | AccountClientError<
          "GetRegionOptStatus500",
          Schemas.GetRegionOptStatus500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.GetRegionOptStatusRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.GetRegionOptStatus200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "GetRegionOptStatus400",
          Schemas.GetRegionOptStatus400
        >
      | AccountClientError<
          "GetRegionOptStatus403",
          Schemas.GetRegionOptStatus403
        >
      | AccountClientError<
          "GetRegionOptStatus429",
          Schemas.GetRegionOptStatus429
        >
      | AccountClientError<
          "GetRegionOptStatus500",
          Schemas.GetRegionOptStatus500
        >,
      R
    >;
  };
  /**
   * <p>Lists all the Regions for a given account and their respective opt-in statuses. Optionally, this list can be filtered by the <code>region-opt-status-contains</code> parameter. </p>
   */
  readonly ListRegions: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.ListRegionsRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.ListRegions200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"ListRegions400", Schemas.ListRegions400>
      | AccountClientError<"ListRegions403", Schemas.ListRegions403>
      | AccountClientError<"ListRegions429", Schemas.ListRegions429>
      | AccountClientError<"ListRegions500", Schemas.ListRegions500>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.ListRegionsRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.ListRegions200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"ListRegions400", Schemas.ListRegions400>
      | AccountClientError<"ListRegions403", Schemas.ListRegions403>
      | AccountClientError<"ListRegions429", Schemas.ListRegions429>
      | AccountClientError<"ListRegions500", Schemas.ListRegions500>,
      R
    >;
  };
  /**
   * <p>Updates the account name of the specified account. To use this API, IAM principals must have the <code>account:PutAccountName</code> IAM permission. </p>
   */
  readonly PutAccountName: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutAccountNameRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"PutAccountName400", Schemas.PutAccountName400>
      | AccountClientError<"PutAccountName403", Schemas.PutAccountName403>
      | AccountClientError<"PutAccountName429", Schemas.PutAccountName429>
      | AccountClientError<"PutAccountName500", Schemas.PutAccountName500>,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutAccountNameRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"PutAccountName400", Schemas.PutAccountName400>
      | AccountClientError<"PutAccountName403", Schemas.PutAccountName403>
      | AccountClientError<"PutAccountName429", Schemas.PutAccountName429>
      | AccountClientError<"PutAccountName500", Schemas.PutAccountName500>,
      R
    >;
  };
  /**
   * <p>Modifies the specified alternate contact attached to an Amazon Web Services account.</p> <p>For complete details about how to use the alternate contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-alternate.html">Update the alternate contacts for your Amazon Web Services account</a>.</p> <note> <p>Before you can update the alternate contact information for an Amazon Web Services account that is managed by Organizations, you must first enable integration between Amazon Web Services Account Management and Organizations. For more information, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/using-orgs-trusted-access.html">Enable trusted access for Amazon Web Services Account Management</a>.</p> </note>
   */
  readonly PutAlternateContact: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutAlternateContactRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "PutAlternateContact400",
          Schemas.PutAlternateContact400
        >
      | AccountClientError<
          "PutAlternateContact403",
          Schemas.PutAlternateContact403
        >
      | AccountClientError<
          "PutAlternateContact429",
          Schemas.PutAlternateContact429
        >
      | AccountClientError<
          "PutAlternateContact500",
          Schemas.PutAlternateContact500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutAlternateContactRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "PutAlternateContact400",
          Schemas.PutAlternateContact400
        >
      | AccountClientError<
          "PutAlternateContact403",
          Schemas.PutAlternateContact403
        >
      | AccountClientError<
          "PutAlternateContact429",
          Schemas.PutAlternateContact429
        >
      | AccountClientError<
          "PutAlternateContact500",
          Schemas.PutAlternateContact500
        >,
      R
    >;
  };
  /**
   * <p>Updates the primary contact information of an Amazon Web Services account.</p> <p>For complete details about how to use the primary contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html">Update the primary contact for your Amazon Web Services account</a>.</p>
   */
  readonly PutContactInformation: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutContactInformationRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "PutContactInformation400",
          Schemas.PutContactInformation400
        >
      | AccountClientError<
          "PutContactInformation403",
          Schemas.PutContactInformation403
        >
      | AccountClientError<
          "PutContactInformation429",
          Schemas.PutContactInformation429
        >
      | AccountClientError<
          "PutContactInformation500",
          Schemas.PutContactInformation500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.PutContactInformationRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "PutContactInformation400",
          Schemas.PutContactInformation400
        >
      | AccountClientError<
          "PutContactInformation403",
          Schemas.PutContactInformation403
        >
      | AccountClientError<
          "PutContactInformation429",
          Schemas.PutContactInformation429
        >
      | AccountClientError<
          "PutContactInformation500",
          Schemas.PutContactInformation500
        >,
      R
    >;
  };
  /**
   * <p>Sends a one-time passcode to the phone number in the primary contact information of an Amazon Web Services account. Use <a>VerifyPhoneNumber</a> to submit the passcode and complete the verification.</p> <p>For complete details about how to use the primary contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html">Update the primary contact for your Amazon Web Services account</a>.</p>
   */
  readonly SendPhoneNumberVerification: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.SendPhoneNumberVerificationRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.SendPhoneNumberVerification200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "SendPhoneNumberVerification400",
          Schemas.SendPhoneNumberVerification400
        >
      | AccountClientError<
          "SendPhoneNumberVerification403",
          Schemas.SendPhoneNumberVerification403
        >
      | AccountClientError<
          "SendPhoneNumberVerification404",
          Schemas.SendPhoneNumberVerification404
        >
      | AccountClientError<
          "SendPhoneNumberVerification409",
          Schemas.SendPhoneNumberVerification409
        >
      | AccountClientError<
          "SendPhoneNumberVerification429",
          Schemas.SendPhoneNumberVerification429
        >
      | AccountClientError<
          "SendPhoneNumberVerification500",
          Schemas.SendPhoneNumberVerification500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.SendPhoneNumberVerificationRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.SendPhoneNumberVerification200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "SendPhoneNumberVerification400",
          Schemas.SendPhoneNumberVerification400
        >
      | AccountClientError<
          "SendPhoneNumberVerification403",
          Schemas.SendPhoneNumberVerification403
        >
      | AccountClientError<
          "SendPhoneNumberVerification404",
          Schemas.SendPhoneNumberVerification404
        >
      | AccountClientError<
          "SendPhoneNumberVerification409",
          Schemas.SendPhoneNumberVerification409
        >
      | AccountClientError<
          "SendPhoneNumberVerification429",
          Schemas.SendPhoneNumberVerification429
        >
      | AccountClientError<
          "SendPhoneNumberVerification500",
          Schemas.SendPhoneNumberVerification500
        >,
      R
    >;
  };
  /**
   * <p>Starts the process to update the primary email address for the specified account.</p>
   */
  readonly StartPrimaryEmailUpdate: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.StartPrimaryEmailUpdateRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.StartPrimaryEmailUpdate200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "StartPrimaryEmailUpdate400",
          Schemas.StartPrimaryEmailUpdate400
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate403",
          Schemas.StartPrimaryEmailUpdate403
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate404",
          Schemas.StartPrimaryEmailUpdate404
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate409",
          Schemas.StartPrimaryEmailUpdate409
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate429",
          Schemas.StartPrimaryEmailUpdate429
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate500",
          Schemas.StartPrimaryEmailUpdate500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.StartPrimaryEmailUpdateRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<
        Schemas.StartPrimaryEmailUpdate200,
        Config | undefined
      >,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<
          "StartPrimaryEmailUpdate400",
          Schemas.StartPrimaryEmailUpdate400
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate403",
          Schemas.StartPrimaryEmailUpdate403
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate404",
          Schemas.StartPrimaryEmailUpdate404
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate409",
          Schemas.StartPrimaryEmailUpdate409
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate429",
          Schemas.StartPrimaryEmailUpdate429
        >
      | AccountClientError<
          "StartPrimaryEmailUpdate500",
          Schemas.StartPrimaryEmailUpdate500
        >,
      R
    >;
  };
  /**
   * <p>Verifies the phone number in the primary contact information of an Amazon Web Services account by submitting the one-time passcode that <a>SendPhoneNumberVerification</a> sent to that phone number.</p> <p>For complete details about how to use the primary contact operations, see <a href="https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html">Update the primary contact for your Amazon Web Services account</a>.</p>
   */
  readonly VerifyPhoneNumber: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.VerifyPhoneNumberRequestJson.Encoded;
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.VerifyPhoneNumber200, Config>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"VerifyPhoneNumber400", Schemas.VerifyPhoneNumber400>
      | AccountClientError<"VerifyPhoneNumber403", Schemas.VerifyPhoneNumber403>
      | AccountClientError<"VerifyPhoneNumber404", Schemas.VerifyPhoneNumber404>
      | AccountClientError<"VerifyPhoneNumber409", Schemas.VerifyPhoneNumber409>
      | AccountClientError<"VerifyPhoneNumber429", Schemas.VerifyPhoneNumber429>
      | AccountClientError<
          "VerifyPhoneNumber500",
          Schemas.VerifyPhoneNumber500
        >,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly payload: typeof Schemas.VerifyPhoneNumberRequestJson.Encoded;
      readonly config?: Config | undefined;
    }): Effect.Effect<
      WithOptionalResponse<Schemas.VerifyPhoneNumber200, Config | undefined>,
      | E
      | HttpClientError.HttpClientError
      | SchemaError
      | AccountClientError<"VerifyPhoneNumber400", Schemas.VerifyPhoneNumber400>
      | AccountClientError<"VerifyPhoneNumber403", Schemas.VerifyPhoneNumber403>
      | AccountClientError<"VerifyPhoneNumber404", Schemas.VerifyPhoneNumber404>
      | AccountClientError<"VerifyPhoneNumber409", Schemas.VerifyPhoneNumber409>
      | AccountClientError<"VerifyPhoneNumber429", Schemas.VerifyPhoneNumber429>
      | AccountClientError<
          "VerifyPhoneNumber500",
          Schemas.VerifyPhoneNumber500
        >,
      R
    >;
  };
}

export interface AccountClientError<Tag extends string, E> {
  readonly _tag: Tag;
  readonly request: HttpClientRequest.HttpClientRequest;
  readonly response: HttpClientResponse.HttpClientResponse;
  readonly cause: E;
}

class AccountClientErrorImpl extends Data.Error<{
  _tag: string;
  cause: any;
  request: HttpClientRequest.HttpClientRequest;
  response: HttpClientResponse.HttpClientResponse;
}> {}

export const AccountClientError = <Tag extends string, E>(
  tag: Tag,
  cause: E,
  response: HttpClientResponse.HttpClientResponse,
): AccountClientError<Tag, E> =>
  new AccountClientErrorImpl({
    _tag: tag,
    cause,
    response,
    request: response.request,
  }) as any;
