import { homedir } from "node:os";
import {
  Context,
  Data,
  Effect,
  Layer,
  Path,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { ChildProcess, ChildProcessSpawner } from "effect/process";

const keychainItem = Schema.Struct({
  service: Schema.NonEmptyString,
  account: Schema.NonEmptyString,
});

const password = Schema.RedactedFromValue(Schema.NonEmptyString, {
  disallowEncode: true,
});

export class KeychainSecretUnavailable extends Data.TaggedError(
  "KeychainSecretUnavailable",
)<{ readonly service: string; readonly account: string }> {
  override get message() {
    return `Cannot read a nonempty Keychain password for "${this.account}" in "${this.service}".`;
  }
}

export class KeychainUnavailable extends Data.TaggedError(
  "KeychainUnavailable",
) {
  override get message() {
    return "Cannot open the Nomoss keychain. Unlock nomoss.keychain-db in Keychain Access and retry.";
  }
}

/**
 * The Keychain service supplies redacted deployment credentials. Each read
 * requires access to the selected item, even after the initial unlock.
 *
 * @see ../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class Keychain extends Context.Service<Keychain>()(
  "nomoss/core/keychain",
  {
    make: Effect.gen(function* () {
      const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
      const path = yield* Path.Path;
      const file = path.join(
        homedir(),
        "Library",
        "Keychains",
        "nomoss.keychain-db",
      );
      const command = (args: ReadonlyArray<string>) =>
        ChildProcess.make("/usr/bin/security", [...args, file], {
          shell: false,
          stdin: "ignore",
          stdout: "pipe",
          stderr: "ignore",
          env: {},
        });

      yield* spawner.exitCode(command(["unlock-keychain", "-u"])).pipe(
        Effect.mapError(() => new KeychainUnavailable()),
        Effect.filterOrFail(
          (code) => code === 0,
          () => new KeychainUnavailable(),
        ),
      );

      /**
       * The read method accepts a password only after the process exits
       * successfully. macOS appends one newline to the password. A failed
       * command can still produce output, which must stay out of errors.
       *
       * @see ../../refs/effect/packages/effect/src/process/ChildProcessSpawner.ts (spawn)
       * @see ../../refs/effect/packages/effect/src/Stream.ts (decodeText and mkString)
       * @see ../../refs/effect/packages/effect/src/Schema.ts (RedactedFromValue)
       */
      const read = Effect.fnUntraced(
        function* (item: typeof keychainItem.Type) {
          const { service, account } =
            yield* Schema.decodeEffect(keychainItem)(item);
          const process = yield* spawner.spawn(
            command([
              "find-generic-password",
              "-s",
              service,
              "-a",
              account,
              "-w",
            ]),
          );

          const [, output] = yield* Effect.all(
            [
              process.exitCode.pipe(
                Effect.filterOrFail(
                  (code) => code === 0,
                  () => new KeychainSecretUnavailable(item),
                ),
              ),
              process.stdout.pipe(Stream.decodeText(), Stream.mkString),
            ],
            { concurrency: 2 },
          );

          return yield* Schema.decodeEffect(password)(
            Str.replace(output, /\n$/, ""),
          );
        },
        (read, { service, account }) =>
          read.pipe(
            Effect.scoped,
            Effect.mapError(
              () => new KeychainSecretUnavailable({ service, account }),
            ),
          ),
      );

      return { read };
    }),
  },
) {}

/**
 * The macOSKeychainLayer Layer asks macOS to unlock the dedicated keychain
 * when the application acquires it. macOS owns the prompt and lock timer.
 * Other applications may share the session, so releasing the Layer leaves
 * the keychain's lock state to macOS.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effect)
 * @see ../../refs/effect/packages/effect/src/process/ChildProcessSpawner.ts (exitCode)
 * @see https://github.com/apple-oss-distributions/Security/blob/main/SecurityTool/macOS/keychain_unlock.c (keychain_unlock)
 */
export const macOSKeychainLayer = Layer.effect(Keychain, Keychain.make);

export const readKeychainSecret = (item: typeof keychainItem.Type) =>
  Keychain.use(({ read }) => read(item));
