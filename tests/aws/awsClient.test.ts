import { expect, it, layer } from "@effect/vitest";
import { AwsClient, awsClientLayer } from "@nomoss/aws";
import { makeCloudControlClient } from "@nomoss/aws/cloudcontrol";
import {
  AwsCredentials,
  AwsRegion,
  awsClientConfigLayerFromProvider,
  awsCredentialProviderLayer,
} from "@nomoss/aws/config";
import { awsAssumeRoleCredentialsLayer } from "@nomoss/aws/credentials";
import {
  AwsRegionName,
  type AwsRestXmlStreamOperation,
} from "@nomoss/aws/model";
import {
  DateTime,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Ref,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Headers, HttpClient, HttpClientResponse } from "effect/http";
import { HttpApiSchema } from "effect/http-api";
import { s3Service } from "../../providers/aws/sdk/generated/clients/s3/operations/GetBucketTagging/service.js";
import { makeS3Client as makeHeadObjectClient } from "../../providers/aws/sdk/generated/clients/s3/operations/HeadObject/index.js";
import { makeS3Client as makePutObjectClient } from "../../providers/aws/sdk/generated/clients/s3/operations/PutObject/index.js";

const identifier = "https://sqs.us-west-2.amazonaws.com/123456789012/created";
const role = "arn:aws:iam::123456789012:role/Deployment";

const recoveryLayer = Layer.unwrap(
  Effect.gen(function* () {
    const acceptedPayload = yield* Ref.make(Option.none<string>());
    const source = awsCredentialProviderLayer(() =>
      Effect.succeed(
        Schema.decodeSync(AwsCredentials)({
          accessKeyId: "AKIDSOURCE",
          secretAccessKey: "fixture-source-secret",
        }),
      ),
    );

    const assumeRole = Effect.fnUntraced(function* (
      payload: string,
      authorization: string,
      renewed: boolean,
    ) {
      const form = new URLSearchParams(payload);
      const allowed =
        authorization.startsWith("AWS4-HMAC-SHA256 Credential=AKIDSOURCE/") &&
        form.get("Action") === "AssumeRole" &&
        form.get("RoleArn") === role;
      const session = Match.value(renewed).pipe(
        Match.when(true, () => ({
          key: "AKIDSECONDREQUEST",
          token: "renewed-session",
          seconds: 3600,
        })),
        Match.orElse(() => ({
          key: "AKIDFIRSTREQUEST",
          token: "initial-session",
          seconds: 1,
        })),
      );
      const expiration = DateTime.formatIso(
        DateTime.add(yield* DateTime.now, { seconds: session.seconds }),
      );

      return Match.value(allowed).pipe(
        Match.when(
          true,
          () =>
            new Response(
              `<AssumeRoleResponse><AssumeRoleResult><Credentials><AccessKeyId>${session.key}</AccessKeyId><SecretAccessKey>fixture-secret</SecretAccessKey><SessionToken>${session.token}</SessionToken><Expiration>${expiration}</Expiration></Credentials></AssumeRoleResult></AssumeRoleResponse>`,
            ),
        ),
        Match.orElse(() => new Response(null, { status: 403 })),
      );
    });

    // The service commits the creation before returning an unavailable
    // response. It returns the existing resource only for the same request
    // signed with the renewed session.
    const http = HttpClient.make((request, url) =>
      Effect.gen(function* () {
        const payload = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
          Match.orElse(() => ""),
        );
        const previous = yield* Ref.get(acceptedPayload);
        const authorization = request.headers.authorization ?? "";
        const reply = yield* Match.value(url.hostname).pipe(
          Match.when("sts.us-west-2.amazonaws.com", () =>
            assumeRole(payload, authorization, Option.isSome(previous)),
          ),
          Match.orElse(() =>
            recover(
              payload,
              request.headers["x-amz-security-token"],
              authorization,
              previous,
            ),
          ),
        );

        return HttpClientResponse.fromWeb(request, reply);
      }),
    );

    const recover = Effect.fnUntraced(function* (
      payload: string,
      sessionToken: string | undefined,
      authorization: string,
      previous: Option.Option<string>,
    ) {
      const status = Option.match(previous, {
        onNone: () =>
          Match.value(
            authorization.startsWith(
              "AWS4-HMAC-SHA256 Credential=AKIDFIRSTREQUEST/",
            ) &&
              sessionToken === "initial-session" &&
              /"ClientToken":"[^"]+"/.test(payload),
          ).pipe(
            Match.when(true, () => 503),
            Match.orElse(() => 400),
          ),
        onSome: (previousPayload) =>
          Match.value(
            authorization.startsWith(
              "AWS4-HMAC-SHA256 Credential=AKIDSECONDREQUEST/",
            ) &&
              authorization.includes("/us-west-2/") &&
              sessionToken === "renewed-session" &&
              payload === previousPayload,
          ).pipe(
            Match.when(true, () => 200),
            Match.orElse(() => 409),
          ),
      });
      yield* Ref.set(acceptedPayload, Option.some(payload)).pipe(
        Effect.when(Effect.succeed(status === 503)),
      );

      return Match.value(status).pipe(
        Match.when(200, () =>
          Response.json({
            ProgressEvent: {
              TypeName: "AWS::SQS::Queue",
              Identifier: identifier,
              OperationStatus: "SUCCESS",
            },
          }),
        ),
        Match.when(503, () =>
          Response.json(
            {},
            {
              status: 503,
              headers: { "retry-after": "1" },
            },
          ),
        ),
        Match.orElse((status) => Response.json({}, { status })),
      );
    });

    const configuration = awsClientConfigLayerFromProvider.pipe(
      Layer.provide([
        awsAssumeRoleCredentialsLayer("us-west-2", {
          RoleArn: role,
          RoleSessionName: "deployment",
        }).pipe(Layer.provide(source)),
        Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
      ]),
    );

    return awsClientLayer.pipe(
      Layer.provide(configuration),
      Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
    );
  }),
);

