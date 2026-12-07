import {
  Context,
  type Duration,
  Effect,
  Function as Fn,
  Match,
  Option,
  type Schema,
} from "effect";
import {
  type PlanDecision,
  ResourceCommand,
  ResourceCommandResult,
  ResourceCommandUnsupported,
  ResourceObservation,
  type ResourceRemoval,
} from "./lifecycle.js";
import { ResourceModel, type ResourceNode } from "./model.js";
import { ResourceCommandCreation } from "./resourceCommandPolicy.js";
import { ResourceStabilization } from "./resourceStabilization.js";

type Confirmation<Outputs, Failure, Services> = (
  outputs: Outputs,
) => boolean | Effect.Effect<boolean, Failure, Services>;

/**
 * The ResourceLifecycleLookup interface lets each mutation use the same
 * validated provider observation when it checks the outcome of a change.
 *
 * @see ../../../docs/application/resource-operations.md (Create, read, update, and remove a resource)
 */
interface ResourceLifecycleLookup<
  Outputs extends Schema.JsonObject,
  Identity,
  Failure,
  Services,
  OwnershipFailure,
> {
  /** The identity schema selects the saved outputs required by lookup and deletion. */
  readonly identity: Schema.Schema<Identity>;
  /**
   * The lookup operation can use the command's declaration when one stack
   * resource has several provider addresses. An inline IAM policy, for
   * example, has a separate copy on each principal that the node names.
   */
  readonly lookup: (
    identity: Identity,
    node: ResourceNode,
  ) => Effect.Effect<Option.Option<Outputs>, Failure, Services>;
  /** IAM can reuse a name or ARN. A registration can require an immutable ID as well. */
  readonly ownership?: {
    readonly matches: (saved: Identity, observed: Outputs) => boolean;
    readonly onMismatch: (saved: Identity) => OwnershipFailure;
  };
  /**
   * The projectOutputs callback lets a provider use additional attributes
   * to verify a change while saving only the declared outputs.
   */
  readonly projectOutputs?: (outputs: Outputs) => Schema.JsonObject;
}

/** An update receives the desired declaration and the last applied resource from the reviewed plan. */
export type ResourceUpdate = Extract<PlanDecision, { _tag: "Update" }> & {
  readonly command: ResourceCommand;
};

type LifecycleCommand =
  | Extract<ResourceCommand, { _tag: "Read" | "Create" | "Destroy" }>
  | ResourceUpdate;

/**
 * The ResourceLifecycle service lets a native policy use the provider's
 * identity rules for create, update, and removal. The policy supplies the
 * lookup and defines what proves it found the right object. Those rules
 * let the stack keep ownership when the provider cannot confirm a change.
 *
 * @see ../../../docs/application/resource-operations.md (Resource lifecycle operations)
 * @see ../../../node_modules/effect/src/Context.ts (Service with a parameterized make)
 */
