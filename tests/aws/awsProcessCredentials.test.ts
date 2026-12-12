import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { expect, layer } from "@effect/vitest";
import { awsClientConfigLayer } from "@nomoss/aws-credentials";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  ConfigProvider,
  DateTime,
  Effect,
  FileSystem,
  Layer,
  Match,
  Path,
  Ref,
  Schema,
} from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { CommandLine } from "effect/process";
import { TestClock } from "effect/testing";

const callerArn = "arn:aws:sts::123456789012:assumed-role/ProcessRole/nomoss";
const credentialsJson = Schema.fromJsonString(Schema.JsonObject);
const initial = "ASIAPROCESS000000001";
const renewed = "ASIAPROCESS000000002";

const fixture = Effect.fnUntraced(function* (script: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const directory = yield* fs.makeTempDirectoryScoped({
    prefix: "nomoss-credential-process-",
  });

  const configFile = path.join(directory, "config");
  const output = path.join(directory, "credentials.json");

  const command = yield* Effect.fromResult(
    CommandLine.join([process.execPath, "-e", script, output]),
  );

  yield* fs.writeFileString(
    configFile,
    [
      "[profile helper]",
      "region = us-east-1",
      `credential_process = ${command}`,
    ].join("\n"),
  );

  const config = ConfigProvider.fromUnknown({
    AWS_PROFILE: "helper",
    AWS_CONFIG_FILE: configFile,
    AWS_SHARED_CREDENTIALS_FILE: path.join(directory, "credentials"),
  });

  return { config, fs, output };
});

const writeCredentials = Effect.fnUntraced(function* (
  fs: FileSystem.FileSystem,
  file: string,
  accessKeyId: string,
) {
  const now = yield* DateTime.now;

  const contents = yield* Schema.encodeEffect(credentialsJson)({
    Version: 1,
    AccessKeyId: accessKeyId,
    SecretAccessKey: "fixture-secret",
    SessionToken: "fixture-token",
    Expiration: DateTime.formatIso(DateTime.add(now, { minutes: 10 })),
  });

  yield* fs.writeFileString(file, contents);
});

const identify = Effect.fnUntraced(function* () {
  const sts = yield* makeSTSClient;

  return yield* sts.getCallerIdentity({});
});

layer(Layer.merge(NodeFileSystem.layer, NodePath.layer))(
  "AWS credential_process",
  (it) => {
    it.effect(
      "signs requests as the selected profile after the helper renews its credentials",
      () =>
        Effect.gen(function* () {
          const { config, fs, output } = yield* fixture(
            "process.stdout.write(require('node:fs').readFileSync(process.argv[1]))",
          );

          yield* writeCredentials(fs, output, initial);

          const accepted = yield* Ref.make(initial);

          const transport = HttpClient.make((request) =>
            Ref.get(accepted).pipe(
              Effect.map((key) =>
                Match.value(
                  request.headers.authorization?.includes(
                    `Credential=${key}/`,
                  ) === true,
                ).pipe(
                  Match.when(
                    true,
                    () =>
                      new Response(
                        `<GetCallerIdentityResponse><GetCallerIdentityResult><Arn>${callerArn}</Arn><Account>123456789012</Account><UserId>AROAEXAMPLE:nomoss</UserId></GetCallerIdentityResult></GetCallerIdentityResponse>`,
                      ),
                  ),
                  Match.orElse(() => new Response(null, { status: 403 })),
                ),
              ),
              Effect.map((response) =>
                HttpClientResponse.fromWeb(request, response),
              ),
            ),
          );

          const client = awsClientLayer.pipe(
            Layer.provide(awsClientConfigLayer),
            Layer.provide(Layer.succeed(HttpClient.HttpClient, transport)),
          );

          const context = yield* Layer.build(client);

          const original = yield* identify().pipe(
            Effect.provide(context),
            Effect.provideService(ConfigProvider.ConfigProvider, config),
          );

          expect(original.Arn).toBe(callerArn);

          yield* writeCredentials(fs, output, renewed);
          yield* Ref.set(accepted, renewed);
          yield* TestClock.adjust("6 minutes");

          const next = yield* identify().pipe(
            Effect.provide(context),
            Effect.provideService(ConfigProvider.ConfigProvider, config),
          );

          expect(next.Arn).toBe(callerArn);
        }),
    );

    it.effect(
      "identifies the failing profile without printing helper output",
      () =>
        Effect.gen(function* () {
          const { config, fs, output } = yield* fixture(
            "process.stdout.write(require('node:fs').readFileSync(process.argv[1])); process.stderr.write('fixture-stderr'); process.exitCode = 1",
          );

          yield* writeCredentials(fs, output, initial);

          const transport = HttpClient.make(() =>
            Effect.die("A failing helper cannot authorize an AWS request."),
          );

          const client = awsClientLayer.pipe(
            Layer.provide(awsClientConfigLayer),
            Layer.provide(Layer.succeed(HttpClient.HttpClient, transport)),
          );

          const error = yield* identify().pipe(
            Effect.provide(client),
            Effect.provideService(ConfigProvider.ConfigProvider, config),
            Effect.flip,
          );

          expect(error.message).toContain('profile "helper"');
          expect(error.message).not.toMatch(
            /fixture-secret|fixture-token|fixture-stderr/,
          );
        }),
    );
  },
);
