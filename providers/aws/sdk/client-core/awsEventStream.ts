import { Buffer } from "node:buffer";
import { crc32 } from "node:zlib";
import { EventStreamCodec, type Message } from "@smithy/core/event-streams";
import {
  Chunk,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Result,
  Schema,
  Stream,
  Tuple,
} from "effect";
import { HttpClientError, type HttpClientResponse } from "effect/http";
import type {
  AwsHttpOperation,
  AwsServiceDefinition,
} from "./awsClientModel.js";
import {
  AwsResponseDecoder,
  awsResponseDecoderLayer,
} from "./awsResponseDecoder.js";

/**
 * The AwsEventMessage interface leaves payload decoding to the operation.
 * For example, an inventory import can write Records bytes directly and
 * apply an XML schema only when it needs a Stats event.
 */
export interface AwsEventMessage {
  readonly eventType: string;
  readonly payload: Uint8Array;
}

type EventResponse = HttpClientResponse.HttpClientResponse;

type ByteRead = {
  readonly parts: Chunk.Chunk<Uint8Array>;
  readonly pending: Uint8Array;
  readonly missing: number;
};

/**
 * A clean close from the AwsEventStream service means the response ended
 * between complete messages. The operation still decides whether the
 * application needs a final event before it reports completion.
 */
