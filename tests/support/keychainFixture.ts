import {
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Ref,
  Sink,
  Stream,
} from "effect";
import { ChildProcessSpawner } from "effect/process";
import { MacOSKeychainStateSecretServiceLayer } from "../../src/core/state/stateSecretService.js";

const keychainHandle = (value: Option.Option<string>) => {
  const code = ChildProcessSpawner.ExitCode(
    Option.match(value, { onNone: () => 1, onSome: () => 0 }),
  );
  const stdout = Stream.encodeText(
    Stream.make(Option.getOrElse(value, () => "")),
  );

  return ChildProcessSpawner.makeHandle({
    pid: ChildProcessSpawner.ProcessId(1),
    exitCode: Effect.succeed(code),
    exitStatus: Effect.succeed({ _tag: "Exited", code }),
    isRunning: Effect.succeed(false),
    kill: () => Effect.void,
    stdin: Sink.drain,
    stdout,
    stderr: Stream.empty,
    all: stdout,
    getInputFd: () => Sink.drain,
    getOutputFd: () => Stream.empty,
    unref: Effect.succeed(Effect.void),
  });
};

/**
 * The keychainFixture function lets the macOS Keychain service save both
 * passwords from an interrupted IAM update without touching the login
 * keychain. Reuse the returned layer to recover the previous password and
 * the proposed password when the stack reopens.
 *
 * @see ../../refs/effect/packages/effect/src/process/ChildProcessSpawner.ts (make and makeHandle)
 */
export const keychainFixture = Effect.fnUntraced(function* () {
  const secretStore = yield* Ref.make<Record<string, string>>({});
  const keychain = ChildProcessSpawner.make((command) =>
    Match.value(command).pipe(
      Match.tag("StandardCommand", ({ args }) => {
        const key = String(args[args.indexOf("-a") + 1]);
        return Match.value(args[0]).pipe(
          Match.when("add-generic-password", () =>
            Ref.update(
              secretStore,
              Record.set(key, String(args[args.indexOf("-w") + 1])),
            ),
          ),
          Match.when("find-generic-password", () => Effect.void),
          Match.orElse(() =>
            Effect.die(new Error("Unexpected Keychain operation")),
          ),
          Effect.andThen(Ref.get(secretStore)),
          Effect.map((secrets) => keychainHandle(Record.get(secrets, key))),
        );
      }),
      Match.orElse(() => Effect.die(new Error("Expected a Keychain command"))),
    ),
  );

  return MacOSKeychainStateSecretServiceLayer.pipe(
    Layer.provide(
      Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, keychain),
    ),
  );
});
