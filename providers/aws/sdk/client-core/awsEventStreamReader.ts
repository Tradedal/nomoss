import * as Chunk from "effect/Chunk";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as HashMap from "effect/HashMap";
import * as HttpClientError from "effect/http/HttpClientError";
import type * as HttpClientResponse from "effect/http/HttpClientResponse";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import * as Tuple from "effect/Tuple";
import type { AwsServiceDefinition } from "./awsClientModel.js";
import { awsCrc32 } from "./awsCrc32.js";
import type { AwsEventMessage } from "./awsEventStream.js";
import { awsEventError } from "./awsResponseDecoder.js";

type EventResponse = HttpClientResponse.HttpClientResponse;

type EventStreamMessage = {
  readonly headers: Readonly<Record<string, string | undefined>>;
  readonly body: Uint8Array;
};

class InvalidEventStreamHeader extends Data.TaggedError(
  "InvalidEventStreamHeader",
)<{ readonly message: string }> {}

const stringHeaderType = 7;
const binaryHeaderType = 6;
const headerValueLengths: ReadonlyArray<number | undefined> = [
  0,
  0,
  1,
  2,
  4,
  8,
  undefined,
  undefined,
  8,
  16,
];

/**
 * The decodeHeaders helper reads the string values that select an event or
 * rejection. It checks the length of each value so valid binary metadata
 * can precede a dispatch header without affecting how the message is routed.
 * Header names must be nonempty and unique within the message.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Headers Format and Amazon Event Semantics)
 * @see ../../../../node_modules/effect/src/Stream.ts (unfold and runFoldEffect)
 */
const decodeHeaders = (
  bytes: Uint8Array,
  utf8: InstanceType<typeof TextDecoder>,
) => {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  return Stream.unfold(0, (offset) =>
    Effect.gen(function* () {
      const { name, type, start, valueLength } = yield* Effect.try(() => {
        const nameStart = offset + 1;
        const typeOffset = nameStart + view.getUint8(offset);
        const type = view.getUint8(typeOffset);
        const name = utf8.decode(bytes.subarray(nameStart, typeOffset));
        const [start, valueLength] = Match.value(type).pipe(
          Match.whenOr(binaryHeaderType, stringHeaderType, () =>
            Tuple.make(typeOffset + 3, view.getUint16(typeOffset + 1)),
          ),
          Match.orElse((type) =>
            Tuple.make(typeOffset + 1, headerValueLengths[type]),
          ),
        );

        return { name, type, start, valueLength };
      });

      const length = yield* Effect.succeed(valueLength).pipe(
        Effect.filterOrFail(
          (length): length is number =>
            length !== undefined &&
            name.length > 0 &&
            start + length <= bytes.length,
          () =>
            new InvalidEventStreamHeader({
              message: "Invalid event stream header name, type, or length",
            }),
        ),
      );
      const end = start + length;

      const value = yield* Effect.try(() =>
        Match.value(type).pipe(
          Match.when(stringHeaderType, () =>
            utf8.decode(bytes.subarray(start, end)),
          ),
          Match.orElse(() => undefined),
        ),
      );

      return Tuple.make(Tuple.make(name, value), end);
    }).pipe(
      Effect.when(Effect.succeed(offset < bytes.length)),
      Effect.map(Option.getOrUndefined),
    ),
  ).pipe(
    Stream.runFoldEffect(
      () => HashMap.empty<string, string | undefined>(),
      (headers, [name, value]) =>
        Effect.succeed(headers).pipe(
          Effect.filterOrFail(
            () => !HashMap.has(headers, name),
            () =>
              new InvalidEventStreamHeader({
                message: "Repeated event stream header",
              }),
          ),
          Effect.map(HashMap.set(name, value)),
        ),
    ),
    Effect.map(Record.fromEntries),
  );
};

const copyParts = (
  target: Uint8Array,
  offset: number,
  parts: Chunk.Chunk<Uint8Array>,
) =>
  Chunk.reduce(parts, offset, (position, part) => {
    target.set(part, position);

    return position + part.byteLength;
  });

type ByteRead = {
  readonly parts: Chunk.Chunk<Uint8Array>;
  readonly pending: Uint8Array;
  readonly missing: number;
};

