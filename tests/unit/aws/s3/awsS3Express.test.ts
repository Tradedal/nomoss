import { expect, it } from "@effect/vitest";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { makeGetObject } from "@nomoss/aws-sdk/s3";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  AwsCredentials,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import {
  ConfigProvider,
  DateTime,
  Effect,
  Layer,
  Match,
  Option,
  Ref,
  Schema,
  Stream,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";

const directory = "reports--usw2-az1--x-s3";
const zonal = `https://${directory}.s3express-usw2-az1.us-west-2.amazonaws.com`;
const regional = "https://reports.s3.us-west-2.amazonaws.com";
const report = "sku,count\nSKU-001,3\n";
const revised = "sku,count\nSKU-001,4\n";
const archive = "sku,count\nSKU-001,2\n";
const source = awsCredentialProviderLayer(() =>
  Schema.decodeEffect(AwsCredentials)({
    accessKeyId: "AKIDREPORTS",
    secretAccessKey: "fixture-reports-secret",
    sessionToken: "source-session",
  }).pipe(Effect.orDie),
);

it.effect(
  "A report reader can download a revised directory bucket report after its session expires and still open the regional archive",
  () =>
    Effect.gen(function* () {
      const current = yield* Ref.make(
        Option.none<{
          readonly key: string;
          readonly token: string;
          readonly expiration: DateTime.Utc;
        }>(),
      );
      const published = yield* Ref.make(report);

      // The directory bucket releases the report only to a current bucket
      // session. CreateSession and the regional archive accept the source key.
      // See ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateSession and GetObject).
      const issueSession = Effect.fnUntraced(function* () {
        const now = yield* DateTime.now;
        const identity = DateTime.toEpochMillis(now);
        const key = `AKIDBUCKET${identity}`;
        const token = `bucket-session-${identity}`;
        const expiration = DateTime.add(now, { seconds: 2 });
        yield* Ref.set(current, Option.some({ key, token, expiration }));

        return new Response(
          `<CreateSessionResult><Credentials><AccessKeyId>${key}</AccessKeyId><SecretAccessKey>fixture-bucket-secret</SecretAccessKey><SessionToken>${token}</SessionToken><Expiration>${DateTime.formatIso(expiration)}</Expiration></Credentials></CreateSessionResult>`,
          { headers: { "content-type": "application/xml" } },
        );
      });
      const http = HttpClient.make((request, url) =>
        Effect.gen(function* () {
          const now = yield* DateTime.now;
          const session = yield* Ref.get(current);
          const contents = yield* Ref.get(published);

          const { authorization } = request.headers;
          const securityToken = request.headers["x-amz-security-token"];
          const expressToken = request.headers["x-amz-s3session-token"];
          const sourceSigned =
            authorization?.includes("Credential=AKIDREPORTS/") === true &&
            securityToken === "source-session" &&
            expressToken === undefined;
          const bucketSigned = Option.exists(
            session,
            ({ key, token, expiration }) =>
              DateTime.isLessThan(now, expiration) &&
              authorization?.includes(`Credential=${key}/`) === true &&
              authorization.includes("/us-west-2/s3express/aws4_request") &&
              authorization.includes("x-amz-s3session-token") &&
              expressToken === token &&
              securityToken === undefined,
          );
          const response = yield* Match.value(url.origin + url.pathname).pipe(
            Match.when(
              (target) =>
                target === `${zonal}/` &&
                url.searchParams.has("session") &&
                sourceSigned &&
                authorization?.includes("/us-west-2/s3express/aws4_request") ===
                  true,
              issueSession,
            ),
            Match.when(
              (target) => target === `${zonal}/inventory.csv` && bucketSigned,
              () => Effect.succeed(new Response(contents)),
            ),
            Match.when(
              (target) =>
                target === `${regional}/inventory.csv` &&
                sourceSigned &&
                authorization?.includes("/us-west-2/s3/aws4_request") === true,
              () => Effect.succeed(new Response(archive)),
            ),
            Match.orElse(() =>
              Effect.succeed(new Response(null, { status: 403 })),
            ),
          );

          return HttpClientResponse.fromWeb(request, response);
        }),
      );
      const getObject = yield* makeGetObject().pipe(
        Effect.provide(
          awsClientLayer.pipe(
            Layer.provide([
              Layer.provide(awsClientConfigLayerFromProvider, source),
              Layer.succeed(HttpClient.HttpClient, http),
            ]),
          ),
        ),
      );
      const download = (bucket: string) =>
        getObject({ Bucket: bucket, Key: "inventory.csv" }).pipe(
          Effect.flatMap(({ Body }) =>
            Body.pipe(Stream.decodeText(), Stream.runCollect),
          ),
          Effect.map((parts) => parts.join("")),
          Effect.scoped,
        );

      expect(yield* download(directory)).toBe(report);

      yield* TestClock.adjust("3 seconds");
      yield* Ref.set(published, revised);

      expect(yield* download(directory)).toBe(revised);
      expect(yield* download("reports")).toBe(archive);
    }).pipe(
      Effect.provideService(
        ConfigProvider.ConfigProvider,
        ConfigProvider.fromUnknown({
          AWS_REGION: "us-west-2",
          AWS_MAX_ATTEMPTS: "1",
        }),
      ),
    ),
);
