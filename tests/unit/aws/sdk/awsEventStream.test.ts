import { Buffer } from "node:buffer";
import { expect, it, layer } from "@effect/vitest";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { s3Service } from "@nomoss/aws-sdk/s3/service";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  AwsCredentials,
  AwsRegion,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import { AwsRegionName, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Deferred, Effect, Layer, Option, Ref, Schema, Stream } from "effect";
import { HttpClient, HttpClientRequest, HttpClientResponse } from "effect/http";

const csvRow = new TextEncoder().encode("SKU-001\n");

// These fixtures retain the original Smithy-encoded bytes, including both CRCs.
// The Records frame carries binary metadata before the event name.
// See ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format and Headers Format).
const records = Buffer.from(
  "AAAAUwAAADurmoNWDTptZXNzYWdlLXR5cGUHAAVldmVudAhtZXRhZGF0YQYAAwABAgs6ZXZlbnQtdHlwZQcAB1JlY29yZHNTS1UtMDAxCoSS2Ds=",
  "base64",
);
const rejected = Buffer.from(
  "AAAAZQAAAFUv8YIvDTptZXNzYWdlLXR5cGUHAAVlcnJvcgs6ZXJyb3ItY29kZQcADUludGVybmFsRXJyb3IOOmVycm9yLW1lc3NhZ2UHABFRdWVyeSBpbnRlcnJ1cHRlZF6nfkg=",
  "base64",
);
const exception = Buffer.from(
  "AAAAoQAAAFhN1bCJDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwALUmVhZEZhaWx1cmUNOmNvbnRlbnQtdHlwZQcAD2FwcGxpY2F0aW9uL3htbDxSZWFkRmFpbHVyZT48TWVzc2FnZT5VbmF2YWlsYWJsZTwvTWVzc2FnZT48L1JlYWRGYWlsdXJlPhJZCAE=",
  "base64",
);
const progress = Buffer.from(
  "AAAAcQAAAC3kT0pjDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcACFByb2dyZXNzPFByb2dyZXNzPjxCeXRlc1NjYW5uZWQ+MTI8L0J5dGVzU2Nhbm5lZD48L1Byb2dyZXNzPngb/MU=",
  "base64",
);
const stats = Buffer.from(
  "AAAAaQAAACoquwODDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcABVN0YXRzPFN0YXRzPjxCeXRlc1JldHVybmVkPjg8L0J5dGVzUmV0dXJuZWQ+PC9TdGF0cz4Vt73m",
  "base64",
);
const lambdaPayload = Buffer.from(
  "AAAAbQAAAFqPPtR/DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADFBheWxvYWRDaHVuaw06Y29udGVudC10eXBlBwAYYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtAP8KGnWqmA==",
  "base64",
);
const lambdaComplete = Buffer.from(
  "AAAAnwAAAFRacvpFDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADkludm9rZUNvbXBsZXRlDTpjb250ZW50LXR5cGUHABBhcHBsaWNhdGlvbi9qc29ueyJFcnJvckNvZGUiOiJVbmhhbmRsZWQiLCJFcnJvckRldGFpbHMiOiJGdW5jdGlvbiBzdG9wcGVkIn1fJZZ6",
  "base64",
);

const selectionInput = {
  Bucket: "reports",
  Key: "inventory.csv",
  Expression: "SELECT * FROM S3Object",
  ExpressionType: "SQL",
  InputSerialization: { CSV: {} },
  OutputSerialization: { CSV: {} },
} as const;

const selection = HttpClientRequest.post(
  "https://s3.us-west-2.amazonaws.com/reports/inventory.csv?select&select-type=2",
);

const eventStreamConfiguration = Layer.provide(
  awsClientConfigLayerFromProvider,
  [
    awsCredentialProviderLayer(() =>
      Effect.succeed(
        Schema.decodeSync(AwsCredentials)({
          accessKeyId: "AKIDREPORTS",
          secretAccessKey: "fixture-reports-secret",
        }),
      ),
    ),
    Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
  ],
);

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
    "SelectObjectContent",
    eventResponse(selection, body),
  );
}, Stream.unwrap);

layer(AwsEventStream.layer)("Amazon Event Stream", (it) => {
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
});

