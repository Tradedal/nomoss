import { Buffer } from "node:buffer";
import { createServer } from "node:http2";
import { NodeHttpServer } from "@effect/platform-node";
import { expect, it } from "@effect/vitest";
import { awsClientNodeHttp2Layer } from "@nomoss/aws-http-node/http2";
import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import { awsEnvironmentCredentialProviderLayer } from "@nomoss/aws-sdk-core/config";
import {
  ConfigProvider,
  Deferred,
  Effect,
  Match,
  Option,
  Ref,
  Stream,
} from "effect";
import { HttpServer, HttpServerRequest, HttpServerResponse } from "effect/http";

// Fixed AWS event frames carry two record deliveries and a subsequent key error.
// See ../../../../refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Message Format).
const first = Buffer.from(
  "AAAA9AAAAFskL6GIDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAFVN1YnNjcmliZVRvU2hhcmRFdmVudA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsiUmVjb3JkcyI6W3siU2VxdWVuY2VOdW1iZXIiOiIxMSIsIlBhcnRpdGlvbktleSI6InJlcG9ydHMiLCJEYXRhIjoiWm1seWMzUT0ifV0sIkNvbnRpbnVhdGlvblNlcXVlbmNlTnVtYmVyIjoiMTEiLCJNaWxsaXNCZWhpbmRMYXRlc3QiOjB9wBliGg==",
  "base64",
);
const second = Buffer.from(
  "AAAA9AAAAFskL6GIDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAFVN1YnNjcmliZVRvU2hhcmRFdmVudA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsiUmVjb3JkcyI6W3siU2VxdWVuY2VOdW1iZXIiOiIxMiIsIlBhcnRpdGlvbktleSI6InJlcG9ydHMiLCJEYXRhIjoiYzJWamIyNWsifV0sIkNvbnRpbnVhdGlvblNlcXVlbmNlTnVtYmVyIjoiMTIiLCJNaWxsaXNCZWhpbmRMYXRlc3QiOjB90Wtc0Q==",
  "base64",
);
const keyError = Buffer.from(
  "AAAAogAAAGbLFNfyDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwAYS01TQWNjZXNzRGVuaWVkRXhjZXB0aW9uDTpjb250ZW50LXR5cGUHABBhcHBsaWNhdGlvbi9qc29ueyJtZXNzYWdlIjoiQ2Fubm90IGRlY3J5cHQgdGhlIG5leHQgcmVjb3JkIn39XSgs",
  "base64",
);

const kinesisServer = NodeHttpServer.layer(createServer, {
  host: "127.0.0.1",
  port: 0,
});

const subscribe = (body: Stream.Stream<Uint8Array>) =>
  Effect.gen(function* () {
    const server = yield* HttpServer.HttpServer;
    yield* server.serve(
      HttpServerRequest.HttpServerRequest.use((request) => {
        const accepted =
          request.headers["x-amz-target"] ===
            "Kinesis_20131202.SubscribeToShard" &&
          request.headers.authorization?.includes(
            "/us-west-2/kinesis/aws4_request",
          ) === true;

        return Effect.succeed(
          Match.value(accepted).pipe(
            Match.when(true, () =>
              HttpServerResponse.stream(body, {
                contentType: "application/vnd.amazon.eventstream",
              }),
            ),
            Match.orElse(() => HttpServerResponse.empty({ status: 403 })),
          ),
        );
      }),
    );

    const settings = ConfigProvider.fromUnknown({
      AWS_ACCESS_KEY_ID: "AKIDCONSUMER",
      AWS_SECRET_ACCESS_KEY: "fixture-consumer-secret",
      AWS_ENDPOINT_URL: HttpServer.formatAddress(server.address),
      AWS_REGION: "us-west-2",
      AWS_MAX_ATTEMPTS: "1",
    });

    return makeKinesisClient.pipe(
      Effect.map(({ subscribeToShard }) =>
        subscribeToShard({
          ConsumerARN:
            "arn:aws:kinesis:us-west-2:123456789012:stream/reports/consumer/report-reader:1767225600",
          ShardId: "shardId-000000000000",
          StartingPosition: { Type: "TRIM_HORIZON" },
        }),
      ),
      Stream.unwrap,
      Stream.provide(awsClientNodeHttp2Layer),
      Stream.provide(awsEnvironmentCredentialProviderLayer),
      Stream.provideService(ConfigProvider.ConfigProvider, settings),
    );
  }).pipe(Stream.unwrap);

it.live(
  "A report subscriber can keep its last delivered record when Kinesis revokes access to the next one",
  () =>
    Effect.gen(function* () {
      const received = yield* Ref.make<ReadonlyArray<string>>([]);
      const failure = yield* subscribe(
        Stream.make(first, second, keyError),
      ).pipe(
        Stream.runForEach((event) =>
          Option.liftPredicate(
            event,
            (message) => message.eventType === "SubscribeToShardEvent",
          ).pipe(
            Option.map(({ payload }) =>
              Ref.update(received, (sequences) => [
                ...sequences,
                payload.ContinuationSequenceNumber,
              ]),
            ),
            Effect.transposeOption,
            Effect.asVoid,
          ),
        ),
        Effect.flip,
      );

      expect(yield* Ref.get(received)).toEqual(["11", "12"]);
      expect(failure).toMatchObject({
        _tag: "AwsServiceError",
        operation: "SubscribeToShard",
        code: "KMSAccessDeniedException",
        eventPayload: new TextEncoder().encode(
          '{"message":"Cannot decrypt the next record"}',
        ),
      });
    }).pipe(Effect.provide(kinesisServer)),
);

it.live(
  "Stopping after a Kinesis preview releases the unfinished HTTP/2 response",
  () =>
    Effect.gen(function* () {
      const released = yield* Deferred.make<void>();
      const unfinished = Stream.make(first).pipe(
        Stream.concat(Stream.never),
        Stream.ensuring(Deferred.succeed(released, undefined)),
      );

      const preview = yield* subscribe(unfinished).pipe(Stream.runHead);

      expect(preview).toMatchObject(
        Option.some({
          eventType: "SubscribeToShardEvent",
          payload: { ContinuationSequenceNumber: "11" },
        }),
      );
      yield* Deferred.await(released).pipe(Effect.timeout("3 seconds"));
    }).pipe(Effect.provide(kinesisServer)),
);
