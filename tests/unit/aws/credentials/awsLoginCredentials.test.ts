import { expect, layer } from "@effect/vitest";
import {
  ConfigProvider,
  Context,
  DateTime,
  Effect,
  FileSystem,
  Layer,
  Option,
  Path,
  Ref,
  Schema,
} from "effect";
import { Digest } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";
import { AwsLoginCredentials } from "../../../../providers/aws/sdk/credentials/awsLoginCredentials.js";
import { awsNodeSharedProfilesLayer } from "../../../../providers/aws/sdk/credentials/awsNodeSharedProfiles.js";

const accountId = "123456789012";
const session = `arn:aws:iam::${accountId}:user/test-login`;
const initial = {
  accessKeyId: "ASIALOGIN00000000001",
  secretAccessKey: "initial-secret",
  sessionToken: "initial-token",
};
const renewed = {
  accessKeyId: "ASIALOGIN00000000002",
  secretAccessKey: "renewed-secret",
  sessionToken: "renewed-token",
};

const cacheDocument = Schema.fromJsonString(Schema.JsonObject);

const dpopKey = `-----BEGIN EC PRIVATE KEY-----
MHcCAQEEIFi/p8C05XV6OjPyZACtI+xMokLsAkhBo1eEeQC9ttcMoAoGCCqGSM49
AwEHoUQDQgAEp/IAhBW1csVwmUZ52Y8mLYgm6uq4SA+xninGYBdkKmhRovLrKB3T
Qwnu36uOkxJ6Tth42cRmjBZMMmWKe7yiaw==
-----END EC PRIVATE KEY-----`;

const platform = Layer.merge(awsNodeSharedProfilesLayer, Digest.layerWebCrypto);

layer(platform)("AWS login credentials", (it) => {
  it.effect(
    "Refreshing an expiring AWS login saves the new credentials and refresh token",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const digest = yield* Digest.Digest;

        yield* fs.makeDirectory(".cache", { recursive: true });
        const directory = yield* fs.makeTempDirectoryScoped({
          directory: ".cache",
          prefix: "nomoss-login-",
        });

        const hash = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(session),
        );
        const cache = path.join(directory, `${hash}.json`);
        const now = yield* DateTime.now;
        const expiresAt = DateTime.formatIso(
          DateTime.add(now, { minutes: 10 }),
        );
        const contents = yield* Schema.encodeEffect(cacheDocument)({
          accessToken: { ...initial, accountId, expiresAt },
          clientId: "arn:aws:signin:::devtools/same-device",
          refreshToken: "original-refresh-token",
          dpopKey,
        });
        yield* fs.writeFileString(cache, contents);

        const exchanges = yield* Ref.make(0);
        const transport = HttpClient.make((request) =>
          Ref.update(exchanges, (count) => count + 1).pipe(
            Effect.map(() =>
              HttpClientResponse.fromWeb(
                request,
                Response.json({
                  accessToken: renewed,
                  expiresIn: 900,
                  tokenType: "aws_sigv4",
                  refreshToken: "rotated-refresh-token",
                }),
              ),
            ),
          ),
        );
        const runtime = yield* Layer.build(
          AwsLoginCredentials.layer.pipe(
            Layer.provide(Layer.succeed(HttpClient.HttpClient, transport)),
          ),
        );
        const provider = Context.get(runtime, AwsLoginCredentials);
        const config = ConfigProvider.fromUnknown({
          AWS_LOGIN_CACHE_DIRECTORY: directory,
        });
        const resolve = () =>
          provider
            .resolveCredentials("browser", session, Option.some("us-east-1"))
            .pipe(Effect.provideService(ConfigProvider.ConfigProvider, config));

        expect(yield* resolve()).toMatchObject(initial);
        expect(yield* Ref.get(exchanges)).toBe(0);

        yield* TestClock.adjust("6 minutes");

        const credentials = yield* resolve();
        const saved = yield* fs
          .readFileString(cache)
          .pipe(Effect.flatMap(Schema.decodeEffect(cacheDocument)));

        expect(credentials).toMatchObject(renewed);
        expect(saved).toMatchObject({
          refreshToken: "rotated-refresh-token",
          accessToken: { ...renewed, accountId },
        });
      }),
  );
});
