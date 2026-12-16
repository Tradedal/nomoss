import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { expect, layer } from "@effect/vitest";
import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { awsClientConfigLayerFromEnvironment } from "@nomoss/aws-sdk-core/config";
import {
  Array as Arr,
  ConfigProvider,
  DateTime,
  Effect,
  Equal,
  FileSystem,
  Layer,
  Match,
  Path,
  Predicate,
  Ref,
} from "effect";
import {
  HttpClient,
  type HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import { TestClock } from "effect/testing";
import { awsWorkloadCredentialProviderLayer } from "../../../../providers/aws/sdk/credentials/awsWorkloadCredentials.js";

const roleArn = "arn:aws:iam::123456789012:role/Deployment";
const initial = { key: "ASIAINITIAL000000001", token: "initial-session" };
const renewed = { key: "ASIARENEWED000000001", token: "renewed-session" };
const source = { key: "ASIAWORKLOAD00000001", token: "workload-session" };

const imdsToken = "imds-test-token";
const imdsRolePath = "/latest/meta-data/iam/security-credentials/";
const stsHost = Equal.equals("sts.us-east-1.amazonaws.com");
const signedRequest = Equal.equals(true);

/** The EC2 fixture only serves requests for the source selected by the profile. */
const ec2MetadataRequest = {
  credentialSource: Equal.equals("Ec2InstanceMetadata"),
  host: Equal.equals("169.254.169.254"),
};

const requestsImdsToken = Predicate.Struct({
  ...ec2MetadataRequest,
  path: Equal.equals("/latest/api/token"),
  method: Equal.equals("PUT"),
});

/** Both metadata reads require the token issued by the IMDSv2 fixture. */
const authenticatedImdsRequest = {
  ...ec2MetadataRequest,
  token: Equal.equals(imdsToken),
};

const requestsInstanceRole = Predicate.Struct({
  ...authenticatedImdsRequest,
  path: Equal.equals(imdsRolePath),
});

const requestsInstanceCredentials = Predicate.Struct({
  ...authenticatedImdsRequest,
  path: Equal.equals(`${imdsRolePath}Workload`),
});

const requestsTaskCredentials = Predicate.Struct({
  credentialSource: Equal.equals("EcsContainer"),
  host: Equal.equals("169.254.170.2"),
  path: Equal.equals("/v2/credentials/workload"),
});

const callerIdentityRequest = {
  action: Equal.equals("GetCallerIdentity"),
  signedByTarget: signedRequest,
};

const requestsCallerIdentity = Predicate.Struct(callerIdentityRequest);

const requestsStsCallerIdentity = Predicate.Struct({
  ...callerIdentityRequest,
  host: stsHost,
});

const assumesDeploymentRole = Predicate.Struct({
  host: stsHost,
  action: Equal.equals("AssumeRole"),
  roleArn: Equal.equals(roleArn),
  signedBySource: signedRequest,
});

const fixtures = Effect.fnUntraced(function* (
  profile: (tokenFile: string) => string,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const directory = yield* fs.makeTempDirectoryScoped({
    prefix: "nomoss-workload-",
  });
  const config = path.join(directory, "config");
  const tokenFile = path.join(directory, "token");

  yield* fs.writeFileString(config, profile(tokenFile));

  return {
    fs,
    tokenFile,
    env: {
      AWS_REGION: "us-east-1",
      AWS_CONFIG_FILE: config,
      AWS_SHARED_CREDENTIALS_FILE: path.join(directory, "credentials"),
    },
  };
});

const workloadConfig = awsClientConfigLayerFromEnvironment.pipe(
  Layer.provide(awsWorkloadCredentialProviderLayer),
);

const workloadClient = Effect.fnUntraced(function* (
  respond: (
    request: HttpClientRequest.HttpClientRequest,
    url: URL,
  ) => Effect.Effect<Response>,
  configuration:
    | typeof awsClientConfigLayer
    | typeof workloadConfig = awsClientConfigLayer,
) {
  const signedTokens = yield* Ref.make<ReadonlyArray<string | undefined>>([]);
  const client = awsClientLayer.pipe(
    Layer.provide(configuration),
    Layer.provide(
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request, url) =>
          respond(request, url).pipe(
            Effect.tap((response) =>
              Ref.update(signedTokens, (tokens) => [
                ...tokens,
                request.headers["x-amz-security-token"],
              ]).pipe(
                Effect.when(
                  Effect.succeed(
                    response.ok &&
                      form(request).get("Action") === "GetCallerIdentity",
                  ),
                ),
              ),
            ),
            Effect.map((response) =>
              HttpClientResponse.fromWeb(request, response),
            ),
          ),
        ),
      ),
    ),
  );

  return { client, signedTokens };
});