export class AwsEventStream extends Context.Service<AwsEventStream>()(
  "@nomoss/aws/client-core/awsEventStream",
  {
    make: Effect.gen(function* () {
      const errors = yield* AwsResponseDecoder;

      const utf8 = new TextDecoder("utf-8", { fatal: true });
      const encoder = new TextEncoder();
      const codec = new EventStreamCodec(
        (bytes) => utf8.decode(bytes),
        (text) => encoder.encode(text),
      );

      const preludeLength = 12;
      const checksumLength = 4;
      const empty: Uint8Array = new Uint8Array();

      const stringHeader = <Value extends Schema.Top>(value: Value) =>
        Schema.Struct({ type: Schema.Literal("string"), value });

      /**
       * The MessageHeaders schema lets the operation trust the name it
       * uses to choose a payload schema. A successful HTTP status does
       * not tell the operation whether a message carries an event or a
       * service rejection.
       *
       * @see Smithy Amazon Event Stream, Message Events and Error Events.
       */
      const MessageHeaders = Schema.Union([
        Schema.Struct({
          ":message-type": stringHeader(Schema.Literal("event")),
          ":event-type": stringHeader(Schema.NonEmptyString),
        }),
        Schema.Struct({
          ":message-type": stringHeader(Schema.Literal("error")),
          ":error-code": stringHeader(Schema.NonEmptyString),
          ":error-message": stringHeader(Schema.String),
        }),
        Schema.Struct({
          ":message-type": stringHeader(Schema.Literal("exception")),
          ":exception-type": stringHeader(Schema.NonEmptyString),
        }),
      ]);

      const invalidResponse = (
        response: EventResponse,
        description: string,
        cause?: unknown,
      ) =>
        new HttpClientError.HttpClientError({
          reason: new HttpClientError.DecodeError({
            request: response.request,
            response,
            description,
            cause,
          }),
        });

      /**
       * An HTTP chunk can contain parts of multiple messages. Any bytes
       * past the current read belong to the next read, even if the
       * application pauses after processing a single event.
       *
       * @see Effect Stream.mapAccum and Stream.takeUntil.
       */
      const readBytes = Effect.fnUntraced(function* (
        source: EventResponse["stream"],
        pending: Uint8Array,
        length: number,
      ) {
        const initial = (): ByteRead => ({
          parts: Chunk.empty(),
          pending: empty,
          missing: length,
        });

        return yield* source.pipe(
          Stream.prepend([pending]),
          Stream.filter((bytes) => bytes.byteLength > 0),
          Stream.mapAccum(initial, (read, bytes) => {
            const count = Math.min(read.missing, bytes.byteLength);

            const next: ByteRead = {
              parts: Chunk.append(read.parts, bytes.subarray(0, count)),
              pending: bytes.subarray(count),
              missing: read.missing - count,
            };

            return Tuple.make(next, [next]);
          }),
          Stream.takeUntil(({ missing }) => missing === 0),
          Stream.runLast,
          Effect.map(Option.getOrElse(initial)),
        );
      });

      /**
       * The prelude checksum covers the declared frame length. A damaged
       * length could make the reader wait for bytes that AWS never sent.
       *
       * @see Smithy Amazon Event Stream, Message Format.
       */
      const messageLength = Effect.fnUntraced(function* (
        response: EventResponse,
        prelude: Buffer,
      ) {
        const length = prelude.readUInt32BE(0);
        const headersLength = prelude.readUInt32BE(4);
        const checksum = prelude.readUInt32BE(8);

        const checksumMatches = crc32(prelude.subarray(0, 8)) === checksum;
        const fitsHeaders =
          length >= preludeLength + headersLength + checksumLength;

        return yield* Effect.succeed(length).pipe(
          Effect.filterOrFail(
            () => checksumMatches && fitsHeaders,
            () => invalidResponse(response, "Invalid event stream prelude"),
          ),
        );
      });

      /**
       * An import may write a Records event as soon as it receives it.
       * A failed checksum or a truncated frame must leave that event
       * out of the import.
       *
       * @see Smithy EventStreamCodec.decode.
       */
      const readFrame = Effect.fnUntraced(function* (
        response: EventResponse,
        source: EventResponse["stream"],
        prelude: ByteRead,
      ) {
        const prefix = Buffer.concat(Chunk.toReadonlyArray(prelude.parts));
        const length = yield* messageLength(response, prefix);

        const body = yield* readBytes(
          source,
          prelude.pending,
          length - preludeLength,
        ).pipe(
          Effect.filterOrFail(
            ({ missing }) => missing === 0,
            () => invalidResponse(response, "Truncated event stream message"),
          ),
        );

        const frame = Buffer.concat(
          Chunk.toReadonlyArray(Chunk.prepend(body.parts, prefix)),
          length,
        );

        return yield* Effect.try({
          try: () => Tuple.make(codec.decode(frame), body.pending),
          catch: (cause) =>
            invalidResponse(response, "Invalid event stream message", cause),
        });
      });

      /**
       * Even the first byte of a new prelude commits the response to
       * another frame. A close before the prelude is complete is a
       * decoding failure.
       */
      const readMessage = Effect.fnUntraced(function* (
        response: EventResponse,
        source: EventResponse["stream"],
        pending: Uint8Array,
      ) {
        const prelude = yield* readBytes(source, pending, preludeLength);

        return yield* Match.value(prelude.missing).pipe(
          Match.when(preludeLength, () => Effect.undefined),
          Match.when(0, () => readFrame(response, source, prelude)),
          Match.orElse(() =>
            Effect.fail(
              invalidResponse(response, "Truncated event stream prelude"),
            ),
          ),
        );
      });

      /**
       * The operation selects its payload schema by event name. A modeled
       * rejection keeps its original bytes for the same reason.
       *
       * @see Smithy Amazon Event Stream, Message Events and Modeled Error Events.
       */
      const decodeMessage = Effect.fnUntraced(function* (
        service: AwsServiceDefinition,
        operation: AwsHttpOperation,
        response: EventResponse,
        message: Message,
      ) {
        const headers = yield* Schema.decodeUnknownEffect(MessageHeaders)(
          message.headers,
        ).pipe(
          Effect.mapError((cause) =>
            invalidResponse(response, "Invalid event stream headers", cause),
          ),
        );

        const event = Match.value(headers).pipe(
          Match.when({ ":message-type": { value: "event" } }, (event) => {
            const value: AwsEventMessage = {
              eventType: event[":event-type"].value,
              payload: message.body,
            };

            return Result.succeed(value);
          }),
          Match.when({ ":message-type": { value: "error" } }, (event) =>
            Result.fail({
              code: event[":error-code"].value,
              message: event[":error-message"].value,
            }),
          ),
          Match.when({ ":message-type": { value: "exception" } }, (event) => {
            const code = event[":exception-type"].value;

            return Result.fail({
              code,
              message: `${operation.name} failed during event delivery (${code})`,
              payload: message.body,
            });
          }),
          Match.exhaustive,
        );

        return yield* event.pipe(
          Result.mapError((rejection) =>
            errors.eventError(service, operation, response, rejection),
          ),
          Effect.fromResult,
        );
      });

      /**
       * Use read within the scope that opened the response. AWS can
       * reject the stream after sending records, so the application may
       * receive an AwsServiceError after it has started writing them.
       * A damaged message fails with an HTTP decoding error.
       *
       * @see Effect Stream.toPull and Stream.unfold.
       */
      const read = (
        service: AwsServiceDefinition,
        operation: AwsHttpOperation,
        response: EventResponse,
      ) =>
        response.stream.pipe(
          Stream.rechunk(1),
          Stream.toPull,
          Effect.map((pull) => {
            const source = Stream.fromPull(Effect.succeed(pull));

            return Stream.unfold(empty, (pending) =>
              readMessage(response, source, pending),
            ).pipe(
              Stream.mapEffect((message) =>
                decodeMessage(service, operation, response, message),
              ),
            );
          }),
          Stream.unwrap,
        );

      return { read };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsEventStream,
    AwsEventStream.make,
  ).pipe(Layer.provide(awsResponseDecoderLayer));
}