export class ResourceLifecycle extends Context.Service<ResourceLifecycle>()(
  "nomoss/core/resource/resourceLifecycle",
  {
    make: Effect.fn("ResourceLifecycle.make")(function* <
      Outputs extends Schema.JsonObject,
      Identity,
      Failure,
      Services,
      OwnershipFailure = never,
    >(
      resource: ResourceLifecycleLookup<
        Outputs,
        Identity,
        Failure,
        Services,
        OwnershipFailure
      >,
      timeout: Duration.Input,
    ) {
      const model = yield* ResourceModel;
      const stabilization = yield* ResourceStabilization;

      const { projectOutputs: persisted = Fn.identity } = resource;

      // The lookup operation compares immutable ownership when a provider can
      // reuse an address. A mismatch leaves the resource under its current owner.
      // See ../../../node_modules/effect/src/Effect.ts (transposeOption).
      const lookup = Effect.fnUntraced(function* (
        identity: Identity,
        node: ResourceNode,
      ) {
        const observed = yield* resource.lookup(identity, node);

        const conflict = Option.fromUndefinedOr(resource.ownership).pipe(
          Option.filter(({ matches }) =>
            Option.exists(observed, (outputs) => !matches(identity, outputs)),
          ),
        );
        yield* conflict.pipe(
          Option.map(({ onMismatch }) => Effect.fail(onMismatch(identity))),
          Effect.transposeOption,
        );

        return observed;
      });

      /**
       * The read operation returns a validated observation of the identified
       * resource. It passes through confirmed absence and fails if the provider
       * returns a primary identifier that differs from the one on the node.
       *
       * @see ./model.ts (ResourceModel.withObservedOutputs)
       */
      const read = Effect.fnUntraced(function* (node: ResourceNode) {
        const identity = yield* model.decodeOutputs(node, resource.identity);

        const observed = yield* lookup(identity, node);

        return yield* observed.pipe(
          Option.map(
            Effect.fnUntraced(function* (outputs) {
              const identified = yield* model.withObservedOutputs(
                node,
                persisted(outputs),
              );
              return { node: identified, outputs };
            }),
          ),
          Effect.transposeOption,
        );
      });

      /**
       * The confirm operation waits for the provider to report the requested
       * state at the saved identity. Its predicate can use a separate operation
       * to check configuration, so removal can still use the identity read on
       * its own. A failed read or expired deadline leaves the change unfinished.
       *
       * @see ./resourceStabilization.ts (waitForPresence)
       * @see Effect Effect.when and Match.boolean
       */
      const confirm = Effect.fnUntraced(function* <E = never, R = never>(
        node: ResourceNode,
        accepts: Confirmation<Outputs, E, R>,
      ) {
        const observed = yield* read(node).pipe(
          Effect.flatMap(
            Option.match({
              onNone: () => Effect.succeedNone,
              onSome: (state) =>
                Effect.succeed(state).pipe(
                  Effect.when(
                    Match.value(accepts(state.outputs)).pipe(
                      Match.when(Match.boolean, (ready) =>
                        Effect.succeed(ready),
                      ),
                      Match.orElse((effect) => effect),
                    ),
                  ),
                ),
            }),
          ),
          stabilization.waitForPresence(timeout),
        );

        return observed;
      });

      /**
       * Supply a retirement condition when the provider leaves a retired
       * object readable. Once a read confirms retirement or absence, the stack
       * can release ownership. A retry can finish without repeating a write
       * when the first read proves either result. A different provider ID
       * leaves the saved record in place and stops the operation.
       *
       * @see ./resourceStabilization.ts (waitForAbsence)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (when)
       */
      const remove = <A, E, R>(
        request: (
          resource: ResourceRemoval & {
            readonly identity: Identity;
            readonly observed: Outputs;
          },
        ) => Effect.Effect<A, E, R>,
        isRetired: (outputs: Outputs) => boolean = Fn.constFalse,
      ) =>
        Effect.fn("ResourceLifecycle.remove")(function* ({
          node,
          pendingUpdate,
        }: ResourceRemoval) {
          const identity = yield* model.decodeOutputs(node, resource.identity);

          const observation = Effect.fnUntraced(function* () {
            return yield* lookup(identity, node).pipe(
              Effect.map(Option.filter((outputs) => !isRetired(outputs))),
            );
          });

          const observed = yield* observation();

          yield* observed.pipe(
            Option.map((observed) =>
              request({ identity, observed, node, pendingUpdate }),
            ),
            Effect.transposeOption,
            Effect.flatMap((submitted) =>
              observation().pipe(
                stabilization.waitForAbsence(timeout),
                Effect.when(Effect.succeed(Option.isSome(submitted))),
              ),
            ),
          );

          const result: ResourceCommandResult = ResourceCommandResult.Destroyed(
            {
              node,
            },
          );

          return result;
        });

      /**
       * The create operation waits for the provider to report the required
       * configuration before returning outputs. A checkpoint schema
       * must be able to read the saved create result because a retry can
       * confirm that result without creating another instance. A checkpoint
       * registration can identify request failures that guarantee no
       * instance was created so the caller can correct the declaration.
       *
       * @see ../../../docs/application/resource-operations.md (Create a resource)
       * @see ../../../node_modules/effect/src/Effect.ts (acquireUseRelease)
       */
      const create = <
        E,
        R,
        ConfigureFailure = never,
        ConfigureServices = never,
        ConfirmFailure = never,
        ConfirmServices = never,
      >(
        request: (node: ResourceNode) => Effect.Effect<Outputs, E, R>,
        options: {
          readonly checkpoint: Schema.Schema<Outputs>;
          readonly definitiveRejection?: (failure: E) => boolean;
          readonly matches?: (created: Outputs, observed: Outputs) => boolean;
          readonly configure?: (
            node: ResourceNode,
            outputs: Outputs,
          ) => Effect.Effect<
            Confirmation<Outputs, ConfirmFailure, ConfirmServices>,
            ConfigureFailure,
            ConfigureServices
          >;
        },
      ) =>
        Effect.fn("ResourceLifecycle.create")(function* ({
          node,
        }: {
          readonly node: ResourceNode;
        }) {
          const {
            matches = Fn.constTrue,
            configure,
            checkpoint,
            definitiveRejection = Fn.constFalse,
          } = options;

          const creation = yield* ResourceCommandCreation;

          const finish = Effect.fnUntraced(function* (created: Outputs) {
            const identified = yield* model.withOutputs(
              node,
              persisted(created),
            );

            const observed = yield* confirm(identified, (outputs) =>
              matches(created, outputs),
            );

            const confirmed = yield* Option.fromUndefinedOr(configure).pipe(
              Option.map((configure) =>
                configure(identified, observed.outputs),
              ),
              Effect.transposeOption,
              Effect.flatMap(
                Option.match({
                  onNone: () => Effect.succeed(observed),
                  onSome: (accepts) => confirm(identified, accepts),
                }),
              ),
            );

            const result: ResourceCommandResult = ResourceCommandResult.Created(
              {
                node: confirmed.node,
              },
            );

            return result;
          });

          const submit = Effect.fnUntraced(function* () {
            return yield* Match.value(creation).pipe(
              Match.tag("Some", ({ value: { submitted, record, reject } }) =>
                Option.match(submitted, {
                  onSome: (pending) => model.decodeOutputs(pending, checkpoint),
                  onNone: () =>
                    Effect.uninterruptibleMask((restore) =>
                      restore(request(node)).pipe(
                        Effect.tapError((failure) =>
                          reject().pipe(
                            Effect.when(
                              Effect.succeed(definitiveRejection(failure)),
                            ),
                          ),
                        ),
                        Effect.tap((outputs) =>
                          model
                            .withOutputs(node, persisted(outputs))
                            .pipe(Effect.flatMap(record)),
                        ),
                      ),
                    ),
                }),
              ),
              Match.orElse(() => request(node)),
            );
          });

          return yield* Effect.flatMap(submit(), finish);
        });

      /**
       * The readForUpdate operation requires the last applied resource to
       * exist at its saved identity before a policy uses live attributes to
       * build a write. A missing resource fails the operation before the write.
       *
       * @see ../../../node_modules/effect/src/Effect.ts (fromOption)
       */
      const readForUpdate = Effect.fn("ResourceLifecycle.readForUpdate")(
        (current: ResourceNode) =>
          read(current).pipe(
            Effect.flatMap(Effect.fromOption),
            Effect.map(({ outputs }) => outputs),
          ),
      );

      /**
       * The confirmUpdate operation waits for the requested configuration
       * at the identity the policy expects after its write. Most updates keep
       * the saved identity. An attachment can move to a different identity
       * while the stack still needs the old one for recovery.
       *
       * @see ./resourceStabilization.ts (waitForPresence)
       * @see ../../../node_modules/effect/src/Effect.ts (fn)
       */
      const confirmUpdate = Effect.fn("ResourceLifecycle.confirmUpdate")(
        function* <E = never, R = never>(
          node: ResourceNode,
          expectedOutputs: Schema.Json,
          accepts: Confirmation<Outputs, E, R>,
        ) {
          const identified = yield* model.withOutputs(node, expectedOutputs);

          const observed = yield* confirm(identified, accepts);

          const result: ResourceCommandResult = ResourceCommandResult.Updated({
            node: observed.node,
          });

          return result;
        },
      );

      /**
       * The observe operation lets reconciliation distinguish a missing resource
       * from a failed read. For a present resource, the registration can return
       * additional details without adding them to the saved outputs.
       *
       * @see ../../../docs/application/resource-operations.md (Read a saved resource)
       */
      const observe = <E = never, R = never>(
        { node }: { readonly node: ResourceNode },
        project: (
          outputs: Outputs,
        ) => Effect.Effect<Schema.JsonObject, E, R> = Effect.succeed,
      ) =>
        Effect.gen(function* () {
          const observed = yield* read(node);

          const present = yield* observed.pipe(
            Option.map(({ node, outputs }) =>
              project(outputs).pipe(
                Effect.map((observed) =>
                  ResourceObservation.Present({ node, observed }),
                ),
              ),
            ),
            Effect.transposeOption,
          );

          const result: ResourceCommandResult = ResourceCommandResult.Observed({
            observation: Option.getOrElse(present, () =>
              ResourceObservation.Missing({ node }),
            ),
          });

          return result;
        }).pipe(Effect.withSpan("ResourceLifecycle.observe"));

      return {
        observe,
        create,
        readForUpdate,
        confirmUpdate,
        remove,
      };
    }),
  },
) {
  /**
   * The commands function matches the actions supported by a native
   * lifecycle. The matcher infers the return type from the registered actions.
   *
   * @see ../../../docs/development/effect-native-development.md (Let Effect infer channels at the call site)
   * @see ../../../node_modules/effect/src/Match.ts (typeTags)
   */
  static commands = Match.typeTags<LifecycleCommand>();

  /**
   * The execute method runs a direct command or the corresponding step in a
   * reviewed plan. Only a reviewed update supplies the saved node required
   * for confirmation.
   *
   * @see ../../../node_modules/effect/src/Match.ts (tag and when)
   * @see ../../../node_modules/effect/src/Effect.ts (fromOption and flatMap)
   */
  static execute<E, R>(
    run: (
      action: LifecycleCommand,
    ) => Effect.Effect<ResourceCommandResult, E, R>,
  ) {
    const execute = Effect.fn("ResourceLifecycle.execute")(
      (command: ResourceCommand) => {
        const action = Match.value(command).pipe(
          Match.tag("Apply", ({ decision }) => decision),
          Match.orElse((direct) => direct),
        );

        const lifecycleAction = Match.value(action).pipe(
          Match.tag("Read", "Create", "Destroy", (supported) => supported),
          Match.tag("Delete", ({ node, pendingUpdate }) =>
            ResourceCommand.Destroy({ node, pendingUpdate }),
          ),
          Match.when(
            { _tag: "Update", current: Match.defined },
            ({ node, current }): ResourceUpdate => ({
              _tag: "Update",
              node,
              current,
              command,
            }),
          ),
          Match.option,
        );

        return Effect.fromOption(
          lifecycleAction,
          () => new ResourceCommandUnsupported({ command }),
        ).pipe(Effect.flatMap(run));
      },
    );

    return { execute };
  }

  /**
   * The unsupported method records the original command when a registration
   * has no operation for it.
   *
   * @see ./lifecycle.ts (ResourceCommandUnsupported)
   */
  static unsupported({ command }: { readonly command: ResourceCommand }) {
    return Effect.fail(new ResourceCommandUnsupported({ command }));
  }
}