layer(recoveryLayer, { excludeTestServices: true })(
  "AWS credential renewal",
  (it) => {
    it.effect(
      "A resource creation recovers its accepted result after STS renews the assumed role",
      () =>
        Effect.gen(function* () {
          const client = yield* makeCloudControlClient;
          const result = yield* client.createResource({
            TypeName: "AWS::SQS::Queue",
            DesiredState: '{"QueueName":"created"}',
          });

          expect(result.ProgressEvent).toMatchObject({
            Identifier: identifier,
            OperationStatus: "SUCCESS",
          });
        }),
    );
  },
);

const getObject = {
  name: "GetObject",
  method: "GET",
  path: "/{Bucket}/{Key}",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  errors: [],
  input: Schema.Struct({ Bucket: Schema.String, Key: Schema.String }),
  output: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    Schema.Struct({ ContentType: Schema.String }).pipe(
      Schema.encodeKeys({ ContentType: "content-type" }),
    ),
  ),
  restXml: {
    status: 200,
    body: false,
    successBody: "stream",
    query: { "x-id": "GetObject" },
    bindings: {
      Bucket: { location: "LABEL", name: "Bucket" },
      Key: { location: "LABEL", name: "Key" },
    },
  },
} satisfies AwsRestXmlStreamOperation;

const previewConfiguration = Layer.provide(awsClientConfigLayerFromProvider, [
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

const reportMetadataTransportLayer = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const stored = yield* Ref.make(Headers.empty);

    // The reader can verify where the figures came from before downloading
    // them only if the producer's metadata survives in the object headers.
    const writeReport = (headers: Headers.Headers) => {
      const objectHeaders = Record.filter<string, string>(
        headers,
        (_, name) =>
          name === "content-type" || Str.startsWith("x-amz-meta-")(name),
      );

      return Ref.set(stored, Headers.fromInput(objectHeaders)).pipe(
        Effect.map(() => new Response()),
      );
    };

    const readReport = () =>
      Ref.get(stored).pipe(
        Effect.map((headers) => new Response(null, { headers })),
      );

    return HttpClient.make((request) =>
      Match.value(request.method).pipe(
        Match.when("PUT", () => writeReport(request.headers)),
        Match.when("HEAD", readReport),
        Match.orElse(() => Effect.succeed(new Response(null, { status: 405 }))),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      ),
    );
  }),
);

const reportMetadataClientLayer = Layer.provide(awsClientLayer, [
  previewConfiguration,
  reportMetadataTransportLayer,
]);

it.effect(
  "An inventory reader identifies the report's producer without downloading the CSV",
  () =>
    Effect.gen(function* () {
      const { putObject } = yield* makePutObjectClient;
      const { headObject } = yield* makeHeadObjectClient;
      const report = { Bucket: "reports", Key: "inventory.csv" };

      yield* putObject(
        Struct.assign(report, {
          Body: new TextEncoder().encode("sku,count\n"),
          ContentType: "text/csv",
          Metadata: { source: "inventory", "content-type": "internal" },
        }),
      );

      const { ContentType, Metadata } = yield* headObject(report);
      const origin = Option.fromUndefinedOr(Metadata?.source).pipe(
        Option.filter(() => ContentType === "text/csv"),
      );

      expect(origin).toEqual(Option.some("inventory"));
    }).pipe(Effect.provide(reportMetadataClientLayer)),
);

const previewInventory = Effect.fnUntraced(function* (Key: string) {
  const aws = yield* AwsClient;
  const download = aws.bindStreamingOperation(s3Service)(getObject);

  const { headers, body } = yield* download({ Bucket: "reports", Key });

  return yield* body.pipe(
    Stream.when(Effect.succeed(headers.ContentType === "text/csv")),
    Stream.decodeText(),
    Stream.splitLines,
    Stream.runHead,
  );
}, Effect.scoped);

it.effect(
  "An inventory preview reads the CSV header and releases both CSV and skipped downloads",
  () =>
    Effect.gen(function* () {
      const requests = yield* Ref.make<ReadonlyArray<AbortSignal>>([]);

      const http = HttpClient.make((request, url, signal) =>
        Effect.gen(function* () {
          yield* Ref.update(requests, (signals) => [...signals, signal]);

          const response = Match.value(url.pathname.endsWith(".csv")).pipe(
            Match.when(
              true,
              () =>
                new Response("sku,count\nSKU-001,1\n", {
                  headers: { "content-type": "text/csv" },
                }),
            ),
            Match.orElse(
              () =>
                new Response(
                  new ReadableStream<Uint8Array>(
                    {
                      pull: (controller) =>
                        controller.error(
                          new Error("The preview must skip this body"),
                        ),
                    },
                    { highWaterMark: 0 },
                  ),
                  { headers: { "content-type": "text/plain" } },
                ),
            ),
          );

          return HttpClientResponse.fromWeb(request, response);
        }),
      );

      const previews = yield* Effect.all([
        previewInventory("inventory.csv"),
        previewInventory("summary.txt"),
      ]).pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      expect(previews).toEqual([Option.some("sku,count"), Option.none()]);
      expect(
        (yield* Ref.get(requests)).map((signal) => signal.aborted),
      ).toEqual([true, true]);
    }),
);
