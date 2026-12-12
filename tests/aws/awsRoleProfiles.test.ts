import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { expect, layer } from "@effect/vitest";
import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  Array as Arr,
  ConfigProvider,
  DateTime,
  Effect,
  FileSystem,
  Layer,
  Match,
  Option,
  Path,
  Ref,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { TestClock } from "effect/testing";

const deploymentRole = "arn:aws:iam::123456789012:role/Deployment";
const sourceRole = "arn:aws:iam::123456789012:role/Source";
const callerArn = "arn:aws:sts::123456789012:assumed-role/Deployment/nomoss";
const targetProfile = [
  "[profile deploy]",
  "region = us-east-1",
  `role_arn = ${deploymentRole}`,
  "role_session_name = nomoss",
];

const profileConfiguration = Effect.fnUntraced(function* (
  profile: ReadonlyArray<string>,
) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const directory = yield* fs.makeTempDirectoryScoped({
    prefix: "nomoss-role-profile-",
  });
  const config = path.join(directory, "config");
  yield* fs.writeFileString(config, profile.join("\n"));

  return ConfigProvider.fromUnknown({
    AWS_CONFIG_FILE: config,
    AWS_SHARED_CREDENTIALS_FILE: path.join(directory, "credentials"),
    AWS_PROFILE: "deploy",
    AWS_ACCESS_KEY_ID: "AKIDENV",
    AWS_SECRET_ACCESS_KEY: "fixture-env-secret",
  });
});

/** The fixture enforces the role trust policy and recognizes only the current deployment session. */
const roleTransport = Effect.fnUntraced(function* (deploymentSource: string) {
  const requests = yield* Ref.make(0);
  const sessions = yield* Ref.make(0);
  const http = HttpClient.make((request) =>
    Effect.gen(function* () {
      yield* Ref.update(requests, (count) => count + 1);

      const form = Match.value(request.body).pipe(
        Match.tag(
          "Uint8Array",
          ({ body }) => new URLSearchParams(new TextDecoder().decode(body)),
        ),
        Match.orElse(() => new URLSearchParams()),
      );
      const signer = Option.fromUndefinedOr(request.headers.authorization).pipe(
        Option.flatMap((value) => Arr.get(value.split("Credential="), 1)),
        Option.flatMap((value) => Arr.head(value.split("/"))),
        Option.getOrUndefined,
      );
      const token = request.headers["x-amz-security-token"];

      const action = Match.value({
        action: form.get("Action"),
        role: form.get("RoleArn"),
        signer,
        token,
      }).pipe(
        Match.when(
          { action: "AssumeRole", role: sourceRole, signer: "AKIDPROFILE" },
          () => "AssumeSource" as const,
        ),
        Match.when(
          {
            action: "AssumeRole",
            role: deploymentRole,
            signer: deploymentSource,
          },
          () => "AssumeDeployment" as const,
        ),
        Match.when(
          { action: "GetCallerIdentity", signer: "ASIADEPLOYMENT000001" },
          () => "Identify" as const,
        ),
        Match.orElse(() => "Denied" as const),
      );
      const session = yield* Match.value(action).pipe(
        Match.when("AssumeDeployment", () =>
          Ref.updateAndGet(sessions, (count) => count + 1),
        ),
        Match.orElse(() => Ref.get(sessions)),
      );
      const expiration = DateTime.formatIso(
        DateTime.add(yield* DateTime.now, { minutes: 10 }),
      );

      const response = Match.value(action).pipe(
        Match.when(
          "AssumeSource",
          () =>
            new Response(
              `<AssumeRoleResponse><AssumeRoleResult><Credentials><AccessKeyId>ASIASOURCEROLE000001</AccessKeyId><SecretAccessKey>fixture-secret</SecretAccessKey><SessionToken>source-session</SessionToken><Expiration>${expiration}</Expiration></Credentials></AssumeRoleResult></AssumeRoleResponse>`,
            ),
        ),
        Match.when(
          "AssumeDeployment",
          () =>
            new Response(
              `<AssumeRoleResponse><AssumeRoleResult><Credentials><AccessKeyId>ASIADEPLOYMENT000001</AccessKeyId><SecretAccessKey>fixture-secret</SecretAccessKey><SessionToken>session-${session}</SessionToken><Expiration>${expiration}</Expiration></Credentials></AssumeRoleResult></AssumeRoleResponse>`,
            ),
        ),
        Match.when(
          (action) =>
            action === "Identify" &&
            session > 0 &&
            token === `session-${session}`,
          () =>
            new Response(
              `<GetCallerIdentityResponse><GetCallerIdentityResult><Arn>${callerArn}</Arn><Account>123456789012</Account><UserId>AROAEXAMPLE:nomoss</UserId></GetCallerIdentityResult></GetCallerIdentityResponse>`,
            ),
        ),
        Match.orElse(() => new Response(null, { status: 403 })),
      );

      return HttpClientResponse.fromWeb(request, response);
    }),
  );

  const client = awsClientLayer.pipe(
    Layer.provide(awsClientConfigLayer),
    Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
  );
  return { requests, sessions, client };
});

