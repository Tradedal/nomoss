import { Buffer } from "node:buffer";
import { expect, layer } from "@effect/vitest";
import { AwsClient, awsClientLayer } from "@nomoss/aws";
import {
  AwsCredentials,
  AwsRegion,
  awsClientConfigLayerFromProvider,
  awsCredentialProviderLayer,
} from "@nomoss/aws/config";
import { AwsEventStream } from "@nomoss/aws/event-stream";
import {
  AwsRegionName,
  type AwsRestXmlStreamOperation,
  AwsServiceError,
} from "@nomoss/aws/model";
import { EventStreamCodec } from "@smithy/core/event-streams";
import { Effect, Layer, Option, Ref, Schema, Stream } from "effect";
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http";
import { HttpApiSchema } from "effect/http-api";
import { s3Service } from "../../providers/aws/sdk/generated/clients/s3/operations/GetBucketTagging/service.js";

const codec = new EventStreamCodec(
  (bytes) => new TextDecoder().decode(bytes),
  (text) => new TextEncoder().encode(text),
);

const csvRow = new TextEncoder().encode("SKU-001\n");

const records = codec.encode({
  headers: {
    ":message-type": { type: "string", value: "event" },
    ":event-type": { type: "string", value: "Records" },
  },
  body: csvRow,
});

const rejected = codec.encode({
  headers: {
    ":message-type": { type: "string", value: "error" },
    ":error-code": { type: "string", value: "InternalError" },
    ":error-message": { type: "string", value: "Query interrupted" },
  },
  body: new Uint8Array(),
});

const selectionInput = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String,
});

const selectObjectContent = {
  name: "SelectObjectContent",
  method: "POST",
  path: "/{Bucket}/{Key}",
  headers: {},
  errors: [],
  idempotencyTokens: [],
  pagination: {},
  input: selectionInput,
  requestFields: { params: selectionInput },
  output: HttpApiSchema.StreamUint8Array({
    contentType: "application/vnd.amazon.eventstream",
  }),
  restXml: {
    status: 200,
    body: false,
    successBody: "stream",
    query: { select: "", "select-type": "2" },
  },
} satisfies AwsRestXmlStreamOperation;

const selection = HttpClientRequest.post(
  "https://s3.us-west-2.amazonaws.com/reports/inventory.csv?select&select-type=2",
);

const inventoryConfiguration = Layer.provide(awsClientConfigLayerFromProvider, [
  awsCredentialProviderLayer(() =>
    Effect.succeed(
      Schema.decodeSync(AwsCredentials)({
        accessKeyId: "AKIDREPORTS",
        secretAccessKey: "fixture-reports-secret",
      }),
    ),
  ),
  Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
]);

const eventResponse = (
  request: HttpClientRequest.HttpClientRequest,
  body: ReadableStream<Uint8Array>,
) =>
  HttpClientResponse.fromWeb(
    request,
    new Response(body, {
      headers: {
        "content-type": "application/vnd.amazon.eventstream",
        "x-amz-request-id": "inventory-17",
      },
    }),
  );

const readSelection = Effect.fnUntraced(function* (
  source: Stream.Stream<Uint8Array>,
) {
  const reader = yield* AwsEventStream;
  const body = yield* Stream.toReadableStreamEffect(source);

  return reader.read(
    s3Service,
    selectObjectContent,
    eventResponse(selection, body),
  );
}, Stream.unwrap);

