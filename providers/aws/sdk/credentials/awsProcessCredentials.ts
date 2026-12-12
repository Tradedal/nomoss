import * as NodeChildProcessSpawner from "@effect/platform-node-shared/NodeChildProcessSpawner";
import {
  AwsClientConfigurationError,
  AwsCredentials,
} from "@nomoss/aws-sdk-core/config";
import * as Clock from "effect/Clock";
import * as Context from "effect/Context";
import {
  fail,
  filterOrFail,
  fn,
  gen,
  mapError,
  scoped,
  succeed,
  when,
} from "effect/Effect";
import { effect as effectLayer, provide as provideLayer } from "effect/Layer";
import * as Option from "effect/Option";
import * as ChildProcess from "effect/process/ChildProcess";
import * as ChildProcessSpawner from "effect/process/ChildProcessSpawner";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";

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
 * Only a successful shell command from the selected profile can supply
 * credentials. Failures name the profile and omit the command and its output.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-process/src/resolveProcessCredentials.ts (shell execution)
 * @see ../../../../refs/effect/packages/effect/src/process/ChildProcess.ts (shell, stdin, and stderr)
 */
const makeAwsProcessCredentials = gen(function* () {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;

  const resolveCredentials = fn("AwsProcessCredentials.resolveCredentials")(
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
      yield* fail(
        new AwsClientConfigurationError({
          message: "The AWS credential helper exited unsuccessfully.",
        }),
      ).pipe(when(succeed(status !== 0)));

      const now = yield* Clock.currentTimeMillis;

      const credentials: AwsCredentials = yield* Schema.decodeEffect(
        processCredentials,
      )(output).pipe(
        filterOrFail(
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

      return credentials;
    },
    scoped,
    (effect, profile) =>
      effect.pipe(
        mapError(
          () =>
            new AwsClientConfigurationError({
              message: `AWS credential_process failed for profile "${profile}". Check the helper command and its Version 1 credentials.`,
            }),
        ),
      ),
  );

  return { resolveCredentials };
});

export class AwsProcessCredentials extends Context.Service<AwsProcessCredentials>()(
  "@nomoss/aws-credentials/awsProcessCredentials",
  { make: makeAwsProcessCredentials },
) {
  static readonly layer = effectLayer(
    AwsProcessCredentials,
    AwsProcessCredentials.make,
  ).pipe(provideLayer(NodeChildProcessSpawner.layer));
}
