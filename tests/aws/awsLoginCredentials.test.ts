import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { expect, layer } from "@effect/vitest";
import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  ConfigProvider,
  DateTime,
  Effect,
  Equal,
  FileSystem,
  Layer,
  Match,
  Option,
  Path,
  Predicate,
  Ref,
  Schema,
} from "effect";
import { Digest, KeyFormat, SecureRandom, Signature } from "effect/crypto";
import { Base64Url } from "effect/encoding";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";

const accountId = "123456789012";
const session = `arn:aws:iam::${accountId}:user/test-login`;
const callerArn = `arn:aws:sts::${accountId}:assumed-role/LoginRole/nomoss`;
const clientId = "arn:aws:signin:::devtools/same-device";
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

const json = Schema.fromJsonString(Schema.JsonObject);
const segmentedProof = Schema.Tuple([
  Schema.NonEmptyString,
  Schema.NonEmptyString,
  Schema.NonEmptyString,
]);
const renewalRequest = Schema.fromJsonString(
  Schema.Struct({
    clientId: Schema.Literal(clientId),
    grantType: Schema.Literal("refresh_token"),
    refreshToken: Schema.Literal("original-refresh-token"),
  }),
);
const signInUrl = "https://us-east-1.signin.aws.amazon.com/v1/token";

const dpopKey = `-----BEGIN EC PRIVATE KEY-----
MHcCAQEEIFi/p8C05XV6OjPyZACtI+xMokLsAkhBo1eEeQC9ttcMoAoGCCqGSM49
AwEHoUQDQgAEp/IAhBW1csVwmUZ52Y8mLYgm6uq4SA+xninGYBdkKmhRovLrKB3T
Qwnu36uOkxJ6Tth42cRmjBZMMmWKe7yiaw==
-----END EC PRIVATE KEY-----`;

const dpopPublicKey = `-----BEGIN PUBLIC KEY-----
MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEp/IAhBW1csVwmUZ52Y8mLYgm6uq4
SA+xninGYBdkKmhRovLrKB3TQwnu36uOkxJ6Tth42cRmjBZMMmWKe7yiaw==
-----END PUBLIC KEY-----`;

const decodesRenewal = (body: string) =>
  Option.isSome(Schema.decodeOption(renewalRequest)(body));
const tokenRequestClaims = Schema.fromJsonString(
  Schema.Struct({
    htm: Schema.Literal("POST"),
    htu: Schema.Literal(signInUrl),
  }),
);
const isRenewal = Predicate.Struct({
  url: Equal.equals(signInUrl),
  body: decodesRenewal,
});
const acceptsRenewal = Predicate.Struct({
  proof: Option.contains(true),
});

const callerIdentity = Effect.fnUntraced(function* () {
  const sts = yield* makeSTSClient;

  return yield* sts.getCallerIdentity({});
});

const platform = Layer.mergeAll(
  NodeFileSystem.layer,
  NodePath.layer,
  Digest.layerWebCrypto,
  Signature.layerWebCrypto.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
);

