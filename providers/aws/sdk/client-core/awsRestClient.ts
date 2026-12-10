import * as Effect from "effect/Effect";
import * as HttpClientResponse from "effect/http/HttpClientResponse";
import {
  type StreamUint8Array,
  type WithHeaders,
  withHeaders,
} from "effect/http-api/HttpApiSchema";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import {
  type AwsJsonEventStreamOperation,
  type AwsRestXmlStreamOperation,
  type AwsServiceDefinition,
  type AwsStreamingOutput,
} from "./awsClientModel.js";
import type { AwsClient, Operation } from "./awsClientService.js";
import type { readAwsEventStream } from "./awsEventStream.js";
import { makeAwsBufferedClient } from "./awsBufferedHttpClient.js";
import { paginateOperation } from "./awsPagination.js";
import {
  makeS3ExpressSessions,
  type S3ExpressSessionProvider,
  S3ExpressSessions,
} from "./awsS3ExpressSession.js";

type AwsStreamOperation =
  | AwsRestXmlStreamOperation
  | AwsJsonEventStreamOperation;

type StreamingOperation<
  I,
  Output extends AwsStreamingOutput,
> = AwsStreamOperation & {
  readonly input: Schema.Codec<I, unknown>;
  readonly output: Output;
};

type ResponseStream = HttpClientResponse.HttpClientResponse["stream"];
type StreamResult<Output extends AwsStreamingOutput> =
  Output extends WithHeaders<StreamUint8Array, infer Header>
    ? withHeaders<ResponseStream, Header["Type"]>
    : ResponseStream;

type StreamResponseDecoder<Output extends AwsStreamingOutput> = (
  response: HttpClientResponse.HttpClientResponse,
) => Effect.Effect<StreamResult<Output>, Schema.SchemaError>;

/**
 * The HTTP response owns the stream and its transport failures. A caller
 * can inspect modeled headers before it starts consuming the body.
 *
 * @see ../../../../refs/effect/packages/effect/src/http/HttpClientResponse.ts (stream)
 * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiSchema.ts (withHeaders)
 */
function compileStreamingResponse<Output extends AwsStreamingOutput>(
  output: Output,
): StreamResponseDecoder<Output>;
function compileStreamingResponse(output: AwsStreamingOutput) {
  const headers = Option.liftPredicate(
    output,
    (output): output is Exclude<AwsStreamingOutput, StreamUint8Array> =>
      "headers" in output,
  ).pipe(
    Option.map(({ headers }) =>
      Schema.decodeUnknownEffect(Schema.toCodecStringTree(headers)),
    ),
  );

  return (response: HttpClientResponse.HttpClientResponse) =>
    headers.pipe(
      Option.match({
        onNone: () => Effect.succeed(response.stream),
        onSome: (decode) =>
          Effect.map(decode(response.headers), (headers) =>
            withHeaders({ body: response.stream, headers }),
          ),
      }),
    );
}

export const makeAwsRestClient = (client: AwsClient["Service"]) => {
  const { bindCall, bindScopedCall, bindOperation } =
    makeAwsBufferedClient(client);

  /**
   * The bindStreamingOperation method supports callers that decide
   * whether to download an object from its headers. Keep the call and
   * any reads in the same scope. Leaving that scope releases the
   * response even when the caller skips the body.
   */
  const bindStreamingOperation =
    (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
    <I, Output extends AwsStreamingOutput>(
      operation: StreamingOperation<I, Output>,
    ) => {
      const call = bindCall(service, operation);
      const decode = compileStreamingResponse(operation.output);

      return (input: I) =>
        call(input).pipe(
          Effect.flatMap(({ accepted }) =>
            accepted().pipe(Effect.flatMap(decode)),
          ),
          Effect.withSpan(operation.name),
          Effect.provideService(
            S3ExpressSessions,
            Option.fromUndefinedOr(sessions),
          ),
        );
    };

  /**
   * A method bound by bindEventStreamOperation opens the response when
   * the caller starts reading. If the caller stops after one event, the
   * stream closes the response. An event name absent from the model
   * arrives as `$unknown`, with its original name and bytes.
   *
   * Generated event operations supply the reader for their framed
   * response. Other operation factories share the HTTP client without
   * loading the reader.
   *
   * @see ../../../../refs/smithy/docs/source-2.0/spec/streaming.rst (Client behavior)
   * @see ../../../../refs/effect/packages/effect/src/http/HttpClientResponse.ts (stream)
   * @see ../../../../refs/effect/packages/effect/src/Stream.ts (unwrap)
   */
  const bindEventStreamOperation =
    (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
    <I, Output extends AwsStreamingOutput, Event>(
      operation: StreamingOperation<I, Output>,
      events: Schema.Decoder<Event> & {
        readonly cases: Readonly<Record<string, Schema.Decoder<unknown>>>;
      },
      read: typeof readAwsEventStream,
    ) => {
      const call = bindCall(service, operation);
      const decode = compileStreamingResponse(operation.output);

      return (input: I) =>
        call(input).pipe(
          Effect.withSpan(operation.name),
          Effect.provideService(
            S3ExpressSessions,
            Option.fromUndefinedOr(sessions),
          ),
          Effect.flatMap(({ accepted, response }) =>
            accepted().pipe(
              Effect.flatMap(decode),
              Effect.map(() => response),
            ),
          ),
          Effect.map((response) =>
            read(service, operation.name, response).pipe(
              Stream.mapEffect((message) =>
                Match.value(Record.has(events.cases, message.eventType)).pipe(
                  Match.when(true, () => Schema.decodeEffect(events)(message)),
                  Match.orElse(() =>
                    Effect.succeed({
                      eventType: "$unknown" as const,
                      name: message.eventType,
                      payload: message.payload,
                    }),
                  ),
                ),
              ),
            ),
          ),
          Stream.unwrap,
        );
    };

  /**
   * The bindOperationPages method lets a generated client expose a
   * stream with the operation's input and output types. Running the
   * stream fails before the first request if its pagination metadata
   * does not identify both token fields.
   */
  const bindOperationPages =
    (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
    <I, O>(operation: Operation<I, O>) =>
    (input: I) =>
      paginateOperation(
        operation,
        input,
        bindScopedCall(service, operation),
      ).pipe(
        Stream.provideService(
          S3ExpressSessions,
          Option.fromUndefinedOr(sessions),
        ),
      );

  return {
    makeS3ExpressSessions,
    bindOperation,
    bindStreamingOperation,
    bindEventStreamOperation,
    bindOperationPages,
  };
};
