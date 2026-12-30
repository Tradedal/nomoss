import {
  Context,
  Data,
  type Duration,
  Effect,
  Filter,
  Function as Fn,
  Layer,
  Match,
  Option,
  type Schema,
  Stream,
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
import {
  ResourceCommandCreation,
  type ResourceCommandFailure,
  ResourceUpdateRejected,
} from "./resourceCommandPolicy.js";
import { ResourceDeletionPolicy } from "./resourceDeletionPolicy.js";
import { ResourceStabilization } from "./resourceStabilization.js";

// CLEANUP_Q [manual-effect-channels] Keep the identity and ownership contract here and infer channels from the composed provider read.
interface ResourceLifecycleLookup<
  Outputs extends Schema.JsonObject,
  Identity,
  Failure,
  Services,
  OwnershipFailure,
> {
  readonly identity: Schema.Schema<Identity>;
  readonly lookup: (
    identity: Identity,
    node: ResourceNode,
  ) => Effect.Effect<Option.Option<Outputs>, Failure, Services>;
  readonly ownership?: {
    readonly matches: (saved: Identity, observed: Outputs) => boolean;
    readonly onMismatch: (saved: Identity) => OwnershipFailure;
  };
  readonly projectOutputs?: (outputs: Outputs) => Schema.JsonObject;
  /**
   * The confirmationFailure callback stops a pending write when a provider
   * reports a terminal failure. The stack can still read the failed object
   * and remove it by its saved identity.
   *
   * @see ../../../refs/effect/packages/effect/src/Stream.ts (tap)
   */
  readonly confirmationFailure?: (
    observed: Outputs,
  ) => Option.Option<ResourceCommandFailure>;
}

export type ResourceUpdate = Extract<PlanDecision, { _tag: "Update" }> & {
  readonly command: ResourceCommand;
};

type LifecycleCommand =
  | Extract<ResourceCommand, { _tag: "Read" | "Create" | "Destroy" }>
  | ResourceUpdate;

class ResourceDrift extends Data.TaggedError("ResourceDrift")<{
  readonly logicalId: string;
}> {
  override get message() {
    return `The provider settings for "${this.logicalId}" differ from the last confirmed declaration.`;
  }
}

const makeResourceLifecycle = Effect.gen(function* () {
  const model = yield* ResourceModel;
  const stabilization = yield* ResourceStabilization;

  return {
    // CLEANUP_Q [manual-effect-channels] Compose the provider read at registration so Effect infers its failures and services.
    forResource<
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
      const {
        projectOutputs: persisted = Fn.identity,
        confirmationFailure = Option.none,
      } = resource;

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

      const observeResource = Effect.fnUntraced(function* (node: ResourceNode) {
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

      const observations = (node: ResourceNode) =>
        Stream.fromEffectSchedule(
          observeResource(node),
          stabilization.observationSchedule,
        ).pipe(
          Stream.filterMap(Filter.fromPredicateOption((observed) => observed)),
          Stream.tap(({ outputs }) =>
            confirmationFailure(outputs).pipe(
              Option.map(Effect.fail),
              Effect.transposeOption,
            ),
          ),
        );

      const confirm = Fn.flow(
        Stream.runHead,
        Effect.flatMap(Effect.fromOption),
        Effect.timeout(timeout),
      );

      const created = ({ node }: { readonly node: ResourceNode }) =>
        ResourceCommandResult.Created({ node });

      const confirmCreated = Fn.flow(Stream.map(created), confirm);

      /**
       * Supply a retirement condition when the provider keeps retired objects
       * readable. After an interrupted removal, the first read can confirm
       * retirement or absence and release the saved identity. If the resource
       * is still active, use `pendingUpdate` to clean up changes left by an
       * unfinished update before removing it.
       *
       * @see ../../../docs/design/resource-operations.md (Remove a resource)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (andThen and transposeOption)
       */
      // CLEANUP_Q [manual-effect-channels] Compose the inferred delete Effect between the shared ownership and absence checks.
      const remove = <RequestFailure, RequestServices>(
        request: (
          resource: ResourceRemoval & {
            readonly identity: Identity;
            readonly observed: Outputs;
          },
        ) => Effect.Effect<void, RequestFailure, RequestServices>,
        isRetired: (outputs: Outputs) => boolean = Fn.constFalse,
      ) =>
        Effect.fn("ResourceLifecycle.remove")(function* ({
          node,
          pendingUpdate,
        }: ResourceRemoval) {
          yield* ResourceDeletionPolicy.check(node);
          const identity = yield* model.decodeOutputs(node, resource.identity);

          const observeActive = () =>
            lookup(identity, node).pipe(
              Effect.map(Option.filter((outputs) => !isRetired(outputs))),
            );

          yield* observeActive().pipe(
            Effect.flatMap((observed) =>
              Option.map(observed, (outputs) =>
                request({
                  identity,
                  observed: outputs,
                  node,
                  pendingUpdate,
                }).pipe(
                  ResourceDeletionPolicy.forRemoval(node),
                  Effect.andThen(
                    observeActive().pipe(stabilization.waitForAbsence(timeout)),
                  ),
                ),
              ).pipe(Effect.transposeOption),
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
       * Creation can resume from its saved provider identity if a previous
       * attempt failed after submission. Run any follow-up configuration
       * after the first observation, then confirm it using the same identity.
       *
       * @see ../../../docs/design/resource-operations.md (Create a resource and Replace a resource)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (uninterruptibleMask)
       */
      // CLEANUP_Q [manual-effect-channels] Infer the submission failure used to classify rejected writes when composing the checkpoint.
      const create = Effect.fn("ResourceLifecycle.create")(function* <E, R>(
        node: ResourceNode,
        request: Effect.Effect<Outputs, E, R>,
        options: {
          readonly checkpoint: Schema.Schema<Outputs>;
          readonly definitiveRejection?: (failure: E) => boolean;
          readonly matches?: (created: Outputs, observed: Outputs) => boolean;
        },
      ) {
        const {
          matches = Fn.constTrue,
          checkpoint,
          definitiveRejection = Fn.constFalse,
        } = options;

        const creation = yield* ResourceCommandCreation;

        const finish = Effect.fnUntraced(function* (created: Outputs) {
          const identified = yield* model.withOutputs(node, persisted(created));

          const afterConfiguration = observations(identified);
          const observed = yield* afterConfiguration.pipe(
            Stream.filter(({ outputs }) => matches(created, outputs)),
            confirm,
          );

          return { identified, observed, afterConfiguration };
        });

        const submit = Option.match(creation, {
          onNone: () => request,
          onSome: ({ submitted, record, reject }) => {
            const recordSubmission = Effect.fnUntraced(function* (
              outputs: Outputs,
            ) {
              const accepted = yield* model.withOutputs(
                node,
                persisted(outputs),
              );

              yield* record(accepted);

              return outputs;
            });

            const rejectSubmission = (failure: E) =>
              reject().pipe(
                Effect.when(Effect.succeed(definitiveRejection(failure))),
                Effect.flatMap(() => Effect.fail(failure)),
              );

            return Option.match(submitted, {
              onSome: (pending) => model.decodeOutputs(pending, checkpoint),

              // Effect.uninterruptibleMask in refs/effect/packages/effect/src/Effect.ts
              // lets the provider request be cancelled. Once the provider accepts
              // it, save the identity before a retry can submit the request again.
              onNone: () =>
                Effect.uninterruptibleMask((restore) =>
                  restore(request).pipe(
                    Effect.matchEffect({
                      onFailure: rejectSubmission,
                      onSuccess: recordSubmission,
                    }),
                  ),
                ),
            });
          },
        });

        const accepted = yield* submit;

        return yield* finish(accepted);
      });

      const readForUpdate = Effect.fn("ResourceLifecycle.readForUpdate")(
        (current: ResourceNode) =>
          observeResource(current).pipe(
            Effect.flatMap(Effect.fromOption),
            Effect.map(({ outputs }) => outputs),
          ),
      );

      /**
       * Pass the identity expected after the update, which may differ from
       * the last applied identity. Add the policy's readiness check with
       * Stream.filter or Stream.filterEffect before confirming the update.
       *
       * @see ../../../docs/design/resource-operations.md (Update a resource)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (filter and filterEffect)
       */
      const observeUpdate = (
        node: ResourceNode,
        expectedOutputs: Schema.Json,
      ) =>
        model.withOutputs(node, expectedOutputs).pipe(Effect.map(observations));

      const confirmUpdate = Fn.flow(
        Stream.map(({ node }: { readonly node: ResourceNode }) =>
          ResourceCommandResult.Updated({ node }),
        ),
        confirm,
      );

      /**
       * A missing observation means the provider confirmed absence. An
       * unsuccessful read leaves the saved identity available for retry.
       * For a present resource, planning receives the full observation while
       * the saved node contains only the declared outputs.
       *
       * @see ../../../docs/design/resource-operations.md (Read a saved resource)
       * @see ../../../refs/effect/packages/effect/src/Option.ts (match)
       */
      const observe = Effect.fn("ResourceLifecycle.observe")(function* ({
        node,
        matches = Fn.constTrue,
      }: {
        readonly node: ResourceNode;
        readonly matches?: (outputs: Outputs) => boolean;
      }) {
        const observed = yield* observeResource(node);

        yield* Effect.fail(
          new ResourceDrift({ logicalId: node.key.logicalId }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Option.exists(observed, ({ outputs }) => !matches(outputs)),
            ),
          ),
        );

        const observation = Option.match(observed, {
          onNone: () => ResourceObservation.Missing({ node }),
          onSome: ({ node, outputs }) =>
            ResourceObservation.Present({ node, observed: outputs }),
        });
        const result: ResourceCommandResult = ResourceCommandResult.Observed({
          observation,
        });

        return result;
      });

      /**
       * The direct method lets a policy use the same confirmation rule
       * after creation and after an update that preserves the resource ID.
       * The checkpoint schema must accept the saved outputs alone because
       * a retry can start before the first successful provider read.
       * Before deletion the stack compares the live primary identifier with
       * the saved one. A reused name must not authorize deletion of another
       * resource.
       *
       * The prepare callback receives the prior declaration on updates so
       * a policy can reject a removed property that the provider would retain.
       * A failure here tells the planner that the provider received no write.
       * A policy can omit update when every input change requires replacement.
       * In that case a direct update fails before the provider read.
       *
       * Provide configureAfterCreate when the provider accepts a setting
       * only after creation. The stack saves the identity first. A retry
       * can repeat the callback, so it must tolerate a completed write.
       * Mark a rejection as definitive only when the provider could not
       * have accepted the create request.
       *
       * Enable verifyRead when the same settings must still match during
       * reconciliation. A mismatch preserves the last confirmed declaration
       * for repair. Updates and removal still use the live identity check.
       *
       * @see ../../../docs/design/resource-operations.md (Create a resource and Update a resource)
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (filter)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (fromOption)
       */
      const direct = <Desired>(definition: {
        readonly verifyRead?: boolean;
        readonly definitiveRejection?: (
          failure: ResourceCommandFailure,
        ) => boolean;
        readonly checkpoint: Schema.Schema<Outputs>;
        readonly prepare: (
          node: ResourceNode,
          update: Option.Option<ResourceUpdate>,
        ) => Effect.Effect<Desired, ResourceCommandFailure>;
        readonly create: (
          desired: Desired,
        ) => Effect.Effect<Outputs, ResourceCommandFailure>;
        readonly configureAfterCreate?: (
          desired: Desired,
          observed: Outputs,
        ) => Effect.Effect<unknown, ResourceCommandFailure>;
        readonly update?: (
          desired: Desired,
          observed: Outputs,
        ) => Effect.Effect<unknown, ResourceCommandFailure>;
        readonly matches: (desired: Desired, observed: Outputs) => boolean;
        readonly destroy: (
          identity: Identity,
          observed: Outputs,
        ) => Effect.Effect<unknown, ResourceCommandFailure>;
      }) => {
        const createResource = Effect.fn("ResourceLifecycle.direct.create")(
          function* ({ node }: { readonly node: ResourceNode }) {
            const desired = yield* definition.prepare(node, Option.none());

            const { observed, afterConfiguration } = yield* create(
              node,
              definition.create(desired),
              {
                checkpoint: definition.checkpoint,
                definitiveRejection:
                  definition.definitiveRejection ?? Fn.constFalse,
                matches: (_, outputs) =>
                  definition.configureAfterCreate !== undefined ||
                  definition.matches(desired, outputs),
              },
            );

            const pending = Option.fromUndefinedOr(
              definition.configureAfterCreate,
            ).pipe(
              Option.filter(
                () => !definition.matches(desired, observed.outputs),
              ),
            );
            const confirmed = afterConfiguration.pipe(
              Stream.filter(({ outputs }) =>
                definition.matches(desired, outputs),
              ),
              confirmCreated,
            );

            return yield* Option.match(pending, {
              onNone: () => Effect.succeed(created(observed)),
              onSome: (configure) =>
                configure(desired, observed.outputs).pipe(
                  Effect.andThen(confirmed),
                ),
            });
          },
        );

        const updateResource = Effect.fn("ResourceLifecycle.direct.update")(
          function* (update: ResourceUpdate) {
            const write = yield* Effect.fromOption(
              Option.fromUndefinedOr(definition.update),
              () => new ResourceCommandUnsupported({ command: update.command }),
            );

            const { node, current } = update;
            const desired = yield* definition
              .prepare(node, Option.some(update))
              .pipe(
                Effect.mapError(
                  (cause) => new ResourceUpdateRejected({ cause }),
                ),
              );

            const saved = yield* readForUpdate(current);

            yield* write(desired, saved);

            const changes = yield* observeUpdate(node, current.outputs);

            return yield* changes.pipe(
              Stream.filter(({ outputs }) =>
                definition.matches(desired, outputs),
              ),
              confirmUpdate,
            );
          },
        );

        const execute = Effect.fn("ResourceLifecycle.execute")(
          ResourceLifecycle.commandAction,
          Effect.flatMap(
            ResourceLifecycle.commands({
              Create: createResource,
              Read: Effect.fnUntraced(function* ({ node }) {
                const expected = yield* Effect.suspend(() =>
                  definition.prepare(node, Option.none()),
                ).pipe(
                  Effect.when(Effect.succeed(definition.verifyRead === true)),
                );

                return yield* observe({
                  node,
                  matches: (outputs) =>
                    Option.isNone(expected) ||
                    definition.matches(expected.value, outputs),
                });
              }),
              Update: updateResource,
              Destroy: remove(({ identity, observed, node }) =>
                model.withObservedOutputs(node, persisted(observed)).pipe(
                  Effect.andThen(() => definition.destroy(identity, observed)),
                  Effect.asVoid,
                ),
              ),
            }),
          ),
        );

        return { execute };
      };

      return {
        direct,
        observe,
        create,
        created,
        confirmCreated,
        readForUpdate,
        observeUpdate,
        confirmUpdate,
        remove,
      };
    },
  };
});

export class ResourceLifecycle extends Context.Service<ResourceLifecycle>()(
  "nomoss/core/resource/resourceLifecycle",
  { make: makeResourceLifecycle },
) {
  static readonly layer = Layer.effect(
    ResourceLifecycle,
    ResourceLifecycle.make,
  );

  static commands = Match.typeTags<LifecycleCommand>();

  /**
   * Resolve reviewed and direct commands before invoking the provider handler.
   * Removal uses the saved identity and keeps a pending update available so
   * the handler can clean up any changes made before the update stopped.
   */
  static commandAction(command: ResourceCommand) {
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
    );
  }

  static unsupported({ command }: { readonly command: ResourceCommand }) {
    return Effect.fail(new ResourceCommandUnsupported({ command }));
  }
}