const readInventory = (http: HttpClient.HttpClient) =>
  makeS3Client.pipe(
    Effect.map(({ selectObjectContent }) =>
      selectObjectContent(selectionInput),
    ),
    Effect.provide(
      Layer.provide(awsClientLayer, [
        eventStreamConfiguration,
        Layer.succeed(HttpClient.HttpClient, http),
      ]),
    ),
    Stream.unwrap,
  );

it.effect(
  "An S3 selection reports bytes scanned before final bytes returned",
  () =>
    Effect.gen(function* () {
      const http = HttpClient.make((request) =>
        Stream.make(progress, stats).pipe(
          Stream.toReadableStreamEffect<Uint8Array>(),
          Effect.map((body) => eventResponse(request, body)),
        ),
      );

      expect(yield* readInventory(http).pipe(Stream.runCollect)).toEqual([
        { eventType: "Progress", payload: { BytesScanned: 12 } },
        { eventType: "Stats", payload: { BytesReturned: 8 } },
      ]);
    }),
);

it.effect(
  "A Lambda invocation delivers response bytes before it reports the function error",
  () =>
    Deferred.make<void>().pipe(
      Effect.flatMap((payloadRead) => {
        // The function sends a partial result and only later fails. The
        // application must be able to read that result before completion.
        const http = HttpClient.make((request) =>
          Stream.make(
            lambdaPayload.subarray(0, 23),
            lambdaPayload.subarray(23),
          ).pipe(
            Stream.concat(
              Stream.fromEffect(
                Deferred.await(payloadRead).pipe(
                  Effect.map(() => lambdaComplete),
                ),
              ),
            ),
            Stream.toReadableStreamEffect<Uint8Array>(),
            Effect.map((body) =>
              HttpClientResponse.fromWeb(
                request,
                new Response(body, {
                  headers: {
                    "content-type": "application/vnd.amazon.eventstream",
                    "x-amz-executed-version": "12",
                  },
                }),
              ),
            ),
          ),
        );

        return Effect.gen(function* () {
          const lambda = yield* makeLambdaClient;
          const result = yield* lambda.invokeWithResponseStream({
            FunctionName: "report",
          });

          expect(result.ExecutedVersion).toBe("12");
          const events = yield* result.EventStream.pipe(
            Stream.tap((event) =>
              Deferred.succeed(payloadRead, undefined).pipe(
                Effect.when(Effect.succeed(event.eventType === "PayloadChunk")),
                Effect.asVoid,
              ),
            ),
            Stream.runCollect,
          );

          expect(events).toEqual([
            {
              eventType: "PayloadChunk",
              payload: { Payload: Uint8Array.of(0, 255, 10) },
            },
            {
              eventType: "InvokeComplete",
              payload: {
                ErrorCode: "Unhandled",
                ErrorDetails: "Function stopped",
              },
            },
          ]);
        }).pipe(
          Effect.scoped,
          Effect.provide(
            Layer.provide(awsClientLayer, [
              eventStreamConfiguration,
              Layer.succeed(HttpClient.HttpClient, http),
            ]),
          ),
        );
      }),
    ),
);

it.effect(
  "An import keeps complete records when the service rejects later messages",
  () =>
    Effect.gen(function* () {
      const received = yield* Ref.make("");

      const reply = Buffer.concat([records, rejected]);
      const split = records.byteLength - 2;

      const http = HttpClient.make((request) =>
        Stream.make(
          reply.subarray(0, 2),
          reply.subarray(2, split),
          reply.subarray(split),
        ).pipe(
          Stream.toReadableStreamEffect<Uint8Array>(),
          Effect.map((body) => eventResponse(request, body)),
        ),
      );

      const failure = yield* readInventory(http).pipe(
        Stream.runForEach((event) =>
          Option.liftPredicate(
            event,
            (message) => message.eventType === "Records",
          ).pipe(
            Option.map(({ payload }) =>
              Ref.set(received, new TextDecoder().decode(payload)),
            ),
            Effect.transposeOption,
            Effect.asVoid,
          ),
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

      const preview = yield* readInventory(http).pipe(Stream.runHead);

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
