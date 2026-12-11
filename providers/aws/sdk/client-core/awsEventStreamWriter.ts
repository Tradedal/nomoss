import { concat as concatBytes } from "effect/Bytes";
import { now, toEpochMillis, type Utc } from "effect/DateTime";
import {
  type Effect,
  filterOrFail,
  flatMap,
  fnUntraced,
  gen,
  map,
} from "effect/Effect";
import { encode as encodeHex } from "effect/encoding/Hex";
import { toEntries } from "effect/Record";
import {
  decodeUnknownEffect,
  type Encoder,
  encodeEffect,
  encodeUnknownEffect,
  fromJsonString,
  Json,
  Record as RecordSchema,
  String as StringSchema,
} from "effect/Schema";
import {
  concat,
  make,
  mapAccumEffect,
  mapEffect,
  type Stream,
} from "effect/Stream";
import { AwsRequestError } from "./awsClientModel.js";
import { awsCrc32 } from "./awsCrc32.js";

const utf8 = new TextEncoder();
const encodeJson = encodeEffect(fromJsonString(Json));
const decodeEvent = decodeUnknownEffect(RecordSchema(StringSchema, Json));

/**
 * The eventStreamPayloadHash value identifies a request whose signature
 * starts a chain of signatures for the frames the application sends.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/middleware-eventstream/src/eventStreamHeaderMiddleware.ts
 */
export const eventStreamPayloadHash = "STREAMING-AWS4-HMAC-SHA256-EVENTS";

const headerName = (name: string, kind: number) => {
  const bytes = utf8.encode(name);

  return concatBytes([
    Uint8Array.of(bytes.byteLength),
    bytes,
    Uint8Array.of(kind),
  ]);
};

const variableHeader = (name: string, kind: number, value: Uint8Array) =>
  concatBytes([
    headerName(name, kind),
    Uint8Array.of(value.byteLength >>> 8, value.byteLength & 0xff),
    value,
  ]);

const stringHeader = (name: string, value: string) =>
  variableHeader(name, 7, utf8.encode(value));

/**
 * The frame helper supplies both checks that AWS uses before accepting an
 * event. The prelude checksum covers the two lengths. The message checksum
 * also covers the headers and payload.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format)
 */
const frame = fnUntraced(function* (headers: Uint8Array, payload: Uint8Array) {
  const bytes = new Uint8Array(16 + headers.byteLength + payload.byteLength);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, bytes.byteLength);
  view.setUint32(4, headers.byteLength);
  view.setUint32(8, yield* awsCrc32(bytes.subarray(0, 8)));
  bytes.set(headers, 12);
  bytes.set(payload, 12 + headers.byteLength);
  view.setUint32(bytes.byteLength - 4, yield* awsCrc32(bytes.subarray(0, -4)));

  return bytes;
});

/**
 * The encodeAwsInputEvents function fails the upload if an input does not
 * select exactly one modeled event. AWS uses that member's name to interpret
 * the JSON payload.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Events)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (mapEffect)
 */
export const encodeAwsInputEvents = <R>(
  input: Stream<unknown, unknown, R>,
  events: Encoder<unknown>,
) =>
  input.pipe(
    mapEffect((event) =>
      encodeUnknownEffect(events)(event).pipe(
        flatMap(decodeEvent),
        map(toEntries),
        filterOrFail(
          (entries) => entries.length === 1,
          () => new AwsRequestError({ message: "Supply one AWS event member" }),
        ),
        flatMap(([[name, value]]) => {
          const headers = concatBytes([
            stringHeader(":message-type", "event"),
            stringHeader(":event-type", name),
            stringHeader(":content-type", "application/json"),
          ]);

          return encodeJson(value).pipe(
            flatMap((json) => frame(headers, utf8.encode(json))),
          );
        }),
      ),
    ),
  );

/**
 * The signAwsInputEvents function starts the signature chain with the HTTP
 * request signature. AWS receives a signed empty frame when the application
 * finishes sending input, and it can send responses before that frame.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/eventstream-handler-node/src/EventSigningTransformStream.ts
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (mapAccumEffect)
 * @see ../../../../refs/effect/packages/effect/src/Bytes.ts (concat)
 */
export const signAwsInputEvents = <E>(
  input: Stream<Uint8Array, unknown>,
  seed: Uint8Array,
  sign: (
    date: Utc,
    priorSignature: string,
    headers: Uint8Array,
    payload: Uint8Array,
  ) => Effect<Uint8Array, E>,
) =>
  input.pipe(
    concat(make(new Uint8Array())),
    mapAccumEffect(
      () => encodeHex(seed),
      (priorSignature, payload) =>
        gen(function* () {
          const date = yield* now;
          const timestamp = new Uint8Array(8);
          new DataView(timestamp.buffer).setBigInt64(
            0,
            BigInt(toEpochMillis(date)),
          );
          const headers = concatBytes([headerName(":date", 8), timestamp]);
          const signature = yield* sign(date, priorSignature, headers, payload);
          const bytes = yield* frame(
            concatBytes([
              headers,
              variableHeader(":chunk-signature", 6, signature),
            ]),
            payload,
          );

          return [encodeHex(signature), [bytes]] as const;
        }),
    ),
  );
