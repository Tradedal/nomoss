import { pathToFileURL } from "node:url";
import {
  Data,
  Effect,
  FileSystem,
  Layer,
  Match,
  Option,
  Path,
  Predicate,
  Schema,
} from "effect";
import { Argument, Command, Flag } from "effect/cli";
import type { ResourceStackOperations } from "nomoss/core";
import { tsImport } from "tsx/esm/api";
import {
  propertyDiffFlags,
  type StackDeclaration,
  stackHandlers,
  stackLifecycleCommands,
  stackStateCommand,
} from "../src/cliCommand.js";

class StackFileError extends Data.TaggedError("StackFileError")<{
  readonly message: string;
}> {}

const selection = {
  file: Argument.File("stack").pipe(
    Argument.withDescription("Stack file (default: nomoss.run.ts)"),
    Argument.optional,
  ),
  config: Flag.File("config").pipe(
    Flag.withAlias("c"),
    Flag.withDescription("Path to the stack file"),
    Flag.optional,
  ),
  target: Flag.String("target").pipe(
    Flag.withDescription("Pass a target to the stack runtime"),
    Flag.optional,
  ),
};

type Selection = Command.Command.Config.Infer<typeof selection>;
type Declaration = StackDeclaration<unknown, Error, never, Error>;
type Writer = NonNullable<Declaration["renderOutputs"]>;
type MakeRuntime = (target: string | undefined) => Runtime;
type Runtime = Layer.Layer<ResourceStackOperations, Error, Command.Environment>;
const runtimeSchema = Schema.declare<Runtime>((value): value is Runtime =>
  Layer.isLayer(value),
);
const outputWriter = Schema.declare<Writer>((value): value is Writer =>
  Predicate.isFunction(value),
);

const stackModule = Schema.Struct({
  default: Schema.Struct({
    name: Schema.NonEmptyString,
    resources: Schema.declare<Declaration["resources"]>(
      (value): value is Declaration["resources"] => Effect.isEffect(value),
    ),
    runtime: Schema.Union([
      runtimeSchema,
      Schema.declare<MakeRuntime>((value): value is MakeRuntime =>
        Predicate.isFunction(value),
      ),
    ]),
    renderOutputs: Schema.optionalKey(outputWriter),
    renderCreateOutputs: Schema.optionalKey(
      Schema.declare<NonNullable<Declaration["renderCreateOutputs"]>>(
        (value): value is NonNullable<Declaration["renderCreateOutputs"]> =>
          Predicate.isFunction(value),
      ),
    ),
  }),
});

const loadStack = Effect.fn("NomossCli.loadStack")(function* ({
  file,
  config,
  target,
}: Selection) {
  yield* Effect.fail(
    new StackFileError({
      message:
        "Pass the stack path once, either as an argument or with --config.",
    }),
  ).pipe(
    Effect.when(Effect.succeed(Option.isSome(file) && Option.isSome(config))),
  );

  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const entry = path.resolve(
    process.env.INIT_CWD ?? ".",
    Option.getOrElse(
      Option.orElse(file, () => config),
      () => "nomoss.run.ts",
    ),
  );

  yield* fs.exists(entry).pipe(
    Effect.filterOrFail(
      Boolean,
      () =>
        new StackFileError({
          message: `Stack file not found: ${entry}. Run from the project directory or pass --config <file>.`,
        }),
    ),
  );

  const module: unknown = yield* Effect.tryPromise({
    try: () => tsImport(pathToFileURL(entry).href, import.meta.url),
    catch: (cause) =>
      new StackFileError({ message: `Cannot load ${entry}: ${String(cause)}` }),
  });
  const { default: stack } = yield* Schema.decodeUnknownEffect(stackModule)(
    module,
  ).pipe(
    Effect.mapError(
      () =>
        new StackFileError({
          message: `Expected a default stack export with name, resources and runtime in ${entry}.`,
        }),
    ),
  );
  const runtime = yield* Schema.decodeUnknownEffect(runtimeSchema)(
    Match.value(stack.runtime).pipe(
      Match.when(Predicate.isFunction, (make) =>
        make(Option.getOrUndefined(target)),
      ),
      Match.orElse((layer) => layer),
    ),
  );
  return { handlers: stackHandlers(stack), runtime };
});

const run =
  (command: "create" | "dependencies" | "reconcile" | "delete" | "list") =>
  (input: Selection) =>
    loadStack(input).pipe(
      Effect.flatMap(({ handlers, runtime }) =>
        handlers[command]().pipe(Effect.provide(runtime)),
      ),
    );

const [diff, dependencies, create, update, reconcile, remove] =
  stackLifecycleCommands;

export const fileCommands = [
  Command.make(diff.name, { ...selection, ...propertyDiffFlags }, (input) =>
    loadStack(input).pipe(
      Effect.flatMap(({ handlers, runtime }) =>
        handlers.diff(input).pipe(Effect.provide(runtime)),
      ),
    ),
  ).pipe(Command.withDescription(diff.description ?? "")),
  Command.make(dependencies.name, selection, run("dependencies")).pipe(
    Command.withDescription(dependencies.description ?? ""),
  ),
  Command.make(create.name, selection, run("create")).pipe(
    Command.withDescription(create.description ?? ""),
  ),
  Command.make(update.name, { ...selection, ...propertyDiffFlags }, (input) =>
    loadStack(input).pipe(
      Effect.flatMap(({ handlers, runtime }) =>
        handlers.update(input).pipe(Effect.provide(runtime)),
      ),
    ),
  ).pipe(Command.withDescription(update.description ?? "")),
  Command.make(reconcile.name, selection, run("reconcile")).pipe(
    Command.withDescription(reconcile.description ?? ""),
  ),
  Command.make(remove.name, selection, run("delete")).pipe(
    Command.withAlias("destroy"),
    Command.withDescription(remove.description ?? ""),
  ),
  Command.make("state").pipe(
    Command.withDescription(stackStateCommand().description ?? ""),
    Command.withSubcommands([
      Command.make("list", selection, run("list")),
      Command.make(
        "read",
        { logicalId: Argument.String("logical-id"), ...selection },
        (input) =>
          loadStack(input).pipe(
            Effect.flatMap(({ handlers, runtime }) =>
              handlers.read(input).pipe(Effect.provide(runtime)),
            ),
          ),
      ),
    ]),
  ),
] as const;
