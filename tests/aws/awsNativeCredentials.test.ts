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
import { Digest } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";
import { awsSharedProfilesLayer } from "../../providers/aws/sdk/credentials/awsClientConfig.js";
import {
  AwsIdentityCenter,
  IdentityCenterProfile,
} from "../../providers/aws/sdk/credentials/awsIdentityCenter.js";

const platform = Layer.mergeAll(
  NodeFileSystem.layer,
  NodePath.layer,
  Digest.layerWebCrypto,
);

const tokenFile = Schema.fromJsonString(Schema.JsonObject);
const callerArn = "arn:aws:sts::123456789012:assumed-role/Deployment/nomoss";

const acceptsRenewedSignIn = Predicate.Struct({
  token: Equal.equals("renewed-access-token"),
  accountId: Equal.equals("123456789012"),
  roleName: Predicate.or(Equal.equals("Deployment"), Equal.equals("Audit")),
});

layer(platform)("Native AWS credentials", (it) => {
  it.effect(
    "Profiles sharing a sign-in can renew it once and sign requests as the selected role",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const digest = yield* Digest.Digest;

        const now = DateTime.toEpochMillis(
          DateTime.makeUnsafe("2026-01-01T00:00:00Z"),
        );
        yield* TestClock.setTime(now);

        const home = yield* fs.makeTempDirectoryScoped({
          prefix: "nomoss-aws-login-",
        });
        const aws = path.join(home, ".aws");
        const cache = path.join(aws, "sso", "cache");

        yield* fs.makeDirectory(cache, { recursive: true });
        yield* fs.writeFileString(
          path.join(aws, "config"),
          [
            "[profile deploy]",
            "region = us-east-1",
            "sso_session = deploy-session",
            "sso_account_id = 123456789012",
            "sso_role_name = Deployment",
            "[sso-session deploy-session]",
            "sso_region = us-east-1",
            "sso_start_url = https://example.awsapps.com/start",
          ].join("\n"),
        );

        const hash = yield* digest.digestHex(
          Digest.sha1,
          new TextEncoder().encode("deploy-session"),
        );
        const cacheFile = path.join(cache, `${hash}.json`);

        yield* Schema.encodeEffect(tokenFile)({
          accessToken: "expired-access-token",
          expiresAt: "2025-01-01T00:00:00Z",
          clientId: "deployment-client",
          clientSecret: "client-secret",
          refreshToken: "original-refresh-token",
        }).pipe(
          Effect.flatMap((contents) => fs.writeFileString(cacheFile, contents)),
        );

        const refreshed = yield* Ref.make(false);

        // The Identity Center mock accepts each refresh token once. Its role
        // request requires the new bearer token for the selected account.
        const transport = HttpClient.make((request, url) =>
          Effect.gen(function* () {
            const previousRefresh = yield* Ref.getAndSet(refreshed, true).pipe(
              Effect.when(Effect.succeed(url.pathname === "/token")),
            );

            const response = Match.value(url.pathname).pipe(
              Match.when("/token", () =>
                Match.value(Option.contains(false)(previousRefresh)).pipe(
                  Match.when(true, () =>
                    Response.json({
                      accessToken: "renewed-access-token",
                      expiresIn: 3600,
                      refreshToken: "rotated-refresh-token",
                    }),
                  ),
                  Match.orElse(() => Response.json({}, { status: 400 })),
                ),
              ),
              Match.when("/federation/credentials", () =>
                Match.value({
                  token: request.headers["x-amz-sso_bearer_token"],
                  accountId: url.searchParams.get("account_id"),
                  roleName: url.searchParams.get("role_name"),
                }).pipe(
                  Match.when(acceptsRenewedSignIn, ({ roleName }) =>
                    Response.json({
                      roleCredentials: {
                        accessKeyId: "AKIDDEPLOYMENT",
                        secretAccessKey: "fixture-role-secret",
                        sessionToken: roleName,
                        expiration: now + 3_600_000,
                      },
                    }),
                  ),
                  Match.orElse(() => Response.json({}, { status: 401 })),
                ),
              ),
              Match.when("/", () =>
                Match.value(request.headers["x-amz-security-token"]).pipe(
                  Match.when(
                    "Deployment",
                    () =>
                      new Response(
                        `<GetCallerIdentityResponse><GetCallerIdentityResult><Arn>${callerArn}</Arn><Account>123456789012</Account><UserId>AROAEXAMPLE:nomoss</UserId></GetCallerIdentityResult></GetCallerIdentityResponse>`,
                      ),
                  ),
                  Match.orElse(() => new Response(null, { status: 403 })),
                ),
              ),
              Match.orElse(() => Response.json({}, { status: 404 })),
            );

            return HttpClientResponse.fromWeb(request, response);
          }),
        );

        const config = ConfigProvider.fromUnknown({
          HOME: home,
          AWS_PROFILE: "deploy",
          AWS_ACCESS_KEY_ID: "AKIDUNSELECTED",
          AWS_SECRET_ACCESS_KEY: "unselected-secret",
        });

        const http = Layer.succeed(HttpClient.HttpClient, transport);

        const profiles = yield* Schema.decodeEffect(
          Schema.Array(IdentityCenterProfile),
        )(
          ["Deployment", "Audit"].map((roleName) => ({
            accountId: "123456789012",
            roleName,
            session: {
              _tag: "Named",
              name: "deploy-session",
              region: "us-east-1",
            },
          })),
        );

        const credentials = yield* AwsIdentityCenter.pipe(
          Effect.flatMap((identityCenter) =>
            Effect.forEach(
              profiles,
              (profile) => identityCenter.resolveCredentials(profile),
              { concurrency: "unbounded" },
            ),
          ),
          Effect.provide(
            AwsIdentityCenter.layer.pipe(
              Layer.provide(awsSharedProfilesLayer),
              Layer.provide(http),
            ),
          ),
          Effect.provideService(ConfigProvider.ConfigProvider, config),
        );

        expect(credentials.map(({ sessionToken }) => sessionToken)).toEqual([
          "Deployment",
          "Audit",
        ]);

        const identity = yield* makeSTSClient.pipe(
          Effect.flatMap((sts) => sts.getCallerIdentity({})),
          Effect.provide(
            awsClientLayer.pipe(
              Layer.provide(awsClientConfigLayer),
              Layer.provide(http),
            ),
          ),
          Effect.provideService(ConfigProvider.ConfigProvider, config),
        );

        expect(identity.Arn).toBe(callerArn);

        const updated = yield* fs
          .readFileString(cacheFile)
          .pipe(Effect.flatMap(Schema.decodeEffect(tokenFile)));

        expect(updated).toMatchObject({
          accessToken: "renewed-access-token",
          refreshToken: "rotated-refresh-token",
        });
      }),
  );

  it.effect(
    "names the profile when an expired Identity Center sign-in needs replacement",
    () =>
      Effect.gen(function* () {
        const fs = yield* FileSystem.FileSystem;
        const path = yield* Path.Path;
        const digest = yield* Digest.Digest;

        yield* TestClock.setTime(
          DateTime.toEpochMillis(DateTime.makeUnsafe("2026-01-01T00:00:00Z")),
        );

        const home = yield* fs.makeTempDirectoryScoped({
          prefix: "nomoss-expired-sso-",
        });
        const configFile = path.join(home, "config");
        const cache = path.join(home, ".aws", "sso", "cache");

        yield* fs.makeDirectory(cache, { recursive: true });
        yield* fs.writeFileString(
          configFile,
          [
            "[profile expired]",
            "region = us-east-1",
            "sso_session = expired-session",
            "sso_account_id = 123456789012",
            "sso_role_name = ReadOnly",
            "[sso-session expired-session]",
            "sso_region = us-east-1",
          ].join("\n"),
        );

        const hash = yield* digest.digestHex(
          Digest.sha1,
          new TextEncoder().encode("expired-session"),
        );

        const contents = yield* Schema.encodeEffect(tokenFile)({
          accessToken: "expired-access-token",
          expiresAt: "2025-01-01T00:00:00Z",
        });

        yield* fs.writeFileString(path.join(cache, `${hash}.json`), contents);

        const config = ConfigProvider.fromUnknown({
          HOME: home,
          AWS_CONFIG_FILE: configFile,
          AWS_PROFILE: "expired",
        });

        const transport = HttpClient.make(() =>
          Effect.die("This expired sign-in cannot authorize an AWS request."),
        );

        const error = yield* makeSTSClient.pipe(
          Effect.flatMap((sts) => sts.getCallerIdentity({})),
          Effect.provide(
            awsClientLayer.pipe(
              Layer.provide(awsClientConfigLayer),
              Layer.provide(Layer.succeed(HttpClient.HttpClient, transport)),
            ),
          ),
          Effect.provideService(ConfigProvider.ConfigProvider, config),
          Effect.flip,
        );

        expect(error.message).toContain('AWS profile "expired"');
        expect(error.message).toContain("Sign in again with the AWS CLI.");
      }),
  );
});