const form = (request: HttpClientRequest.HttpClientRequest) =>
  Match.value(request.body).pipe(
    Match.tag(
      "Uint8Array",
      ({ body }) => new URLSearchParams(new TextDecoder().decode(body)),
    ),
    Match.orElse(() => new URLSearchParams()),
  );

const signedAs = (
  request: HttpClientRequest.HttpClientRequest,
  session: typeof source,
) =>
  Predicate.Struct({
    authorization: (header: string | undefined) =>
      header?.startsWith(`AWS4-HMAC-SHA256 Credential=${session.key}/`) ===
      true,
    "x-amz-security-token": Equal.equals(session.token),
  })({
    authorization: request.headers.authorization,
    "x-amz-security-token": request.headers["x-amz-security-token"],
  });

const acceptedRequest = () =>
  new Response(
    "<GetCallerIdentityResponse><GetCallerIdentityResult/></GetCallerIdentityResponse>",
  );

const assumeRole = (
  action: string,
  session: typeof source,
  expiration: string,
) =>
  new Response(
    `<${action}Response><${action}Result><Credentials><AccessKeyId>${session.key}</AccessKeyId><SecretAccessKey>fixture-secret</SecretAccessKey><SessionToken>${session.token}</SessionToken><Expiration>${expiration}</Expiration></Credentials></${action}Result></${action}Response>`,
  );

const metadata = (session: typeof source, expiration: string) =>
  Response.json({
    AccessKeyId: session.key,
    SecretAccessKey: "fixture-secret",
    Token: session.token,
    Expiration: expiration,
  });

const expires = Effect.fnUntraced(function* () {
  return DateTime.formatIso(DateTime.add(yield* DateTime.now, { minutes: 10 }));
});

const caller = Effect.fnUntraced(function* () {
  const sts = yield* makeSTSClient;
  yield* sts.getCallerIdentity({});
});

