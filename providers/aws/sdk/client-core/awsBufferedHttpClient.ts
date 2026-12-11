import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import {
  type AwsOperation,
  AwsRequestError,
  type AwsServiceDefinition,
} from "./awsClientModel.js";
import type { AwsClient, Operation } from "./awsClientService.js";
import { compileAwsHttpApi, compileAwsResponse } from "./awsHttpCodec.js";
import { AwsHttpVersion } from "./awsHttpVersion.js";
import {
  type S3ExpressSessionProvider,
  S3ExpressSessions,
} from "./awsS3ExpressSession.js";

export const makeAwsBufferedClient = ({
  forOperation,
  prepareInput,
}: AwsClient["Service"]) => {
  /**
   * The bindCall helper accepts a stream body for operations that also allow
   * a buffered upload with the same media type. Keep the call's scope open
   * until the application finishes reading the response stream.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope)
   * @see ../../../../refs/effect/packages/effect/src/http/HttpBody.ts (stream)
   */
  const bindCall = (service: AwsServiceDefinition, operation: AwsOperation) => {
    const binding = Option.fromUndefinedOr(operation.requestFields).pipe(
      Option.map((fields) => ({
        buffered: compileAwsHttpApi(operation, fields),
        streaming: Option.fromUndefinedOr(fields.streamPayload).pipe(
          Option.map(({ schema, ...stream }) => ({
            ...stream,
            ...compileAwsHttpApi(operation, fields, schema),
          })),
        ),
      })),
    );

    return Effect.fnUntraced(function* (input: unknown) {
      const { buffered, streaming } = yield* Effect.fromOption(
        binding,
        () =>
          new AwsRequestError({
            message: `${operation.name} needs generated AWS request codecs`,
          }),
      );
      const payload = yield* prepareInput(operation, input);
      const { client } = yield* forOperation(service, operation, payload);
      const request = yield* streaming.pipe(
        Option.match({
          onNone: () => buffered.encodeRequest(payload, payload),
          onSome: (upload) =>
            // biome-ignore lint/plugin/prevent-dynamic-imports: Only operations with streaming uploads need the upload codec.
            Effect.promise(() => import("./awsStreamingUpload.js")).pipe(
              Effect.flatMap(({ chooseUpload }) =>
                chooseUpload(payload, upload, () =>
                  buffered.encodeRequest(payload, payload),
                ),
              ),
            ),
        }),
      );
      const response = yield* HttpClient.withScope(client)
        .execute(request)
        .pipe(
          Effect.provideService(
            AwsHttpVersion,
            Option.fromUndefinedOr(operation.httpVersion),
          ),
        );

      return { response, accepted: () => buffered.acceptResponse(response) };
    });
  };

  /**
   * The decodeBodylessResponse operation checks the success status before
   * decoding modeled headers. Completing a HEAD response lets Node return
   * its connection to the pool before the request scope ends.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope)
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClientResponse.ts (arrayBuffer)
   */
  const decodeBodylessResponse = Effect.fn("AwsClient.decodeBodylessResponse")(
    <O>(
      response: HttpClientResponse.HttpClientResponse,
      output: Schema.Decoder<O>,
      status: number | readonly number[],
      body: "empty" | "headers",
    ) =>
      HttpClientResponse.filterStatus(response, (code) =>
        Arr.contains(Arr.ensure(status), code),
      ).pipe(
        Effect.tap((response) =>
          Effect.suspend(() => response.arrayBuffer).pipe(
            Effect.when(Effect.succeed(response.request.method === "HEAD")),
          ),
        ),
        Effect.map(({ headers }) =>
          Match.value(body).pipe(
            Match.when("headers", () => ({ body: undefined, headers })),
            Match.when("empty", () => undefined),
            Match.exhaustive,
          ),
        ),
        Effect.flatMap(Schema.decodeUnknownEffect(output)),
      ),
  );

  /**
   * The bindScopedCall helper releases the HTTP response before the decoded
   * result reaches the caller. HeadObject reads metadata from response headers,
   * and a modeled response code takes its value from the HTTP status.
   *
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope)
   * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpResponseCode)
   */
  const bindScopedCall = <I, O>(
    service: AwsServiceDefinition,
    operation: Operation<I, O>,
  ) => {
    const call = bindCall(service, operation);
    const decode = compileAwsResponse(
      operation.output,
      operation.rest?.textResponse,
    );
    const bodyless = Match.value(operation.restXml).pipe(
      Match.when({ successBody: Match.is("empty", "headers") }, (rest) =>
        Option.some(rest),
      ),
      Match.orElse(() => Option.none()),
    );
    const responseCode = Option.fromUndefinedOr(operation.rest?.responseCode);
    const readBodyless = (
      input: unknown,
      { status, successBody }: Option.Option.Value<typeof bodyless>,
    ) =>
      call(input).pipe(
        Effect.flatMap(({ response }) =>
          decodeBodylessResponse(
            response,
            operation.output,
            status,
            successBody,
          ),
        ),
      );

    const readResponseCode = (input: unknown, member: string) =>
      call(input).pipe(
        Effect.flatMap(({ accepted, response }) =>
          accepted().pipe(
            Effect.flatMap((response) =>
              Match.value(operation.rest?.responseCodeOnly).pipe(
                Match.when(true, () => Effect.undefined),
                Match.orElse(() => decode(response)),
              ),
            ),
            Effect.flatMap((output) =>
              Schema.decodeUnknownEffect(Schema.toType(operation.output))({
                ...output,
                [member]: response.status,
              }),
            ),
          ),
        ),
      );

    return (input: unknown) =>
      bodyless.pipe(
        Option.map((binding) => readBodyless(input, binding)),
        Option.orElse(() =>
          Option.map(responseCode, (member) => readResponseCode(input, member)),
        ),
        Option.getOrElse(() =>
          call(input).pipe(
            Effect.flatMap(({ accepted }) =>
              accepted().pipe(Effect.flatMap(decode)),
            ),
          ),
        ),
        Effect.scoped,
        Effect.withSpan(operation.name),
      );
  };

  /**
   * The bindOperation method lets a generated client bind an operation
   * before a caller has input. When the caller runs the Effect returned
   * by the bound method, its trace uses the Smithy operation name.
   */
  const bindOperation =
    (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
    <I, O>(operation: Operation<I, O>) => {
      const call = bindScopedCall(service, operation);

      return (input: I) =>
        call(input).pipe(
          Effect.provideService(
            S3ExpressSessions,
            Option.fromUndefinedOr(sessions),
          ),
        );
    };

  return { bindCall, bindScopedCall, bindOperation };
};
