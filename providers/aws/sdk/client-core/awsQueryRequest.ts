import * as Effect from "effect/Effect";
import * as HttpClient from "effect/http/HttpClient";
import { DecodeError, HttpClientError } from "effect/http/HttpClientError";
import { bodyText, bodyUrlParams, post } from "effect/http/HttpClientRequest";
import { orElse, value, when } from "effect/Match";
import { collect } from "effect/Record";
import * as Schema from "effect/Schema";
import type { AwsServiceDefinition } from "./awsClientModel.js";
import type { AwsClient, Operation } from "./awsClientService.js";
import type { awsQueryOperation, QueryProtocol } from "./awsQueryCodec.js";
import { encodeUri } from "./awsUriEncoding.js";

export type QueryOperation<I, O> = Operation<I, O> &
  Pick<ReturnType<ReturnType<typeof awsQueryOperation>>, "makeRequest">;

/**
 * The makeQueryHttpRequest function creates the form that the transport
 * signs. EC2 Query uses RFC 3986 escaping, so the function supplies the
 * encoded text as the body to preserve those bytes on the wire.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Request serialization)
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientRequest.ts (bodyText and bodyUrlParams)
 */
export const makeQueryHttpRequest = (
  protocol: QueryProtocol,
  entries: Readonly<Record<string, string>>,
) => {
  const request = post("/");

  return value(protocol).pipe(
    when("ec2Query", () =>
      bodyText(
        request,
        collect(
          entries,
          (key, field) => `${encodeUri(key)}=${encodeUri(field)}`,
        ).join("&"),
        "application/x-www-form-urlencoded",
      ),
    ),
    orElse(() => bodyUrlParams(request, entries)),
  );
};

/**
 * The makeQueryCall factory accepts either an application's input or a
 * request with a continuation token supplied by the paginator. The operation's
 * request schema validates both before the transport sends a signed request.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeUnknownEffect)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Request serialization)
 */
export const makeQueryCall = ({
  forOperation,
  prepareInput,
}: AwsClient["Service"]) => {
  /**
   * The bindQueryCall function returns a decoded result after reading the
   * operation's XML document in the request scope. A response with a success
   * status other than 200 fails before the operation interprets its body.
   *
   * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Response serialization)
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope)
   */
  const bindQueryCall =
    (service: AwsServiceDefinition) =>
    <I, O>(operation: QueryOperation<I, O>) => {
      const decode = Schema.decodeUnknownEffect(operation.output);

      return (input: unknown) =>
        prepareInput(operation, input).pipe(
          Effect.flatMap((payload) =>
            Effect.all({
              request: operation.makeRequest(
                payload,
                Effect.succeed(makeQueryHttpRequest),
              ),
              transport: forOperation(service, operation, payload),
            }),
          ),
          Effect.flatMap(({ request, transport: { client } }) =>
            HttpClient.withScope(client).execute(request),
          ),
          Effect.filterOrElse(
            ({ status }) => status === 200,
            (response) =>
              Effect.fail(
                new HttpClientError({
                  reason: new DecodeError({
                    request: response.request,
                    response,
                    description: "undeclared status code",
                  }),
                }),
              ),
          ),
          Effect.flatMap((response) => response.text),
          Effect.flatMap(decode),
          Effect.scoped,
          Effect.withSpan(operation.name),
        );
    };

  return bindQueryCall;
};

/**
 * The bindQueryOperation function keeps the generated request type on the
 * callable given to applications. The shared call can also accept a record
 * from the paginator, whose continuation token comes from a decoded response.
 */
export const bindQueryOperation =
  (bindQueryCall: ReturnType<typeof makeQueryCall>) =>
  (service: AwsServiceDefinition) =>
  <I, O>(operation: QueryOperation<I, O>) => {
    const call = bindQueryCall(service)(operation);

    return (input: I) => call(input);
  };

/**
 * The makeAwsQueryOperationClient factory binds generated Query calls to the
 * supplied transport and exposes each call with its modeled input type.
 */
export const makeAwsQueryOperationClient = (client: AwsClient["Service"]) => ({
  bindOperation: bindQueryOperation(makeQueryCall(client)),
});
