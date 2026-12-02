import {
  AwsClientConfigurationError,
  AwsCredentials,
} from "@nomoss/aws/config";
import { Clock, Effect, Option, Schema, Stream } from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";

/**
 * The processCredentials schema accepts only Version 1 of the AWS helper
 * output. Static keys may omit expiration; temporary keys can provide it
 * so the signing cache knows when to invoke the helper again.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-process/src/getValidatedProcessCredentials.ts
 */
const processCredentials = Schema.fromJsonString(
  AwsCredentials.pipe(
    Schema.fieldsAssign({
      version: Schema.Literal(1),
      expiration: Schema.optionalKey(Schema.DateFromString),
    }),
    Schema.encodeKeys({
      version: "Version",
      accessKeyId: "AccessKeyId",
      secretAccessKey: "SecretAccessKey",
      sessionToken: "SessionToken",
      expiration: "Expiration",
    }),
  ),
);

/**
 * The makeAwsProcessCredentials effect binds the helper runner to the
 * application runtime. The command comes from the selected profile and is
 * run as shell text. Only a successful process can supply credentials.
 * Diagnostics omit its command, stdout, and stderr.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-process/src/resolveProcessCredentials.ts (shell execution)
 * @see ../../../../refs/effect/packages/effect/src/process/ChildProcess.ts (shell, stdin, and stderr)
 */
export const makeAwsProcessCredentials = Effect.gen(function* () {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;

  return Effect.fn("AwsProcessCredentials.resolve")(
    function* (_profile: string, command: string) {
      const process = yield* spawner.spawn(
        ChildProcess.make(command, {
          shell: true,
          stdin: "ignore",
          stderr: "ignore",
        }),
      );

      const output = yield* process.stdout.pipe(
        Stream.decodeText,
        Stream.mkString,
      );

      const status = yield* process.exitCode;
      yield* Effect.fail(
        new AwsClientConfigurationError({
          message: "The AWS credential helper exited unsuccessfully.",
        }),
      ).pipe(Effect.when(Effect.succeed(status !== 0)));

      const now = yield* Clock.currentTimeMillis;

      return yield* Schema.decodeEffect(processCredentials)(output).pipe(
        Effect.filterOrFail(
          ({ expiration }) =>
            Option.fromUndefinedOr(expiration).pipe(
              Option.match({
                onNone: () => true,
                onSome: (expiry) => expiry.getTime() > now,
              }),
            ),
          () =>
            new AwsClientConfigurationError({
              message:
                "The AWS credential helper returned expired credentials.",
            }),
        ),
      );
    },
    Effect.scoped,
    (effect, profile) =>
      effect.pipe(
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS credential_process failed for profile "${profile}". Check the helper command and its Version 1 credentials.`,
            }),
        ),
      ),
  );
});
