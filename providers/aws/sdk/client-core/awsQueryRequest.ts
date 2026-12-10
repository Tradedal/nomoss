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
 * AWS Query submits the fields as a form. EC2 Query signs the RFC 3986
 * representation, which the text body sends unchanged.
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

export const makeQueryCall = ({
  forOperation,
  prepareInput,
}: AwsClient["Service"]) => {
  /**
   * AWS Query replies carry the operation result inside a single XML
   * document. Read that document inside the request scope before returning
   * the decoded value to the caller.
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

const makeQueryOperation =
  (bindQueryCall: ReturnType<typeof makeQueryCall>) =>
  (service: AwsServiceDefinition) =>
  <I, O>(operation: QueryOperation<I, O>) => {
    const call = bindQueryCall(service)(operation);

    return (input: I) => call(input);
  };

export const makeAwsQueryOperationClient = (client: AwsClient["Service"]) => ({
  bindOperation: makeQueryOperation(makeQueryCall(client)),
});