layer(Layer.merge(NodeFileSystem.layer, NodePath.layer))(
  "AWS role profiles",
  (it) => {
    it.effect(
      "signs as the selected role and shares one renewal across concurrent calls",
      () =>
        Effect.gen(function* () {
          const config = yield* profileConfiguration([
            ...targetProfile,
            "source_profile = source-role",
            "[profile source-role]",
            `role_arn = ${sourceRole}`,
            "source_profile = keys",
            "[profile keys]",
            "aws_access_key_id = AKIDPROFILE",
            "aws_secret_access_key = fixture-profile-secret",
          ]);
          const { sessions, client } = yield* roleTransport(
            "ASIASOURCEROLE000001",
          );

          const context = yield* Layer.build(client);
          const sts = yield* makeSTSClient.pipe(Effect.provide(context));
          const initial = yield* sts
            .getCallerIdentity({})
            .pipe(Effect.provideService(ConfigProvider.ConfigProvider, config));
          expect(initial.Arn).toBe(callerArn);

          yield* TestClock.adjust("6 minutes");
          const renewed = yield* Effect.all(
            [sts.getCallerIdentity({}), sts.getCallerIdentity({})],
            { concurrency: "unbounded" },
          ).pipe(Effect.provideService(ConfigProvider.ConfigProvider, config));
          expect(renewed.map(({ Arn }) => Arn)).toEqual([callerArn, callerArn]);

          expect(yield* Ref.get(sessions)).toBe(2);
        }),
    );

    it.effect(
      "uses environment keys as the source when the role profile requests them",
      () =>
        Effect.gen(function* () {
          const config = yield* profileConfiguration([
            ...targetProfile,
            "credential_source = Environment",
          ]);
          const { client } = yield* roleTransport("AKIDENV");
          const identity = yield* makeSTSClient.pipe(
            Effect.flatMap((sts) => sts.getCallerIdentity({})),
            Effect.provide(client),
            Effect.provideService(ConfigProvider.ConfigProvider, config),
          );

          expect(identity.Arn).toBe(callerArn);
        }),
    );

    it.effect(
      "fails for missing or cyclic source profiles before sending AWS requests",
      () =>
        Effect.gen(function* () {
          const { requests, client } = yield* roleTransport(
            "ASIASOURCEROLE000001",
          );
          yield* Effect.forEach(
            [
              {
                settings: ["source_profile = missing"],
                message: 'AWS profile "missing" did not supply credentials',
              },
              {
                settings: [
                  "source_profile = source-role",
                  "[profile source-role]",
                  `role_arn = ${sourceRole}`,
                  "source_profile = deploy",
                ],
                message: 'AWS profile "deploy" appears twice',
              },
            ],
            ({ settings, message }) =>
              Effect.gen(function* () {
                const config = yield* profileConfiguration([
                  ...targetProfile,
                  ...settings,
                ]);
                const error = yield* makeSTSClient.pipe(
                  Effect.flatMap((sts) => sts.getCallerIdentity({})),
                  Effect.provide(client),
                  Effect.provideService(ConfigProvider.ConfigProvider, config),
                  Effect.flip,
                );

                expect(error.message).toContain(message);
              }),
          );
          expect(yield* Ref.get(requests)).toBe(0);
        }),
    );
  },
);