const makeReader = () => {
  const utf8 = new TextDecoder("utf-8", { fatal: true });

  const preludeLength = 12;
  const checksumLength = 4;
  const empty: Uint8Array = new Uint8Array();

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
      ":message-type": Schema.Literal("event"),
      ":event-type": Schema.NonEmptyString,
    }),
    Schema.Struct({
      ":message-type": Schema.Literal("error"),
      ":error-code": Schema.NonEmptyString,
      ":error-message": Schema.String,
    }),
    Schema.Struct({
      ":message-type": Schema.Literal("exception"),
      ":exception-type": Schema.NonEmptyString,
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
    prelude: Uint8Array,
  ) {
    const view = new DataView(
      prelude.buffer,
      prelude.byteOffset,
      prelude.byteLength,
    );
    const length = view.getUint32(0);
    const headersLength = view.getUint32(4);
    const checksum = view.getUint32(8);

    const actualChecksum = yield* awsCrc32(prelude.subarray(0, 8));
    const fitsHeaders =
      length >= preludeLength + headersLength + checksumLength;

    return yield* Effect.succeed(length).pipe(
      Effect.filterOrFail(
        () => actualChecksum === checksum && fitsHeaders,
        () => invalidResponse(response, "Invalid event stream prelude"),
      ),
    );
  });

  /**
   * An import may write a Records event as soon as it receives it.
   * A failed checksum or a truncated frame must leave that event
   * out of the import.
   *
   * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format)
   * @see ../../../../node_modules/effect/src/Effect.ts (filterOrFail)
   */
  const readFrame = Effect.fnUntraced(function* (
    response: EventResponse,
    source: EventResponse["stream"],
    prelude: ByteRead,
  ) {
    const prefix = new Uint8Array(preludeLength);
    copyParts(prefix, 0, prelude.parts);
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

    const frame = new Uint8Array(length);
    frame.set(prefix);
    copyParts(frame, preludeLength, body.parts);

    const frameView = new DataView(frame.buffer);
    const headersEnd = preludeLength + frameView.getUint32(4);
    const payloadEnd = length - checksumLength;

    return yield* awsCrc32(frame.subarray(0, payloadEnd)).pipe(
      Effect.filterOrFail(
        (checksum) => checksum === frameView.getUint32(payloadEnd),
        () =>
          invalidResponse(response, "Invalid event stream message checksum"),
      ),
      Effect.flatMap(() =>
        decodeHeaders(frame.subarray(preludeLength, headersEnd), utf8).pipe(
          Effect.mapError((cause) =>
            invalidResponse(response, "Invalid event stream headers", cause),
          ),
        ),
      ),
      Effect.map((headers) => {
        const message: EventStreamMessage = {
          headers,
          body: frame.subarray(headersEnd, payloadEnd),
        };

        return Tuple.make(message, body.pending);
      }),
    );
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
    operation: string,
    response: EventResponse,
    message: EventStreamMessage,
  ) {
    const headers = yield* Schema.decodeUnknownEffect(MessageHeaders)(
      message.headers,
    ).pipe(
      Effect.mapError((cause) =>
        invalidResponse(response, "Invalid event stream headers", cause),
      ),
    );

    const event = Match.value(headers).pipe(
      Match.when({ ":message-type": "event" }, (event) => {
        const value: AwsEventMessage = {
          eventType: event[":event-type"],
          payload: message.body,
        };

        return Result.succeed(value);
      }),
      Match.when({ ":message-type": "error" }, (event) =>
        Result.fail({
          code: event[":error-code"],
          message: event[":error-message"],
        }),
      ),
      Match.when({ ":message-type": "exception" }, (event) => {
        const code = event[":exception-type"];

        return Result.fail({
          code,
          message: `${operation} failed during event delivery (${code})`,
          payload: message.body,
        });
      }),
      Match.exhaustive,
    );

    return yield* event.pipe(
      Result.mapError((rejection) =>
        awsEventError(service, operation, response, rejection),
      ),
      Effect.fromResult,
    );
  });

  return (
    service: AwsServiceDefinition,
    operation: string,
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
};

/**
 * Read within the scope that opened the response. AWS can reject the
 * stream after sending records, so the application may receive an
 * AwsServiceError after it starts writing records. A truncated or damaged
 * message fails with an HTTP decoding error.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (toPull and unfold)
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format and Error Events)
 */
export const readAwsEventStream = /* @__PURE__ */ makeReader();
