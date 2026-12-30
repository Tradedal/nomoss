import {
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Ref,
  Schema,
  Sink,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { type ChildProcess, ChildProcessSpawner } from "effect/process";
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
export const keychainFixture = Effect.fnUntraced(function* (
  initial: Readonly<Record<string, string>> = {},
  grantAccess = true,
) {
  const secretStore = yield* Ref.make({
    items: initial,
    unlocked: Option.none<string>(),
  });
  const keychain = ChildProcessSpawner.make((command) =>
    Match.value(command).pipe(
      Match.when({ _tag: "StandardCommand", args: ["-i"] }, ({ options }) => {
        return Effect.gen(function* () {
          const stdin = yield* Effect.fromOption(
            Option.liftPredicate(
              options.stdin,
              (input): input is Extract<ChildProcess.CommandInput, object> =>
                Stream.isStream(input),
            ),
          );
          const input = yield* stdin.pipe(Stream.decodeText(), Stream.mkString);
          const [, name, service, hex] = yield* Effect.fromOption(
            Str.match(
              input,
              /^add-generic-password -U -a (".*") -s (\S+) -X "([0-9a-f]*)"\n$/,
            ),
          );
          const account = yield* Schema.decodeEffect(
            Schema.fromJsonString(Schema.String),
          )(name);
          const value = yield* Schema.decodeEffect(Schema.StringFromHex)(hex);

          yield* Ref.update(
            secretStore,
            Struct.evolve({
              items: (items) =>
                Record.set(items, `login/${service}/${account}`, `${value}\n`),
            }),
          );
          return keychainHandle(Option.some(""));
        }).pipe(
          Effect.catch(() => Effect.succeed(keychainHandle(Option.none()))),
        );
      }),
      Match.tag("StandardCommand", ({ args }) => {
        const file = args.at(-1);
        const item = `${args[args.indexOf("-s") + 1]}/${args[args.indexOf("-a") + 1]}`;
        return Ref.modify(secretStore, (state) =>
          Match.value({ operation: args[0], file, grantAccess }).pipe(
            Match.when(
              {
                operation: "unlock-keychain",
                file: Match.string,
                grantAccess: true,
              },
              ({ file }) =>
                [
                  keychainHandle(Option.some("")),
                  { ...state, unlocked: Option.some(file) },
                ] as const,
            ),
            Match.when({ operation: "find-generic-password" }, () => {
              const store = Match.value(
                Option.exists(state.unlocked, (name) => name === file),
              ).pipe(
                Match.when(true, () => "nomoss"),
                Match.orElse(() => "login"),
              );
              return [
                keychainHandle(Record.get(state.items, `${store}/${item}`)),
                state,
              ] as const;
            }),
            Match.orElse(() => [keychainHandle(Option.none()), state] as const),
          ),
        );
      }),
      Match.orElse(() => Effect.die(new Error("Expected a Keychain command"))),
    ),
  );

  return MacOSKeychainStateSecretServiceLayer.pipe(
    Layer.provideMerge(
      Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, keychain),
    ),
  );
});