layer(AwsEventStream.layer)("Amazon Event Stream", (it) => {
  it.effect(
    "An import keeps complete records when the service rejects later messages",
    () =>
      Effect.gen(function* () {
        const received = yield* Ref.make("");

        const reply = Buffer.concat([records, rejected]);
        const split = records.byteLength - 2;

        const failure = yield* readSelection(
          Stream.make(
            reply.subarray(0, 2),
            reply.subarray(2, split),
            reply.subarray(split),
          ),
        ).pipe(
          Stream.runForEach(({ payload }) =>
            Ref.set(received, new TextDecoder().decode(payload)),
          ),
          Effect.flip,
        );

        expect(yield* Ref.get(received)).toBe("SKU-001\n");
        expect(AwsServiceError.hasCode("InternalError")(failure)).toBe(true);
        expect(failure).toMatchObject({
          statusCode: 200,
          operation: "SelectObjectContent",
          requestId: "inventory-17",
          message: "Query interrupted",
          retryable: false,
        });
      }),
  );

  it.effect(
    "An import sees a decoding failure when the response cuts off the next message",
    () =>
      Effect.gen(function* () {
        const failure = yield* readSelection(
          Stream.make(records, rejected.subarray(0, 3)),
        ).pipe(Stream.runDrain, Effect.flip);

        expect(failure).toMatchObject({
          _tag: "HttpClientError",
          reason: { _tag: "DecodeError", request: selection },
        });
      }),
  );

  it.effect(
    "An import receives no record from a message whose checksum fails",
    () =>
      Effect.gen(function* () {
        const received = yield* Ref.make(false);

        const damaged = Buffer.concat([
          records.subarray(0, -4),
          Buffer.alloc(4),
        ]);

        const failure = yield* readSelection(Stream.make(damaged)).pipe(
          Stream.runForEach(() => Ref.set(received, true)),
          Effect.flip,
        );

        expect(yield* Ref.get(received)).toBe(false);
        expect(failure).toMatchObject({
          _tag: "HttpClientError",
          reason: { _tag: "DecodeError" },
        });
      }),
  );

  it.effect(
    "A modeled rejection keeps the payload the operation needs to decode it",
    () =>
      Effect.gen(function* () {
        const payload = new TextEncoder().encode(
          "<ReadFailure><Message>Unavailable</Message></ReadFailure>",
        );
        const exception = codec.encode({
          headers: {
            ":message-type": { type: "string", value: "exception" },
            ":exception-type": { type: "string", value: "ReadFailure" },
            ":content-type": { type: "string", value: "application/xml" },
          },
          body: payload,
        });

        const failure = yield* readSelection(Stream.make(exception)).pipe(
          Stream.runDrain,
          Effect.flip,
        );

        expect(failure).toMatchObject({
          _tag: "AwsServiceError",
          code: "ReadFailure",
          eventPayload: payload,
        });
      }),
  );

  it.effect(
    "A clean close leaves the application's completion rule in charge",
    () =>
      Effect.gen(function* () {
        const events = yield* readSelection(Stream.make(records)).pipe(
          Stream.runCollect,
        );

        expect(events).toEqual([{ eventType: "Records", payload: csvRow }]);
      }),
  );

  it.effect(
    "A preview returns its record and releases an unfinished response",
    () =>
      Effect.gen(function* () {
        const released = yield* Ref.make(false);

        const preview = yield* readSelection(
          Stream.make(records).pipe(
            Stream.concat(Stream.never),
            Stream.ensuring(Ref.set(released, true)),
          ),
        ).pipe(Stream.runHead);

        expect(preview).toEqual(
          Option.some({ eventType: "Records", payload: csvRow }),
        );
        expect(yield* Ref.get(released)).toBe(true);
      }),
  );

  it.effect(
    "Taking one inventory record closes the AWS query response before the server finishes",
    () =>
      Effect.gen(function* () {
        const responseSignal = yield* Ref.make(Option.none<AbortSignal>());

        const http = HttpClient.make((request, _, signal) =>
          Effect.gen(function* () {
            yield* Ref.set(responseSignal, Option.some(signal));

            const unfinishedBody = new ReadableStream<Uint8Array>({
              start: (controller) => controller.enqueue(records),
            });

            return eventResponse(request, unfinishedBody);
          }),
        );

        const preview = yield* AwsClient.use((client) =>
          client
            .bindEventStreamOperation(s3Service)(selectObjectContent)({
              Bucket: "reports",
              Key: "inventory.csv",
            })
            .pipe(Stream.runHead),
        ).pipe(
          Effect.provide(
            Layer.provide(awsClientLayer, [
              inventoryConfiguration,
              Layer.succeed(HttpClient.HttpClient, http),
            ]),
          ),
        );

        expect(preview).toEqual(
          Option.some({ eventType: "Records", payload: csvRow }),
        );
        expect(
          Option.exists(
            yield* Ref.get(responseSignal),
            (signal) => signal.aborted,
          ),
        ).toBe(true);
      }),
  );
});