layer(platform)("AWS login credentials", (it) => {
  it.effect(
    "uses the cached login and signs as the same role after the refresh token rotates",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const digest = yield* Digest.Digest;
        const signer = yield* Signature.Signature;

        const publicKey = yield* KeyFormat.decodePublic(
          KeyFormat.pem(KeyFormat.spki),
          Signature.ecdsaP256,
          dpopPublicKey,
        );

        const directory = yield* fs.makeTempDirectoryScoped({
          prefix: "nomoss-login-",
        });
        const configFile = path.join(directory, "config");
        const hash = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(session),
        );
        const cache = path.join(directory, `${hash}.json`);

        yield* fs.writeFileString(
          configFile,
          [
            "[profile browser]",
            "region = us-east-1",
            `login_session = ${session}`,
          ].join("\n"),
        );

        const now = yield* DateTime.now;
        const expiresAt = DateTime.formatIso(
          DateTime.add(now, { minutes: 10 }),
        );

        const contents = yield* Schema.encodeEffect(json)({
          accessToken: {
            accessKeyId: initial.accessKeyId,
            secretAccessKey: initial.secretAccessKey,
            sessionToken: initial.sessionToken,
            expiresAt,
            accountId,
          },
          clientId,
          refreshToken: "original-refresh-token",
          dpopKey,
        });

        yield* fs.writeFileString(cache, contents);

        const accepted = yield* Ref.make(initial);

        const validateProof = Effect.fnUntraced(
          function* (dpop: string | undefined) {
            const token = yield* Effect.fromOption(
              Option.fromUndefinedOr(dpop),
            );
            const [header, payload, signature] =
              yield* Schema.decodeUnknownEffect(segmentedProof)(
                token.split("."),
              );

            const content = yield* Effect.fromResult(
              Base64Url.decodeString(payload),
            );
            yield* Schema.decodeEffect(tokenRequestClaims)(content);

            const bytes = yield* Effect.fromResult(Base64Url.decode(signature));
            return yield* signer.verify(
              publicKey,
              bytes,
              new TextEncoder().encode(`${header}.${payload}`),
            );
          },
          Effect.orElseSucceed(() => false),
        );

        const transport = HttpClient.make((request, url) =>
          Effect.gen(function* () {
            const session = yield* Ref.get(accepted);

            const body = Match.value(request.body).pipe(
              Match.tag("Uint8Array", ({ body }) =>
                new TextDecoder().decode(body),
              ),
              Match.orElse(() => ""),
            );

            const signsAsLogin = Predicate.Struct({
              url: Equal.equals("https://sts.us-east-1.amazonaws.com/"),
              authorization: (header: string | undefined) =>
                header?.includes(`Credential=${session.accessKeyId}/`) === true,
            });

            const shouldVerifyProof = isRenewal({ url: url.href, body });
            const proof = yield* validateProof(request.headers.dpop).pipe(
              Effect.when(Effect.succeed(shouldVerifyProof)),
            );

            const response = Match.value({
              url: url.href,
              authorization: request.headers.authorization,
              proof,
            }).pipe(
              Match.when(acceptsRenewal, () =>
                Response.json({
                  accessToken: renewed,
                  expiresIn: 900,
                  tokenType: "aws_sigv4",
                  refreshToken: "rotated-refresh-token",
                }),
              ),
              Match.when(
                signsAsLogin,
                () =>
                  new Response(
                    `<GetCallerIdentityResponse><GetCallerIdentityResult><Arn>${callerArn}</Arn><Account>${accountId}</Account><UserId>AROAEXAMPLE:nomoss</UserId></GetCallerIdentityResult></GetCallerIdentityResponse>`,
                  ),
              ),
              Match.orElse(() => new Response(null, { status: 403 })),
            );

            return HttpClientResponse.fromWeb(request, response);
          }),
        );

        const config = ConfigProvider.fromUnknown({
          AWS_PROFILE: "browser",
          AWS_CONFIG_FILE: configFile,
          AWS_SHARED_CREDENTIALS_FILE: path.join(directory, "credentials"),
          AWS_LOGIN_CACHE_DIRECTORY: directory,
        });

        const runtime = yield* Layer.build(
          awsClientLayer.pipe(
            Layer.provide(awsClientConfigLayer),
            Layer.provide(Layer.succeed(HttpClient.HttpClient, transport)),
          ),
        );

        const before = yield* callerIdentity().pipe(
          Effect.provide(runtime),
          Effect.provideService(ConfigProvider.ConfigProvider, config),
        );

        expect(before.Arn).toBe(callerArn);

        yield* TestClock.adjust("6 minutes");
        yield* Ref.set(accepted, renewed);

        const after = yield* callerIdentity().pipe(
          Effect.provide(runtime),
          Effect.provideService(ConfigProvider.ConfigProvider, config),
        );

        expect(after.Arn).toBe(callerArn);

        const saved = yield* fs
          .readFileString(cache)
          .pipe(Effect.flatMap(Schema.decodeEffect(json)));

        expect(saved).toMatchObject({
          refreshToken: "rotated-refresh-token",
          accessToken: {
            accessKeyId: renewed.accessKeyId,
            accountId,
          },
        });
      }),
  );
});
