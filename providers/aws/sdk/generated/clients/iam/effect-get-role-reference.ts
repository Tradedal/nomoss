import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import type * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import type { SchemaError } from "effect/Schema";
import * as Schema from "effect/Schema";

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
): GetRoleClient<E, R> => {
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
  return {
    httpClient,
    GetRole: (options: Parameters<GetRoleClient["GetRole"]>[0]) =>
      HttpClientRequest.post("/").pipe(
        withResponse(options?.config)(
          HttpClientResponse.matchStatus({
            orElse: unexpectedStatus,
          }),
        ),
      ),
  };
};

export interface GetRoleClient<E = HttpClientError.HttpClientError, R = never> {
  readonly httpClient: HttpClient.HttpClient.With<E, R>;
  /**
   * <p>Retrieves information about the specified role, including the role's path, GUID, ARN,
   *             and the role's trust policy that grants permission to assume the role. For more
   *             information about roles, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html">IAM roles</a> in the
   *                 <i>IAM User Guide</i>.</p>
   *          <note>
   *             <p>Policies returned by this operation are URL-encoded compliant
   *     with <a href="https://tools.ietf.org/html/rfc3986">RFC 3986</a>. You can use a URL
   *     decoding method to convert the policy back to plain JSON text. For example, if you use Java, you
   *     can use the <code>decode</code> method of the <code>java.net.URLDecoder</code> utility class in
   *     the Java SDK. Other languages and SDKs provide similar functionality, and some SDKs do this decoding
   *     automatically.</p>
   *          </note>
   */
  readonly GetRole: {
    <Config extends OperationConfig | undefined = undefined>(options: {
      readonly config: Config;
    }): Effect.Effect<
      WithOptionalResponse<void, Config>,
      E | HttpClientError.HttpClientError | SchemaError,
      R
    >;
    <Config extends OperationConfig | undefined = undefined>(
      options: { readonly config?: Config | undefined } | undefined,
    ): Effect.Effect<
      WithOptionalResponse<void, Config | undefined>,
      E | HttpClientError.HttpClientError | SchemaError,
      R
    >;
  };
}

export interface GetRoleClientError<Tag extends string, E> {
  readonly _tag: Tag;
  readonly request: HttpClientRequest.HttpClientRequest;
  readonly response: HttpClientResponse.HttpClientResponse;
  readonly cause: E;
}

class GetRoleClientErrorImpl extends Data.Error<{
  _tag: string;
  cause: any;
  request: HttpClientRequest.HttpClientRequest;
  response: HttpClientResponse.HttpClientResponse;
}> {}

export const GetRoleClientError = <Tag extends string, E>(
  tag: Tag,
  cause: E,
  response: HttpClientResponse.HttpClientResponse,
): GetRoleClientError<Tag, E> =>
  new GetRoleClientErrorImpl({
    _tag: tag,
    cause,
    response,
    request: response.request,
  }) as any;