layer(Layer.merge(NodeFileSystem.layer, NodePath.layer))(
  "AWS workload credentials",
  (it) => {
    Arr.forEach(["Environment", "Profile"] as const, (selection) => {
      it.effect(
        `Renewal uses the replacement web identity token from ${selection.toLowerCase()} configuration`,
        () =>
          Effect.gen(function* () {
            const { fs, tokenFile, env } = yield* fixtures((tokenFile) =>
              [
                "[profile deploy]",
                `role_arn = ${roleArn}`,
                `web_identity_token_file = ${tokenFile}`,
                "role_session_name = nomoss",
              ].join("\n"),
            );
            yield* fs.writeFileString(tokenFile, "initial-web-token");

            const active = yield* Ref.make({
              token: "initial-web-token",
              session: initial,
            });

            const { client, signedTokens } = yield* workloadClient(
              (request, url) =>
                Effect.gen(function* () {
                  const accepted = yield* Ref.get(active);
                  const expiration = yield* expires();

                  const assumesWebIdentityRole = Predicate.Struct({
                    action: Equal.equals("AssumeRoleWithWebIdentity"),
                    host: stsHost,
                    authorization: Predicate.isUndefined,
                    roleArn: Equal.equals(roleArn),
                    token: Equal.equals(accepted.token),
                  });

                  const input = form(request);

                  return Match.value({
                    action: input.get("Action"),
                    host: url.hostname,
                    authorization: request.headers.authorization,
                    roleArn: input.get("RoleArn"),
                    token: input.get("WebIdentityToken"),
                    signedByTarget: signedAs(request, accepted.session),
                  }).pipe(
                    Match.when(assumesWebIdentityRole, () =>
                      assumeRole(
                        "AssumeRoleWithWebIdentity",
                        accepted.session,
                        expiration,
                      ),
                    ),
                    Match.when(requestsCallerIdentity, acceptedRequest),
                    Match.orElse(() => new Response(null, { status: 403 })),
                  );
                }),
            );

            const config = ConfigProvider.fromUnknown(
              Match.value(selection).pipe(
                Match.when("Profile", () => ({
                  ...env,
                  AWS_PROFILE: "deploy",
                })),
                Match.when("Environment", () => ({
                  ...env,
                  AWS_ROLE_ARN: roleArn,
                  AWS_WEB_IDENTITY_TOKEN_FILE: tokenFile,
                  AWS_ROLE_SESSION_NAME: "nomoss",
                })),
                Match.exhaustive,
              ),
            );

            const context = yield* Layer.build(client);

            yield* caller().pipe(
              Effect.provide(context),
              Effect.provideService(ConfigProvider.ConfigProvider, config),
            );

            yield* fs.writeFileString(tokenFile, "renewed-web-token");
            yield* Ref.set(active, {
              token: "renewed-web-token",
              session: renewed,
            });
            yield* TestClock.adjust("6 minutes");

            yield* caller().pipe(
              Effect.provide(context),
              Effect.provideService(ConfigProvider.ConfigProvider, config),
            );
            expect(yield* Ref.get(signedTokens)).toEqual([
              initial.token,
              renewed.token,
            ]);
          }),
      );
    });

    Arr.forEach(
      [
        { name: "default discovery", configuration: awsClientConfigLayer },
        { name: "workload credentials", configuration: workloadConfig },
      ],
      ({ name, configuration }) =>
        it.effect(
          `Requests use refreshed ECS credentials after the agent token changes with ${name}`,
          () =>
            Effect.gen(function* () {
              const { fs, tokenFile, env } = yield* fixtures(() => "");
              yield* fs.writeFileString(tokenFile, "initial-agent-token");

              const active = yield* Ref.make({
                token: "initial-agent-token",
                session: initial,
              });

              const config = ConfigProvider.fromUnknown({
                ...env,
                AWS_CONTAINER_CREDENTIALS_FULL_URI:
                  "http://127.0.0.1:8181/task",
                AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE: tokenFile,
                AWS_CONTAINER_AUTHORIZATION_TOKEN: "unused-agent-token",
              });

              const { client, signedTokens } = yield* workloadClient(
                (request, url) =>
                  Effect.gen(function* () {
                    const accepted = yield* Ref.get(active);
                    const expiration = yield* expires();

                    const requestsAuthorizedTaskCredentials = Predicate.Struct({
                      host: Equal.equals("127.0.0.1"),
                      path: Equal.equals("/task"),
                      authorization: Equal.equals(accepted.token),
                    });

                    return Match.value({
                      host: url.hostname,
                      path: url.pathname,
                      authorization: request.headers.authorization,
                      action: form(request).get("Action"),
                      signedByTarget: signedAs(request, accepted.session),
                    }).pipe(
                      Match.when(requestsAuthorizedTaskCredentials, () =>
                        metadata(accepted.session, expiration),
                      ),
                      Match.when(requestsStsCallerIdentity, acceptedRequest),
                      Match.orElse(() => new Response(null, { status: 403 })),
                    );
                  }),
                configuration,
              );

              const context = yield* Layer.build(client);

              yield* caller().pipe(
                Effect.provide(context),
                Effect.provideService(ConfigProvider.ConfigProvider, config),
              );

              yield* fs.writeFileString(tokenFile, "renewed-agent-token");
              yield* Ref.set(active, {
                token: "renewed-agent-token",
                session: renewed,
              });
              yield* TestClock.adjust("6 minutes");

              yield* caller().pipe(
                Effect.provide(context),
                Effect.provideService(ConfigProvider.ConfigProvider, config),
              );
              expect(yield* Ref.get(signedTokens)).toEqual([
                initial.token,
                renewed.token,
              ]);
            }),
        ),
    );

    Arr.forEach(
      ["EcsContainer", "Ec2InstanceMetadata"] as const,
      (credentialSource) => {
        it.effect(
          `renews the selected STS role using ${credentialSource} as its source`,
          () =>
            Effect.gen(function* () {
              const { env } = yield* fixtures(() =>
                [
                  "[profile deploy]",
                  `role_arn = ${roleArn}`,
                  `credential_source = ${credentialSource}`,
                  "role_session_name = nomoss",
                ].join("\n"),
              );

              const config = ConfigProvider.fromUnknown({
                ...env,
                AWS_PROFILE: "deploy",
                AWS_CONTAINER_CREDENTIALS_RELATIVE_URI:
                  "/v2/credentials/workload",
              });

              const active = yield* Ref.make({ source, target: initial });

              const { client, signedTokens } = yield* workloadClient(
                (request, url) =>
                  Effect.gen(function* () {
                    const accepted = yield* Ref.get(active);
                    const expiration = yield* expires();

                    const input = form(request);

                    return Match.value({
                      credentialSource,
                      host: url.hostname,
                      path: url.pathname,
                      method: request.method,
                      token: request.headers["x-aws-ec2-metadata-token"],
                      action: input.get("Action"),
                      roleArn: input.get("RoleArn"),
                      signedBySource: signedAs(request, accepted.source),
                      signedByTarget: signedAs(request, accepted.target),
                    }).pipe(
                      Match.when(requestsTaskCredentials, () =>
                        metadata(accepted.source, expiration),
                      ),
                      Match.when(
                        requestsImdsToken,
                        () => new Response(imdsToken),
                      ),
                      Match.when(
                        requestsInstanceRole,
                        () => new Response("Workload\n"),
                      ),
                      Match.when(requestsInstanceCredentials, () =>
                        metadata(accepted.source, expiration),
                      ),
                      Match.when(assumesDeploymentRole, () =>
                        assumeRole("AssumeRole", accepted.target, expiration),
                      ),
                      Match.when(requestsStsCallerIdentity, acceptedRequest),
                      Match.orElse(() => new Response(null, { status: 403 })),
                    );
                  }),
              );

              const context = yield* Layer.build(client);

              yield* caller().pipe(
                Effect.provide(context),
                Effect.provideService(ConfigProvider.ConfigProvider, config),
              );

              yield* Ref.set(active, { source: initial, target: renewed });
              yield* TestClock.adjust("6 minutes");

              yield* caller().pipe(
                Effect.provide(context),
                Effect.provideService(ConfigProvider.ConfigProvider, config),
              );
              expect(yield* Ref.get(signedTokens)).toEqual([
                initial.token,
                renewed.token,
              ]);
            }),
        );
      },
    );

    it.effect(
      "fails without sending a request when instance metadata is disabled",
      () =>
        Effect.gen(function* () {
          const { env } = yield* fixtures(() => "");

          const config = ConfigProvider.fromUnknown({
            ...env,
            AWS_EC2_METADATA_DISABLED: "true",
          });

          const { client } = yield* workloadClient(() =>
            Effect.die(
              "This application disabled metadata and has no signing credentials.",
            ),
          );

          const error = yield* caller().pipe(
            Effect.provide(client),
            Effect.provideService(ConfigProvider.ConfigProvider, config),
            Effect.flip,
          );

          expect(error.message).toContain("EC2 instance metadata is disabled");
        }),
    );
  },
);
