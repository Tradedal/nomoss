import { Effect, Layer } from "effect";
import { Argument, Command, Flag } from "effect/cli";

import { resourceStackRuntimeLayer } from "./core/runtime/stackRuntimeLayer.js";
import {
  ResourceStackDeclarationFailed,
  ResourceStackDefinition,
  ResourceStackName,
} from "./core/stack/resourceStackDefinition.js";
import {
  type ResourceApplicationPreparation,
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "./core/stack/resourceStackOperations.js";

export const propertyDiffFlags = {
  detailed: Flag.Boolean("detailed").pipe(
    Flag.withDescription("Show saved and desired property values"),
    Flag.withDefault(false),
  ),
};

type PropertyDiffFlags = Command.Command.Config.Infer<typeof propertyDiffFlags>;

const renderDiff = Effect.fn("NomossCli.diff")(function* ({
  detailed,
}: PropertyDiffFlags) {
  const operations = yield* ResourceStackOperations;
  const prepared = yield* ResourceStackDefinition;

  yield* operations.renderDiff(prepared, detailed);
});

const diff = Command.make("diff", propertyDiffFlags, renderDiff).pipe(
  Command.withDescription("Show the application stack plan"),
);

const renderDependencies = Effect.fn("NomossCli.dependencies")(function* () {
  const operations = yield* ResourceStackOperations;
  const prepared = yield* ResourceStackDefinition;

  yield* operations.renderDependencies(prepared);
});

const dependencies = Command.make("dependencies", {}, renderDependencies).pipe(
  Command.withDescription("Show which resources depend on each other"),
);

type OutputWriter<Output, Failure, Services> = (
  outputs: Output,
) => Effect.Effect<void, Failure, Services>;

const renderCreate = Effect.fn("NomossCli.create")(function* <
  Output,
  OutputError = never,
  OutputServices = never,
>(
  prepared: ResourceApplicationPreparation<Output>,
  renderOutputs?: OutputWriter<Output, OutputError, OutputServices>,
) {
  const operations = yield* ResourceStackOperations;

  const { outputs } = yield* operations.renderCreate(prepared);

  yield* renderOutputs?.(outputs) ?? Effect.void;
});

const create = Command.make("create", {}, () =>
  ResourceStackDefinition.use((prepared) => renderCreate(prepared)),
).pipe(Command.withDescription("Deploy a stack with no applied resources"));

const renderUpdate = Effect.fn("NomossCli.update")(function* <
  Output,
  OutputError = never,
  OutputServices = never,
>(
  prepared: ResourceApplicationPreparation<Output>,
  detailed: boolean,
  renderOutputs?: OutputWriter<Output, OutputError, OutputServices>,
) {
  const operations = yield* ResourceStackOperations;

  const { outputs } = yield* operations.renderUpdate(prepared, detailed);

  yield* renderOutputs?.(outputs) ?? Effect.void;
});

const update = Command.make("update", propertyDiffFlags, ({ detailed }) =>
  ResourceStackDefinition.use((prepared) => renderUpdate(prepared, detailed)),
).pipe(Command.withDescription("Apply changes to a deployed stack"));

const renderReconcile = Effect.fn("NomossCli.reconcile")(function* () {
  const operations = yield* ResourceStackOperations;
  const prepared = yield* ResourceStackDefinition;

  yield* operations.renderReconcile(prepared);
});

const reconcile = Command.make("reconcile", {}, renderReconcile).pipe(
  Command.withDescription("Refresh application stack state from its providers"),
);

const renderDelete = Effect.fn("NomossCli.delete")(function* () {
  const operations = yield* ResourceStackOperations;
  const prepared = yield* ResourceStackDefinition;

  yield* operations.renderDestroy(prepared);
});

const deleteStack = Command.make("delete", {}, renderDelete).pipe(
  Command.withAlias("destroy"),
  Command.withDescription("Remove the resources managed by the stack"),
);

/**
 * The stackLifecycleCommands tuple lists the lifecycle commands in help order.
 * Applications that install it with Command.withSubcommands supply the stack
 * operations and prepared declaration used by its handlers.
 *
 * @see ../refs/effect/packages/effect/src/cli/Command.ts (Command.withSubcommands)
 */
export const stackLifecycleCommands = [
  diff,
  dependencies,
  create,
  update,
  reconcile,
  deleteStack,
] as const;

const renderSavedResources = Effect.fn("NomossCli.state.list")(function* () {
  const operations = yield* ResourceStackOperations;
  const stackName = yield* ResourceStackName;

  yield* operations.renderSavedResources(stackName);
});

const stateList = Command.make("list", {}, renderSavedResources).pipe(
  Command.withDescription("List resources in saved stack state"),
);

const renderSavedResource = Effect.fn("NomossCli.state.read")(function* ({
  logicalId,
}: {
  readonly logicalId: string;
}) {
  const operations = yield* ResourceStackOperations;
  const stackName = yield* ResourceStackName;

  yield* operations.renderSavedResource(stackName, logicalId);
});

const stateRead = Command.make(
  "read",
  { logicalId: Argument.String("logical-id") },
  renderSavedResource,
).pipe(Command.withDescription("Show a resource from saved stack state"));

export const stackStateCommand = () =>
  Command.make("state").pipe(
    Command.withDescription("Inspect saved stack state"),
    Command.withSubcommands([stateList, stateRead]),
  );

export interface StackDeclaration<
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
> {
  readonly name: string;
  readonly resources: Effect.Effect<() => Output, Error, Requirements>;
  /**
   * The renderCreateOutputs callback handles outputs specific to first deploy.
   * If it fails, create returns that failure before renderOutputs runs.
   */
  readonly renderCreateOutputs?: (outputs: Output) => Effect.Effect<void>;

  /**
   * The renderOutputs callback receives confirmed outputs after create or update
   * saves state. An update with no resource changes supplies the outputs again
   * so the operator can retry a failed write.
   */
  readonly renderOutputs?: OutputWriter<Output, OutputError, OutputServices>;
}

export const defineStack = <
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
  RuntimeError = never,
>(
  stack: StackDeclaration<
    Output,
    Error,
    Requirements,
    OutputError,
    OutputServices
  > & {
    readonly runtime:
      | Layer.Layer<
          ResourceStackOperations | NoInfer<Requirements | OutputServices>,
          RuntimeError,
          Command.Environment
        >
      | ((
          target: string | undefined,
        ) => Layer.Layer<
          ResourceStackOperations | NoInfer<Requirements | OutputServices>,
          RuntimeError,
          Command.Environment
        >);
  },
) => stack;

/**
 * The stackCommands function lets applications provide services to individual
 * stack commands before attaching them to a command tree. State inspection and
 * deletion can run when the declaration is incomplete because they use the
 * stack name and its saved records.
 *
 * @see ../refs/effect/packages/effect/src/cli/Command.ts (Command.withHandler and Command.provideSync)
 */
export const stackCommands = <
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
>(
  stack: StackDeclaration<
    Output,
    Error,
    Requirements,
    OutputError,
    OutputServices
  >,
) => {
  const handlers = stackHandlers(stack);

  return {
    diff: Command.withHandler(diff, handlers.diff),
    dependencies: Command.withHandler(dependencies, handlers.dependencies),
    create: Command.withHandler(create, handlers.create),
    update: Command.withHandler(update, handlers.update),
    reconcile: Command.withHandler(reconcile, handlers.reconcile),
    delete: Command.withHandler(deleteStack, handlers.delete),
    state: Command.provideSync(
      stackStateCommand(),
      ResourceStackName,
      stack.name,
    ),
  };
};

export const stackHandlers = <
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
>(
  stack: StackDeclaration<
    Output,
    Error,
    Requirements,
    OutputError,
    OutputServices
  >,
) => {
  const prepare = ResourceStackOperations.use((operations) =>
    operations
      .Stack(stack.name, stack.resources)
      .pipe(ResourceStackDeclarationFailed.forStack(stack.name)),
  );

  const prepareRemoval = ResourceStackOperations.use((operations) =>
    operations.Stack(
      stack.name,
      Effect.succeed(() => undefined),
    ),
  );

  return {
    diff: (input: PropertyDiffFlags) =>
      renderDiff(input).pipe(
        Effect.provideServiceEffect(ResourceStackDefinition, prepare),
      ),
    dependencies: () =>
      renderDependencies().pipe(
        Effect.provideServiceEffect(ResourceStackDefinition, prepare),
      ),
    create: () =>
      prepare.pipe(
        Effect.flatMap((declaration) =>
          renderCreate(declaration, (outputs) =>
            Effect.andThen(
              stack.renderCreateOutputs?.(outputs) ?? Effect.void,
              () => stack.renderOutputs?.(outputs) ?? Effect.void,
            ),
          ),
        ),
      ),
    update: ({ detailed }: PropertyDiffFlags) =>
      prepare.pipe(
        Effect.flatMap((declaration) =>
          renderUpdate(declaration, detailed, stack.renderOutputs),
        ),
      ),
    reconcile: () =>
      renderReconcile().pipe(
        Effect.provideServiceEffect(ResourceStackDefinition, prepare),
      ),
    delete: () =>
      renderDelete().pipe(
        Effect.provideServiceEffect(ResourceStackDefinition, prepareRemoval),
      ),
    list: () =>
      renderSavedResources().pipe(
        Effect.provideService(ResourceStackName, stack.name),
      ),
    read: (input: { readonly logicalId: string }) =>
      renderSavedResource(input).pipe(
        Effect.provideService(ResourceStackName, stack.name),
      ),
  };
};

/**
 * The withStackCommands function lets an application attach the standard
 * operations to a parent command. The parent can supply one Layer when all
 * its stack commands use the same services.
 *
 * @see ../refs/effect/packages/effect/src/cli/Command.ts (Command.withSubcommands)
 */
export const withStackCommands = <
  Output,
  Error,
  Requirements,
  OutputError = never,
  OutputServices = never,
>(
  stack: Parameters<
    typeof stackCommands<
      Output,
      Error,
      Requirements,
      OutputError,
      OutputServices
    >
  >[0],
) => Command.withSubcommands(Object.values(stackCommands(stack)));

/**
 * The nomossCliCommand command lets an application manage the stack selected
 * by ResourceStackDefinition in its runtime. Provide ResourceStackOperations
 * from that same runtime when configuring the command. Create deploys stacks
 * without applied resources, and update applies changes to deployed stacks.
 */
export const nomossCliCommand = Command.make("nomoss").pipe(
  Command.withDescription("Effect-native infrastructure automation"),
  Command.withSubcommands([...stackLifecycleCommands, stackStateCommand()]),
);

/**
 * The stackCommandRuntimeLayer supplies the shared graph and stack operations
 * to the command tree. The application provides its provider and state services.
 *
 * @see ../refs/effect/packages/effect/src/Layer.ts (Layer.provide)
 */
export const stackCommandRuntimeLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(resourceStackRuntimeLayer),
);
