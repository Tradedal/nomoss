import {
  Array as Arr,
  Cause,
  Config,
  Context,
  Data,
  Deferred,
  Effect,
  Equal,
  Exit,
  Graph,
  HashMap,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Result,
  Schema,
  Semaphore,
  Struct,
} from "effect";
import { Assets, assetsLayer } from "../asset.js";
import {
  PlanDecision,
  type ResourceActionResult,
  ResourceCommand,
  ResourceCommandResult,
  ResourceObservation,
} from "../resource/lifecycle.js";
import {
  PlanAction,
  type PlanAction as PlanActionValue,
  ResourceModel,
  type ResourceNode,
  type ResourceOperation,
  type ResourcePlan,
  type ResourceSchemaAnnotation,
  resourceGeneration,
  resourceInstanceKey,
} from "../resource/model.js";
import {
  ResourceCommandCreation,
  ResourceCommandExecutionFailed,
  ResourceCommandPolicy,
  ResourceCommandProgress,
  ResourceCommandRemoval,
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "../resource/resourceCommandPolicy.js";
import {
  ResourceDeletionDenied,
  ResourceDeletionPolicy,
} from "../resource/resourceDeletionPolicy.js";
import {
  type AdoptionReaders,
  ResourceGraphStore,
  resourceGraphStoreLayer,
} from "../resource/resourceGraphStore.js";
import {
  ResourceOutputResolver,
  resourceOutputResolverLayer,
} from "../resource/resourceOutputResolver.js";
import {
  type ResourceCreateAttempt,
  type ResourceState,
  ResourceStateSchema,
  type ResourceStateSnapshot,
} from "../state/resourceState.js";
import {
  ResourceStateStore,
  resourceStateStoreBaseLayer,
} from "../state/stateStore.js";
import type { ResourceDependencyGraph } from "./planner.js";
import { ResourcePlanner, resourcePlannerLayer } from "./planner.js";
import {
  ResourceStackProgress,
  resourceStackProgressLayer,
} from "./resourceStackProgress.js";

export type ResourcePreparedStack = {
  readonly stackName: string;
  readonly desired: ResourceDependencyGraph;
  readonly readers?: AdoptionReaders;
};

const adoptionReaders = Context.Reference<AdoptionReaders>(
  "nomoss/core/stack/adoptionReaders",
  { defaultValue: HashMap.empty },
);

const matchesIdentity = Record.isSubrecordBy(Schema.toEquivalence(Schema.Json));

class ResourceAdoptionRejected extends Data.TaggedError(
  "ResourceAdoptionRejected",
)<{
  readonly message: string;
}> {}

class ResourceAdoptionChanged extends Data.TaggedError(
  "ResourceAdoptionChanged",
)<{
  readonly logicalId: string;
}> {
  override get message() {
    return `Keep the saved adoption selection for "${this.logicalId}". Declare a different logical ID to adopt a different resource.`;
  }
}

const sameAdoption = Schema.toEquivalence(
  Schema.UndefinedOr(Schema.JsonObject),
);

// Planning and reconciliation use the reader for the saved selection.
// A changed declaration must fail before it can read a different object.
// See ../../../refs/effect/packages/effect/src/HashMap.ts (get).
const checkSelections = Effect.fnUntraced(function* (
  saved: ReadonlyArray<ResourceNode>,
  declared: HashMap.HashMap<string, ResourceNode>,
) {
  const selections = yield* Effect.forEach(
    saved,
    ({ key: { logicalId }, adoption, lifecycle }) => {
      const desired = HashMap.get(declared, logicalId);
      const protectedBefore = lifecycle?.protected === true;

      return Option.match(desired, {
        onNone: () => Effect.succeed(Option.none<ResourceNode>()),
        onSome: (node) =>
          Effect.succeed(node).pipe(
            Effect.filterOrFail(
              (resource) => sameAdoption(resource.adoption, adoption),
              () => new ResourceAdoptionChanged({ logicalId }),
            ),
            Effect.filterOrFail(
              (resource) =>
                !protectedBefore || resource.lifecycle !== undefined,
              () =>
                new ResourceDeletionDenied({
                  message: `Cannot clear deletion protection for ${logicalId} by omitting the lifecycle setting. Set lifecycle.protected to false and run update first.`,
                }),
            ),
            Effect.map(
              Option.liftPredicate(
                (resource) =>
                  (resource.lifecycle?.protected === true) !== protectedBefore,
              ),
            ),
          ),
      });
    },
  );

  return Arr.getSomes(selections);
});

export type ResourceApplyResult = {
  readonly stackName: string;
  readonly plan: ResourcePlan;
  readonly applied: boolean;
  readonly resources: ReadonlyArray<ResourceNode>;
};

export type ResourceDestroyResult = {
  readonly stackName: string;
  readonly plan: ResourcePlan;
  readonly destroyed: boolean;
  readonly resources: ReadonlyArray<ResourceNode>;
};

export interface ResourceStackPlan extends ResourcePreparedStack {
  readonly state: ResourceStateSnapshot;
  readonly plan: ResourcePlan;
}

export interface ResourceApplyPlan extends ResourceStackPlan {
  readonly _tag: "Apply";
}

export interface ResourceDestroyPlan extends ResourceStackPlan {
  readonly _tag: "Destroy";
}

export class ResourcePlanInvalidated extends Data.TaggedError(
  "ResourcePlanInvalidated",
)<{
  readonly stackName: string;
}> {
  override get message() {
    return `Saved state changed for stack ${this.stackName}; prepare a new plan`;
  }
}

export type ResourceReconcileResult = {
  readonly stackName: string;
  readonly resources: ReadonlyArray<ResourceNode>;
  readonly missing: ReadonlyArray<ResourceNode>;
  readonly undeclared: ReadonlyArray<ResourceNode>;
};

export class ResourceActionResultExpected extends Data.TaggedError(
  "ResourceActionResultExpected",
)<{
  readonly action: PlanActionValue;
  readonly result: ResourceCommandResult;
}> {}

export class ResourceCurrentNodeMissing extends Data.TaggedError(
  "ResourceCurrentNodeMissing",
)<{
  readonly action: PlanActionValue;
}> {}

/**
 * The ResourceOperationInProgress error tells the caller how to resume work
 * on an instance whose provider state may differ from its last confirmed
 * configuration. A new request cannot take the place of the saved operation
 * while the stack may need that operation to recover or finish removal.
 */
export class ResourceOperationInProgress extends Data.TaggedError(
  "ResourceOperationInProgress",
)<{
  readonly logicalId: string;
  readonly operation?: "Create" | "Update" | "Delete";
}> {
  override get message() {
    const resource = `Resource "${this.logicalId}"`;

    return Match.value(this.operation).pipe(
      Match.when(
        "Create",
        () =>
          `${resource} has an unfinished creation. Retry apply with the original values to recover it.`,
      ),
      Match.when(
        "Update",
        () =>
          `${resource} has an unfinished update. Retry apply with the original values or remove the resource.`,
      ),
      Match.when(
        "Delete",
        () =>
          `${resource} has an unfinished removal. Finish removing it before applying a declaration that keeps it.`,
      ),
      Match.orElse(
        () =>
          `${resource} has an unfinished operation. Rerun the command that started it before changing the declaration or reconciling the stack.`,
      ),
    );
  }
}

export class ResourceObservationExpected extends Data.TaggedError(
  "ResourceObservationExpected",
)<{
  readonly node: ResourceNode;
  readonly result: ResourceCommandResult;
}> {
  override get message() {
    return `Could not confirm the provider state of resource "${this.node.key.logicalId}". Saved state was kept. Check the resource at the provider and run reconcile again.`;
  }
}

/**
 * The ResourceStackLifecycle service retains the prepared graph and saved state
 * that select each plan's actions so callers can review the plan before
 * execution. Planning, reconciliation, apply, and teardown use the prepared
 * stack. Recorded action outcomes explain completed work and failures to later
 * runs.
 */
export class ResourceStackLifecycle extends Context.Service<ResourceStackLifecycle>()(
  "nomoss/core/stack/resourceStackLifecycle",
  {
    make: Effect.gen(function* () {
      const graphStore = yield* ResourceGraphStore;
      const stateStore = yield* ResourceStateStore;
      const planner = yield* ResourcePlanner;
      const policy = yield* ResourceCommandPolicy;
      const outputResolver = yield* ResourceOutputResolver;
      const model = yield* ResourceModel;
      const progress = yield* ResourceStackProgress;
      const assets = yield* Assets;

      const equivalentStates = Schema.toEquivalence(
        Schema.Array(ResourceStateSchema),
      );

      /**
       * Reusing a logical ID for a different resource type leaves the old
       * resource available for removal. A create retry may use the saved
       * record only when the declaration still selects the same commands.
       *
       * @see ../../../refs/effect/packages/effect/src/Predicate.ts (Struct)
       */
      const matchesSchema = (saved: ResourceSchemaAnnotation) =>
        Predicate.Struct({
          provider: Equal.equals(saved.provider),
          service: Equal.equals(saved.service),
          resource: Equal.equals(saved.resource),
          operation: Equal.equals(saved.operation),
        });

      /**
       * The readSelection operation verifies the identity returned by a
       * declaration's reader. The original instance can use that reader for
       * reconciliation. A replacement has its own provider identity.
       *
       * @see ../state/stateStore.ts (findResourceOwner)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (isEffect)
       * @see ../../../refs/effect/packages/effect/src/Record.ts (isSubrecordBy)
       */
      const readSelection = Effect.fn("ResourceStackLifecycle.readSelection")(
        function* (
          command: Extract<ResourceCommand, { _tag: "Adopt" | "Read" }>,
        ) {
          const { node } = command;
          const { logicalId } = node.key;

          const readers = yield* adoptionReaders;
          const selection = Option.all({
            reader: HashMap.get(readers, logicalId),
            identity: Option.fromUndefinedOr(node.adoption),
          }).pipe(Option.filter(() => resourceGeneration(node) === 0));

          const reject = (message: string) =>
            new ResourceAdoptionRejected({
              message: logicalId + ": " + message,
            });

          return yield* Option.match(selection, {
            onNone: () => policy.execute(command),
            onSome: ({ reader, identity }) =>
              Effect.gen(function* () {
                const outputs = yield* Match.value(reader).pipe(
                  Match.when(Effect.isEffect, (read) => read),
                  Match.orElse((read) =>
                    Match.value(command).pipe(
                      Match.tag("Adopt", () =>
                        model.withOutputs(node, identity),
                      ),
                      Match.tag("Read", () => Effect.succeed(node)),
                      Match.exhaustive,
                      Effect.flatMap(read),
                    ),
                  ),
                );

                yield* Effect.fail(
                  reject("The provider returned a different identity."),
                ).pipe(
                  Effect.when(
                    Effect.succeed(
                      Record.isEmptyRecord(identity) ||
                        !matchesIdentity(identity, outputs),
                    ),
                  ),
                );

                const observe = Effect.fnUntraced(function* () {
                  const observed = yield* model.withObservedOutputs(
                    node,
                    outputs,
                  );

                  return ResourceCommandResult.Observed({
                    observation: ResourceObservation.Present({
                      node: observed,
                      observed: outputs,
                    }),
                  });
                });

                const claim = Effect.fnUntraced(function* () {
                  const adopted = yield* model.withOutputs(node, outputs);

                  const creation = yield* ResourceCommandCreation.pipe(
                    Effect.flatMap(Effect.fromOption),
                  );

                  // The adoption claim must also exclude a pending claim whose
                  // provider outputs have yet to reach the state store.
                  const owner = yield* creation.findOwner(
                    (other) =>
                      matchesSchema(node.schema)(other.schema) &&
                      ((Schema.is(Schema.JsonObject)(other.outputs) &&
                        matchesIdentity(identity, other.outputs)) ||
                        (other.adoption !== undefined &&
                          resourceGeneration(other) === 0 &&
                          matchesIdentity(other.adoption, outputs))),
                  );

                  yield* Effect.fail(
                    reject("Another resource already claims this identity."),
                  ).pipe(Effect.when(Effect.succeed(Option.isSome(owner))));

                  return ResourceCommandResult.Created({ node: adopted });
                });

                return yield* Match.value(command).pipe(
                  Match.tag("Read", () => observe()),
                  Match.tag("Adopt", () => claim()),
                  Match.exhaustive,
                );
              }).pipe(
                Effect.mapError(
                  (cause) =>
                    new ResourceCommandExecutionFailed({ command, cause }),
                ),
              ),
          });
        },
      );

      /**
       * The execute operation uses the saved retention setting even after the
       * declaration disappears. Completing removal locally releases ownership
       * of a retained object without asking the provider to delete it.
       *
       * @see ../../../refs/effect/packages/effect/src/Match.ts (when and tag)
       */
      const execute = (command: ResourceCommand) =>
        Match.value(command).pipe(
          Match.when(
            {
              _tag: "Apply",
              decision: {
                _tag: Match.is("Delete", "Destroy"),
                node: { retainOnDelete: true },
              },
            },
            ({ decision }) =>
              Effect.succeed(
                ResourceCommandResult.Destroyed({ node: decision.node }),
              ),
          ),
          Match.tag("Adopt", "Read", readSelection),
          Match.orElse((request) => policy.execute(request)),
        );

      /**
       * A create request can reach the provider before Nomoss saves the
       * identity needed for removal. While that outcome is uncertain,
       * planning rejects teardown or an apply that drops the declaration
       * or changes its type. A retry needs the original declaration to
       * recover the resource before removal can address it.
       *
       * @see ../state/resourceState.ts (ResourceCreateAttemptSchema)
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const checkPendingCreations = Effect.fnUntraced(function* (
        states: ReadonlyArray<ResourceState>,
        declared: (node: ResourceNode) => boolean,
      ) {
        const awaitingIdentity = Match.type<ResourceState>().pipe(
          Match.when(
            { _tag: "Creating", attempt: Match.defined },
            ({ submitted, node }) =>
              Option.liftPredicate(node, () =>
                Predicate.isUndefined(submitted),
              ),
          ),
          Match.orElse(() => Option.none()),
        );

        const undeclaredAttempt = Arr.findFirst(states, (state) =>
          awaitingIdentity(state).pipe(Option.filter(Predicate.not(declared))),
        );

        yield* undeclaredAttempt.pipe(
          Option.map((node) =>
            Effect.fail(
              new ResourceOperationInProgress({
                logicalId: node.key.logicalId,
                operation: "Create",
              }),
            ),
          ),
          Effect.transposeOption,
          Effect.asVoid,
        );
      });

      /**
       * The validateResourceOperation method checks resolved inputs before
       * the stack records a new action. A submitted creation or unfinished
       * update can resume with its saved request. Removal can use that
       * request to find changes the provider made before confirmation.
       *
       * @see ../../../refs/effect/packages/effect/src/Match.ts (whenOr and when)
       * @see ../../../refs/effect/packages/effect/src/Result.ts (liftPredicate)
       */
      const validateResourceOperation = Effect.fn(
        "ResourceStackLifecycle.validateResourceOperation",
      )((action: ResourceOperation, saved: Option.Option<ResourceState>) =>
        Match.value({ action, saved: Option.getOrUndefined(saved) }).pipe(
          Match.whenOr(
            {
              action: { _tag: "Create" },
              saved: { _tag: "Creating", submitted: true },
            },
            {
              action: { _tag: "Create" },
              saved: { _tag: "Creating", attempt: Match.defined },
            },
            { action: { _tag: "Update" }, saved: { _tag: "Updating" } },
            ({ action, saved }) =>
              Result.liftPredicate(
                action.node,
                (requested) =>
                  matchesSchema(saved.node.schema)(requested.schema) &&
                  sameAdoption(requested.adoption, saved.node.adoption) &&
                  model.propsEqual(requested, saved.node),
                (requested) =>
                  new ResourceOperationInProgress({
                    logicalId: requested.key.logicalId,
                    operation: action._tag,
                  }),
              ),
          ),
          Match.when(
            {
              action: { _tag: Match.is("Create", "Update") },
              saved: { _tag: "Deleting" },
            },
            ({ action }) =>
              Result.fail(
                new ResourceOperationInProgress({
                  logicalId: action.node.key.logicalId,
                  operation: "Delete",
                }),
              ),
          ),
          Match.orElse(({ action }) => Result.succeed(action.node)),
          Effect.fromResult,
          Effect.asVoid,
        ),
      );

      /**
       * The resolveAction service method requires applied source values for
       * deferred creation and update inputs. Missing or invalid values stop
       * the mutation, while removal actions retain their saved provider identities.
       */
      const resolveAction = Effect.fn("ResourceStackLifecycle.resolveAction")(
        function* (
          graph: ResourceDependencyGraph,
          resources: ReadonlyArray<ResourceNode>,
          action: ResourceOperation,
        ) {
          const node = yield* Match.value(action).pipe(
            Match.tag("Create", "Update", (pending) =>
              graphStore
                .dependencyEdgesOf(graph, pending.node.key)
                .pipe(
                  Effect.flatMap((dependencies) =>
                    outputResolver.resolveNode(
                      pending.node,
                      resources,
                      dependencies,
                    ),
                  ),
                ),
            ),
            Match.orElse(() => Effect.succeed(action.node)),
          );

          const resolved: ResourceOperation = Match.value(action).pipe(
            Match.tag("Create", () => PlanAction.Create({ node })),
            Match.tag("Update", ({ current }) =>
              PlanAction.Update({ node, current }),
            ),
            Match.tag("Delete", "Destroy", () => action),
            Match.exhaustive,
          );

          return resolved;
        },
      );

      /**
       * The applyAction service method lets dependent actions use provider
       * values after the stack saves them. If the caller interrupts a
       * provider request before confirmation, the next run can use the
       * saved update inputs to recover. Saving those inputs before the
       * request lets teardown recover the original values even if a
       * dependency has since returned different ones.
       */
      const applyAction = Effect.fn("ResourceStackLifecycle.applyAction")(
        function* (
          graph: ResourceDependencyGraph,
          stackName: string,
          action: ResourceOperation,
        ) {
          yield* Effect.spanAnnotations.pipe(
            Effect.flatMap(Effect.annotateCurrentSpan),
          );

          const states = yield* stateStore.loadResourceStates(stackName);

          const resolvedAction: ResourceOperation = yield* resolveAction(
            graph,
            stateStore.dependencyResources(states),
            action,
          ).pipe(
            Effect.tapErrorTag(
              [
                "ResourceOutputResolutionMissing",
                "ResourceOutputPropertyPathInvalid",
                "ResourceOutputSchemaMissing",
                "ResourceEntityTypeMismatch",
                "ResourceReferenceSourceMismatch",
                "ResourceRequestSchemaMissing",
                "SchemaError",
              ],
              (failure) =>
                stateStore.markResourceFailure(stackName, action.node, failure),
            ),
          );

          const savedInstance = Arr.findFirst(
            states,
            (state) =>
              resourceInstanceKey(state.node) ===
              resourceInstanceKey(resolvedAction.node),
          );

          yield* validateResourceOperation(resolvedAction, savedInstance);

          const unchanged = Match.value(resolvedAction).pipe(
            Match.tag("Update", ({ node, current }) =>
              Option.some(current).pipe(
                Option.filter(() => model.propsEqual(node, current)),
              ),
            ),
            Match.orElse(() => Option.none<ResourceNode>()),
          );

          const started = yield* stateStore.markResourceStarted(
            stackName,
            resolvedAction,
          );

          const submitted = Match.value(started).pipe(
            Match.when({ _tag: "Creating", submitted: true }, ({ node }) =>
              Option.some(node),
            ),
            Match.orElse(() => Option.none()),
          );

          const attempt = Match.value(started).pipe(
            Match.tag("Creating", ({ attempt }) =>
              Option.fromUndefinedOr(attempt),
            ),
            Match.orElse(() => Option.none()),
          );
          const canSubmit = Match.value(started).pipe(
            Match.when({ _tag: "Creating", unsubmitted: true }, () => true),
            Match.orElse(() => false),
          );

          const creation = Option.some({
            submitted,
            attempt,
            canSubmit,
            findOwner: (matches: (candidate: ResourceNode) => boolean) =>
              stateStore.findResourceOwner(
                stackName,
                resolvedAction.node,
                matches,
              ),
            recordAttempt: (attempt: ResourceCreateAttempt) =>
              stateStore.recordResourceCreateAttempt(
                stackName,
                resolvedAction.node,
                attempt,
              ),
            recordReceipt: (receipt: Schema.JsonObject) =>
              stateStore.recordResourceCreateReceipt(
                stackName,
                resolvedAction.node,
                receipt,
              ),
            record: (node: ResourceNode) =>
              stateStore.recordResourceCreation(stackName, node),
            reject: () =>
              stateStore.rejectResourceCreation(stackName, resolvedAction.node),
          });

          yield* Effect.annotateCurrentSpan({
            "nomoss.resource.inputs_unchanged": Option.isSome(unchanged),
          });

          const pendingUpdate = Match.value(started).pipe(
            Match.tag("Deleting", ({ pendingUpdate }) => pendingUpdate),
            Match.orElse(() => undefined),
          );

          const removal = Match.value(started).pipe(
            Match.tag("Deleting", ({ checkpoint }) => ({
              checkpoint: Option.fromUndefinedOr(checkpoint),
              record: (data: NonNullable<typeof checkpoint>) =>
                stateStore.recordResourceRemoval(
                  stackName,
                  resolvedAction.node,
                  data,
                ),
            })),
            Match.option,
          );

          const decision: PlanDecision = Match.value(resolvedAction).pipe(
            Match.tag("Create", ({ node }) => PlanDecision.Create({ node })),
            Match.tag("Update", ({ node, current }) =>
              PlanDecision.Update({ node, current }),
            ),
            Match.tag("Delete", ({ node }) =>
              PlanDecision.Delete({ node, pendingUpdate }),
            ),
            Match.tag("Destroy", ({ node }) =>
              PlanDecision.Destroy({ node, pendingUpdate }),
            ),
            Match.exhaustive,
          );

          // The applyAction operation keeps the stack's recovery data available
          // to the provider. A retried create can reuse its physical name or
          // confirm the provider identity already saved for that generation.
          const command = Match.value(decision).pipe(
            // The adoption selection belongs to the original instance. Keep it
            // in the declaration while creating a replacement with a new identity.
            Match.when(
              { _tag: "Create", node: { adoption: Match.defined } },
              ({ node }) =>
                Match.value(resourceGeneration(node)).pipe(
                  Match.when(0, () =>
                    ResourceCommand.Adopt({ node, identity: node.adoption }),
                  ),
                  Match.orElse(() => ResourceCommand.Apply({ decision })),
                ),
            ),
            Match.orElse(() => ResourceCommand.Apply({ decision })),
          );

          const result = yield* execute(command).pipe(
            Effect.provideService(
              ResourceCommandStackName,
              Option.some(stackName),
            ),
            Effect.provideService(ResourceCommandCreation, creation),
            Effect.provideService(ResourceCommandRemoval, removal),
            Effect.interruptible,
            Effect.tapErrorTag("ResourceCommandExecutionFailed", ({ cause }) =>
              // The update operation can reject this attempt before any
              // provider change. An earlier attempt may have made changes,
              // so teardown needs its saved request even after a rejection.
              // See refs/effect/packages/effect/src/Match.ts (instanceOf).
              Match.value({
                action: resolvedAction,
                cause,
                saved: Option.getOrUndefined(savedInstance),
              }).pipe(
                Match.when(
                  {
                    action: { _tag: "Update" },
                    cause: Match.instanceOf(ResourceUpdateRejected),
                    saved: { _tag: Match.is("Created", "Updated") },
                  },
                  ({ saved }) =>
                    stateStore.rejectResourceUpdate(stackName, saved),
                ),
                Match.orElse(() =>
                  stateStore.markResourceFailure(stackName, action.node, cause),
                ),
              ),
            ),
            Effect.when(Effect.succeed(Option.isNone(unchanged))),
          );

          const providerNode = yield* result.pipe(
            Option.map((result) =>
              Match.value({ action: resolvedAction, result }).pipe(
                Match.when(
                  { action: { _tag: "Create" }, result: { _tag: "Created" } },
                  ({ result }) => Effect.succeed(result.node),
                ),
                Match.when(
                  { action: { _tag: "Update" }, result: { _tag: "Updated" } },
                  ({ result }) => Effect.succeed(result.node),
                ),

                Match.when(
                  {
                    action: { _tag: Match.is("Delete", "Destroy") },
                    result: { _tag: "Destroyed" },
                  },
                  ({ result }) => Effect.succeed(result.node),
                ),
                Match.when(
                  { action: { _tag: "Delete" }, result: { _tag: "Deleted" } },
                  ({ result }) => Effect.succeed(result.node),
                ),
                Match.orElse(() =>
                  Effect.fail(
                    new ResourceActionResultExpected({
                      action: resolvedAction,
                      result,
                    }),
                  ),
                ),
              ),
            ),
            Effect.transposeOption,
            Effect.tapErrorTag("ResourceActionResultExpected", (failure) =>
              stateStore.markResourceFailure(stackName, action.node, failure),
            ),
          );

          const providerResource = yield* providerNode.pipe(
            Option.orElse(() => unchanged),
            Effect.fromOption,
          );

          const appliedNode: ResourceNode = Option.match(
            Option.fromUndefinedOr(action.node.relationships),
            {
              onNone: () => Struct.omit(providerResource, ["relationships"]),
              onSome: (relationships) => ({
                ...providerResource,
                relationships,
              }),
            },
          );

          const savedNode: ResourceNode = Option.match(
            Option.fromUndefinedOr(resolvedAction.node.sensitivePropertyPaths),
            {
              onNone: () => appliedNode,
              onSome: (sensitivePropertyPaths) => ({
                ...appliedNode,
                sensitivePropertyPaths,
              }),
            },
          );

          const persistedNode = Option.match(
            Option.fromUndefinedOr(action.node.dependencyLogicalIds),
            {
              onNone: () => savedNode,
              onSome: (dependencyLogicalIds) => ({
                ...savedNode,
                dependencyLogicalIds,
              }),
            },
          );

          yield* Match.value(action).pipe(
            Match.tag("Delete", "Destroy", () =>
              stateStore.markResourceApplied(
                stackName,
                persistedNode,
                "Deleted",
              ),
            ),
            Match.tag("Create", () =>
              stateStore.markResourceApplied(
                stackName,
                persistedNode,
                "Created",
              ),
            ),
            Match.tag("Update", () =>
              stateStore.markResourceApplied(
                stackName,
                persistedNode,
                "Updated",
              ),
            ),
            Match.exhaustive,
          );

          const operation: ResourceActionResult["operation"] = Option.match(
            unchanged,
            {
              onNone: () => action._tag,
              onSome: () => "NoOp",
            },
          );
          const completed: ResourceActionResult = {
            node: persistedNode,
            operation,
          };

          return completed;
        },
        (effect, _graph, stackName, action) =>
          effect.pipe(
            Effect.uninterruptible,
            Effect.annotateSpans({
              "nomoss.stack.name": stackName,
              "nomoss.resource.logical_id": action.node.key.logicalId,
              "nomoss.resource.operation": action._tag,
              "nomoss.resource.provider": action.node.schema.provider,
              "nomoss.resource.service": action.node.schema.service,
              "nomoss.resource.type":
                action.node.schema.cloudControl?.typeName ??
                action.node.schema.resource,
            }),
          ),
      );

      /**
       * The applyActions service method returns an execution result for each
       * supplied operation in the supplied order. Distinct provider instances
       * sharing a logical resource ID must have distinct generations. A saved
       * creation is reusable only when its resolved properties match the saved
       * request. A failure after removal retains both the intended creation and
       * the completed removal for retry. Success commits completed removals so
       * application outputs can advance to the remaining applied instance.
       */
      const applyActions = Effect.fn("ResourceStackLifecycle.applyActions")(
        function* (
          graph: ResourceDependencyGraph,
          stackName: string,
          operations: ReadonlyArray<ResourceOperation>,
        ) {
          const saved = yield* stateStore.loadResourceStates(stackName);

          const creations = Arr.filter(
            operations,
            Predicate.and(
              Predicate.Struct({ _tag: Equal.equals("Create") }),
              Predicate.not((operation: ResourceOperation) =>
                Arr.some(
                  saved,
                  (state) =>
                    resourceInstanceKey(state.node) ===
                    resourceInstanceKey(operation.node),
                ),
              ),
            ),
          );

          yield* Effect.forEach(creations, (create) =>
            stateStore.markResourceStarted(stackName, create),
          );

          const results: ReadonlyArray<ResourceActionResult> =
            yield* Effect.forEach(
              operations,
              Effect.fnUntraced(function* (operation) {
                const states = yield* stateStore.loadResourceStates(stackName);

                const completed = Arr.findFirst(
                  states,
                  Predicate.and(
                    (state: ResourceState) =>
                      resourceInstanceKey(state.node) ===
                      resourceInstanceKey(operation.node),
                    (state) =>
                      Match.value(operation).pipe(
                        Match.tag("Create", () =>
                          Predicate.Struct({
                            _tag: Predicate.or(
                              Equal.equals("Created"),
                              Equal.equals("Updated"),
                            ),
                          })(state),
                        ),
                        Match.tag(
                          "Delete",
                          "Destroy",
                          () => state._tag === "Deleted",
                        ),
                        Match.tag("Update", () => false),
                        Match.exhaustive,
                      ),
                  ),
                );

                yield* stateStore.loadResourceStates(stackName).pipe(
                  Effect.flatMap((states) =>
                    resolveAction(
                      graph,
                      stateStore.dependencyResources(states),
                      operation,
                    ),
                  ),
                  Effect.filterOrFail(
                    (requested) =>
                      requested._tag !== "Create" ||
                      Option.exists(completed, (state) =>
                        model.propsEqual(requested.node, state.node),
                      ),
                    () =>
                      new ResourceOperationInProgress({
                        logicalId: operation.node.key.logicalId,
                      }),
                  ),
                  Effect.when(Effect.succeed(Option.isSome(completed))),
                );

                const result: ResourceActionResult = yield* Option.match(
                  completed,
                  {
                    onNone: () => applyAction(graph, stackName, operation),
                    onSome: (state) =>
                      Effect.succeed({
                        node: state.node,
                        operation: "NoOp" as const,
                      }),
                  },
                );

                return result;
              }),
            );

          yield* Effect.forEach(
            Arr.dedupe(
              Arr.map(operations, (operation) => operation.node.key.logicalId),
            ),
            (logicalId) =>
              stateStore.completeResourceActions(stackName, { logicalId }),
          );

          return results;
        },
      );

      /**
       * The replacementRetirement helper selects the reviewed removal that
       * must wait for dependent requests to use the successor. A resource
       * that must release a provider constraint before creation keeps that
       * removal within its forward action.
       */
      const replacementRetirement = (action: PlanActionValue) =>
        Match.value(action).pipe(
          Match.tag("Replace", ({ node, operations }) =>
            Arr.findFirst(operations, PlanAction.$is("Destroy")).pipe(
              Option.filter(
                () => node.schema.replacement?.order === "createBeforeDestroy",
              ),
            ),
          ),
          Match.orElse(() => Option.none()),
        );

      /**
       * The executePlannedAction service method retains the current instance
       * when refreshed dependency values leave its request unchanged. Once a
       * successor has saved progress, execution completes the reviewed remaining
       * operations and returns that applied instance.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (Effect.onExit and Effect.uninterruptibleMask)
       */
      const executePlannedAction = Effect.fn(
        "ResourceStackLifecycle.executePlannedAction",
      )(
        (
          graph: ResourceDependencyGraph,
          stackName: string,
          action: PlanActionValue,
        ) =>
          Match.value(action).pipe(
            Match.tag("Replace", (replacement) =>
              Effect.gen(function* () {
                const before = yield* stateStore.loadSnapshot(stackName);

                const requested = yield* resolveAction(
                  graph,
                  stateStore.dependencyResources(before.states),
                  PlanAction.Create({ node: replacement.node }),
                );

                const started = Arr.some(
                  before.states,
                  (state) =>
                    resourceInstanceKey(state.node) ===
                    resourceInstanceKey(replacement.node),
                );

                // Dependency refresh can leave an immutable input unchanged.
                // In that case only changed mutable inputs need an update.
                const replace =
                  started ||
                  !replacement.conditional ||
                  planner.requiresReplacement(
                    requested.node,
                    replacement.current,
                  );

                const needsExecution = Predicate.or(
                  () => started,
                  Predicate.not((node: ResourceNode) =>
                    model.propsEqual(node, replacement.current),
                  ),
                )(requested.node);

                const retirement = replacementRetirement(replacement);
                const operations = Match.value(replace).pipe(
                  Match.when(
                    false,
                    (): ReadonlyArray<ResourceOperation> => [
                      PlanAction.Update({
                        node: {
                          ...requested.node,
                          generation: resourceGeneration(replacement.current),
                        },
                        current: replacement.current,
                      }),
                    ],
                  ),
                  Match.orElse(() =>
                    Arr.map(
                      Arr.filter(
                        replacement.operations,
                        (operation) =>
                          !Option.exists(
                            retirement,
                            (deferred) => deferred === operation,
                          ),
                      ),
                      (operation) =>
                        Match.value(operation).pipe(
                          Match.tag("Create", () =>
                            PlanAction.Create({ node: requested.node }),
                          ),
                          Match.orElse(() => operation),
                        ),
                    ),
                  ),
                );

                const results = yield* applyActions(
                  graph,
                  stackName,
                  operations,
                ).pipe(Effect.when(Effect.succeed(needsExecution)));

                yield* stateStore.completeResourceActions(
                  stackName,
                  replacement.node.key,
                );

                const expected = Match.value(needsExecution && replace).pipe(
                  Match.when(false, () => replacement.current),
                  Match.orElse(() => replacement.node),
                );

                const states = yield* stateStore.loadResourceStates(stackName);
                const resources = stateStore.dependencyResources(states);

                const applied = yield* Arr.findFirst(
                  resources,
                  (node) =>
                    resourceInstanceKey(node) === resourceInstanceKey(expected),
                ).pipe(Effect.fromOption);

                const operation = Match.value(
                  Option.exists(results, (results) =>
                    Arr.some(results, (result) => result.operation !== "NoOp"),
                  ),
                ).pipe(
                  Match.when(true, () =>
                    Match.value(replace).pipe(
                      Match.when(true, () => "Replace" as const),
                      Match.orElse(() => "Update" as const),
                    ),
                  ),
                  Match.orElse(() => "NoOp" as const),
                );
                const result: ResourceActionResult = {
                  node: applied,
                  operation,
                };

                return result;
              }),
            ),
            Match.orElse((operation) =>
              applyActions(graph, stackName, [operation]).pipe(
                Effect.flatMap((nodes) =>
                  Arr.head(nodes).pipe(Effect.fromOption),
                ),
              ),
            ),
          ),
        (operation, _graph, stackName, action) =>
          Effect.uninterruptibleMask((restore) =>
            progress.start(stackName, action).pipe(
              Effect.flatMap((active) =>
                restore(operation).pipe(
                  Effect.provideService(ResourceCommandProgress, (message) =>
                    progress.note(active, message),
                  ),
                  Effect.onExit((exit) => progress.finish(active, exit)),
                  Effect.map(({ node }) => node),
                ),
              ),
            ),
          ),
      );

      const authorizePlan = Effect.fn("ResourceStackLifecycle.authorizePlan")(
        function* (planned: ResourceStackPlan) {
          const { plan } = planned;

          const actions = Arr.flatten([
            ...plan.delete,
            ...(plan.deleteAfterUpdate ?? []),
            ...plan.destroy,
            ...plan.createOrUpdate,
          ]);
          const removals = Arr.getSomes(
            Arr.map(actions, (action) =>
              Match.value(action).pipe(
                Match.tag("Delete", "Destroy", ({ node }) => node),
                Match.tag("Replace", ({ current }) => current),
                Match.option,
              ),
            ),
          );

          yield* Effect.forEach(removals, ResourceDeletionPolicy.check, {
            discard: true,
          });
        },
      );

      /**
       * The planDestroy service method uses saved ownership and dependencies
       * so a resource removed from the declaration still gets destroyed. A
       * retry plans only instances whose removal has yet to succeed.
       */
      const planDestroy = Effect.fn("ResourceStackLifecycle.planDestroy")(
        function* (prepared: ResourcePreparedStack) {
          const state = yield* stateStore.loadSnapshot(prepared.stackName);

          yield* checkPendingCreations(state.states, () => false);

          const owned = stateStore.ownedResources(state.states);

          const destroy = yield* planner.destroyOwnedBatches(
            prepared.stackName,
            owned,
          );

          const plan: ResourcePlan = {
            createOrUpdate: [],
            delete: [],
            destroy,
          };

          const result: ResourceDestroyPlan = {
            _tag: "Destroy",
            stackName: prepared.stackName,
            desired: prepared.desired,
            state,
            plan,
          };

          yield* authorizePlan(result);
          return result;
        },
      );

      /**
       * validatePlan rejects execution when saved lifecycle records differ from
       * the plan's captured state. A phase-only change also produces
       * ResourcePlanInvalidated before provider mutation.
       */
      const validatePlan = Effect.fn("ResourceStackLifecycle.validatePlan")(
        function* (planned: ResourceStackPlan) {
          const state: ResourceStateSnapshot = yield* stateStore
            .loadSnapshot(planned.stackName)
            .pipe(
              Effect.filterOrFail(
                (current) =>
                  equivalentStates(current.states, planned.state.states),
                () =>
                  new ResourcePlanInvalidated({ stackName: planned.stackName }),
              ),
            );

          yield* authorizePlan(planned);
          return state;
        },
      );

      /**
       * The prepare service method retains the declared graph and associates
       * resource outputs with this stack's restored working state. Subsequent graph resets
       * preserve that ownership. Reusing the same graph for another stack fails
       * before it can redirect existing outputs. Preparation makes no provider
       * observations or mutations.
       */
      const prepare = Effect.fn("ResourceStackLifecycle.prepare")(function* (
        stackName: string,
      ) {
        const { desired, readers } = yield* graphStore.bindStack(
          stackName,
          stateStore,
        );

        const prepared: ResourcePreparedStack = {
          stackName,
          desired,
          readers,
        };

        return prepared;
      });

      /**
       * plan selects changes for a prepared stack against its saved values.
       * The result captures the graph and state used for comparison, including
       * available outputs, so execution can validate the reviewed plan later.
       */
      const plan = Effect.fn("ResourceStackLifecycle.plan")(function* (
        prepared: ResourcePreparedStack,
      ) {
        const state = yield* stateStore.loadSnapshot(prepared.stackName);

        const resolvedNodes = yield* Effect.forEach(
          Graph.nodes(prepared.desired),
          Effect.fnUntraced(function* ([index, node]) {
            const preparedNode = Struct.assign(node, {
              props: yield* assets.prepare(node.props),
            });

            const dependencies = yield* graphStore.dependencyEdgesOf(
              prepared.desired,
              node.key,
            );

            const resolvedNode = yield* Arr.match(dependencies, {
              onEmpty: () => Effect.succeed(preparedNode),
              onNonEmpty: (dependencies) =>
                outputResolver.resolvePlanNode(
                  preparedNode,
                  stateStore.dependencyResources(state.states),
                  dependencies,
                ),
            });

            const dependencyLogicalIds = Arr.dedupe(
              Arr.map(dependencies, ({ source }) => source.logicalId),
            );

            const resolved: readonly [Graph.NodeIndex, ResourceNode] = [
              index,
              { ...resolvedNode, dependencyLogicalIds },
            ];

            return resolved;
          }),
        );

        const desired: ResourceDependencyGraph = Graph.mutate(
          prepared.desired,
          (mutable) => {
            Arr.forEach(resolvedNodes, ([index, node]) =>
              Graph.updateNode(mutable, index, () => node),
            );
          },
        );

        const declared = HashMap.fromIterable(
          Arr.map(
            stateStore.resourcesFromGraph(desired),
            (node) => [node.key.logicalId, node] as const,
          ),
        );

        yield* checkPendingCreations(state.states, (node) =>
          HashMap.get(declared, node.key.logicalId).pipe(
            Option.exists((candidate) =>
              matchesSchema(node.schema)(candidate.schema),
            ),
          ),
        );

        const protectionChanges = yield* checkSelections(
          state.resources,
          declared,
        );

        const successors = Arr.filter(state.states, (instance) =>
          Option.exists(
            Arr.findFirst(
              state.resources,
              (node) => node.key.logicalId === instance.node.key.logicalId,
            ),
            (node) =>
              resourceGeneration(instance.node) > resourceGeneration(node),
          ),
        );

        // An apply plan can retain the declaration during removal when a
        // replacement is already under way. Otherwise the user must finish
        // removal before apply can treat the resource as current.
        // See refs/effect/packages/effect/src/Effect.ts (fromOption).
        yield* Effect.forEach(
          Arr.filter(
            state.states,
            Match.type<ResourceState>().pipe(
              Match.tag("Deleting", ({ node }) =>
                HashMap.has(declared, node.key.logicalId),
              ),
              Match.orElse(() => false),
            ),
          ),
          ({ node }) => {
            const logicalId = node.key.logicalId;
            const successor = Arr.findFirst(
              successors,
              Predicate.and(
                (state: ResourceState) =>
                  state.node.key.logicalId === logicalId,
                Match.type<ResourceState>().pipe(
                  Match.tag(
                    "Creating",
                    "Created",
                    "Updating",
                    "Updated",
                    (successor) =>
                      resourceGeneration(successor.node) >
                      resourceGeneration(node),
                  ),
                  Match.orElse(() => false),
                ),
              ),
            );

            return Effect.fromOption(
              successor,
              () =>
                new ResourceOperationInProgress({
                  logicalId,
                  operation: "Delete",
                }),
            );
          },
          { discard: true },
        );

        yield* Effect.forEach(successors, (instance) =>
          Effect.succeed(
            HashMap.get(declared, instance.node.key.logicalId),
          ).pipe(
            Effect.filterOrFail(
              Option.match({
                onNone: () => true,
                onSome: (node: ResourceNode) =>
                  model.propsEqual(instance.node, node),
              }),
              () =>
                new ResourceOperationInProgress({
                  logicalId: instance.node.key.logicalId,
                }),
            ),
          ),
        );

        const owned = stateStore.ownedResources(state.states);

        const actions = yield* planner.planFromGraph(
          prepared.stackName,
          desired,
          state.resources,
          owned,
          state.states,
        );

        yield* Effect.annotateCurrentSpan({
          "nomoss.stack.name": prepared.stackName,
          "nomoss.plan.apply_count": Arr.flatten(actions.createOrUpdate).length,
          "nomoss.plan.delete_count":
            Arr.flatten(actions.delete).length +
            Arr.flatten(actions.deleteAfterUpdate ?? []).length,
        });

        const planned: ResourceApplyPlan = {
          _tag: "Apply",
          readers: prepared.readers ?? HashMap.empty(),
          stackName: prepared.stackName,
          desired,
          state,
          plan: { ...actions, protectionChanges },
        };

        yield* authorizePlan(planned);
        return planned;
      });

      /**
       * The reconcile service method refreshes applied resources that have a
       * current declaration. It retains undeclared resources for later
       * removal and leaves unfinished operations available for recovery.
       */
      const reconcile = Effect.fn("ResourceStackLifecycle.reconcile")(
        function* (prepared: ResourcePreparedStack) {
          const state = yield* stateStore.loadSnapshot(prepared.stackName);

          yield* Effect.forEach(
            Arr.filter(
              state.states,
              Predicate.not(
                Predicate.Struct({
                  _tag: Predicate.or(
                    Equal.equals("Created"),
                    Equal.equals("Updated"),
                  ),
                }),
              ),
            ),
            (instance) =>
              Effect.fail(
                new ResourceOperationInProgress({
                  logicalId: instance.node.key.logicalId,
                }),
              ),
          );

          const declared = HashMap.fromIterable(
            Arr.map(
              Arr.fromIterable(Graph.nodes(prepared.desired)),
              ([, node]) => [node.key.logicalId, node] as const,
            ),
          );

          const [managed, undeclared] = Arr.partition(state.resources, (node) =>
            HashMap.get(declared, node.key.logicalId).pipe(
              Option.filter((desired) =>
                matchesSchema(node.schema)(desired.schema),
              ),
              Option.match({
                onNone: () => Result.fail(node),
                onSome: () => Result.succeed(node),
              }),
            ),
          );

          yield* checkSelections(managed, declared);

          const observations = yield* Effect.forEach(managed, (node) =>
            execute(ResourceCommand.Read({ node })).pipe(
              Effect.provideService(
                adoptionReaders,
                prepared.readers ?? HashMap.empty(),
              ),
              Effect.provideService(
                ResourceCommandStackName,
                Option.some(prepared.stackName),
              ),
              Effect.flatMap(
                Match.type<ResourceCommandResult>().pipe(
                  Match.when(
                    { _tag: "Observed", observation: { _tag: "Present" } },
                    ({ observation }) =>
                      Effect.succeed(Result.succeed(observation.node)),
                  ),
                  Match.when(
                    { _tag: "Observed", observation: { _tag: "Missing" } },
                    ({ observation }) =>
                      Effect.succeed(Result.fail(observation.node)),
                  ),
                  Match.orElse((result) =>
                    Effect.fail(
                      new ResourceObservationExpected({ node, result }),
                    ),
                  ),
                ),
              ),
            ),
          );

          const [resources, missing] = Arr.separate(observations);

          yield* stateStore
            .saveResources(
              prepared.stackName,
              Arr.appendAll(undeclared, resources),
            )
            .pipe(
              Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(managed))),
            );

          const result: ResourceReconcileResult = {
            stackName: prepared.stackName,
            resources,
            missing,
            undeclared,
          };

          return result;
        },
      );

      /**
       * A subnet can use a VPC ID once the VPC operation records it in stack
       * state. The subnet takes a permit only after that operation succeeds,
       * so another resource can use the permit in the meantime. A failed
       * operation prevents changes to resources that depend on it. Apply
       * returns the error after independent branches finish.
       *
       * @see ../../../refs/effect/packages/effect/src/Deferred.ts (await and succeed)
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermit)
       */
      const applyReadyActions = Effect.fn(
        "ResourceStackLifecycle.applyReadyActions",
      )(function* (
        desired: ResourceDependencyGraph,
        stackName: string,
        actions: ReadonlyArray<PlanActionValue>,
        concurrency: number | "unbounded",
      ) {
        const scheduled = yield* Effect.forEach(actions, (action) =>
          Deferred.make<boolean>().pipe(
            Effect.map((completion) => ({ action, completion })),
          ),
        );

        const completionByKey = HashMap.fromIterable(
          Arr.map(
            scheduled,
            ({ action, completion }) =>
              [action.node.key.logicalId, completion] as const,
          ),
        );

        const permits = yield* Semaphore.make(
          Match.value(concurrency).pipe(
            Match.when("unbounded", () => Math.max(1, actions.length)),
            Match.orElse((limit) => limit),
          ),
        );

        const completed = yield* Effect.validate(
          scheduled,
          ({ action, completion }) => {
            const prerequisites = Arr.flatMap(
              action.node.dependencyLogicalIds ?? [],
              (key) => HashMap.get(completionByKey, key).pipe(Option.toArray),
            );

            return executePlannedAction(desired, stackName, action).pipe(
              Semaphore.withPermit(permits),
              Effect.when(
                Effect.forEach(prerequisites, Deferred.await).pipe(
                  Effect.map(Arr.every((succeeded) => succeeded)),
                ),
              ),
              Effect.onExit((exit) =>
                Deferred.succeed(
                  completion,
                  Exit.isSuccess(exit) && Option.isSome(exit.value),
                ),
              ),
            );
          },
          { concurrency: "unbounded" },
        ).pipe(
          Effect.catch((failures) =>
            Effect.failCause(
              Cause.fromReasons(Arr.map(failures, Cause.makeFailReason)),
            ),
          ),
        );

        return Arr.getSomes(completed);
      });

      /**
       * The plan becomes invalid when stack state changes after review.
       * A failed update leaves the resources it was going to release owned
       * by the stack. A replacement that creates the new instance first can
       * leave both instances in stack state after a later failure.
       */
      const applyPlan = Effect.fn("ResourceStackLifecycle.applyPlan")(
        function* (planned: ResourceApplyPlan) {
          yield* validatePlan(planned);

          const concurrency = yield* Config.schema(
            Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
            "NOMOSS_MAX_CONCURRENT_ACTIONS",
          ).pipe(Config.withDefault("unbounded"));

          const { stackName, desired, plan, state } = planned;
          const deferredRemovals = plan.deleteAfterUpdate ?? [];
          const removalCount =
            Arr.flatten(plan.delete).length +
            Arr.flatten(deferredRemovals).length;

          yield* Effect.annotateCurrentSpan({
            "nomoss.stack.name": stackName,
            "nomoss.plan.apply_count": Arr.flatten(plan.createOrUpdate).length,
            "nomoss.plan.delete_count": removalCount,
          });

          const remove = Effect.fnUntraced(function* (
            batches: ResourcePlan["delete"],
          ) {
            yield* Effect.forEach(
              batches,
              (batch) =>
                Effect.forEach(
                  batch,
                  (action) => executePlannedAction(desired, stackName, action),
                  { discard: true },
                ),
              { discard: true },
            );
          });

          yield* remove(plan.delete);

          const actions = Arr.flatten(plan.createOrUpdate);
          const appliedNodes = yield* applyReadyActions(
            desired,
            stackName,
            actions,
            concurrency,
          ).pipe(
            Effect.provideService(
              adoptionReaders,
              planned.readers ?? HashMap.empty(),
            ),
          );

          const currentResources = new Map(
            Arr.map(state.resources, (node) => [node.key.logicalId, node]),
          );

          const appliedResources = new Map(
            Arr.map(appliedNodes, (node) => [node.key.logicalId, node]),
          );

          // An old consumer can still hold a reference to the predecessor.
          // Retire that consumer before removing the old source.
          const retirements = Arr.getSomes(
            Arr.map(Arr.reverse(actions), (action) =>
              replacementRetirement(action).pipe(
                Option.filter(() =>
                  Option.fromUndefinedOr(
                    appliedResources.get(action.node.key.logicalId),
                  ).pipe(
                    Option.exists(
                      (applied) =>
                        resourceInstanceKey(applied) ===
                        resourceInstanceKey(action.node),
                    ),
                  ),
                ),
              ),
            ),
          );

          yield* Effect.forEach(
            retirements,
            (action) => executePlannedAction(desired, stackName, action),
            { discard: true },
          );

          yield* remove(deferredRemovals);

          const desiredResources = stateStore.resourcesFromGraph(desired);

          const resources = Arr.map(desiredResources, (node) => {
            const applied = Option.fromUndefinedOr(
              appliedResources.get(node.key.logicalId),
            ).pipe(
              Option.orElse(() =>
                Option.fromUndefinedOr(
                  currentResources.get(node.key.logicalId),
                ),
              ),
              Option.getOrElse(() => node),
            );

            const managed = Struct.omit(applied, [
              "retainOnDelete",
              "lifecycle",
            ]);
            const retention = Struct.pick(node, [
              "retainOnDelete",
              "lifecycle",
            ]);

            return Struct.assign(Struct.assign(managed, retention), {
              dependencyLogicalIds: node.dependencyLogicalIds ?? [],
            });
          });

          yield* stateStore.saveResources(stackName, resources);

          const result: ResourceApplyResult = {
            stackName,
            plan,
            applied:
              actions.length +
                removalCount +
                (plan.protectionChanges?.length ?? 0) >
              0,
            resources,
          };

          return result;
        },
      );

      /**
       * The destroyPlan service method checks that saved state still matches
       * the reviewed teardown. Each successful removal releases its own
       * record, leaving failed or unstarted operations available for retry.
       */
      const destroyPlan = Effect.fn("ResourceStackLifecycle.destroyPlan")(
        function* (planned: ResourceDestroyPlan) {
          yield* validatePlan(planned);

          const { stackName, desired, plan } = planned;
          const actions = Arr.flatten(plan.destroy);

          yield* Effect.annotateCurrentSpan({
            "nomoss.stack.name": stackName,
            "nomoss.plan.destroy_count": actions.length,
          });

          yield* Effect.forEach(
            actions,
            (action) => executePlannedAction(desired, stackName, action),
            { discard: true },
          );

          const result: ResourceDestroyResult = {
            stackName,
            plan,
            destroyed: actions.length > 0,
            resources: Arr.map(actions, ({ node }) => node),
          };

          return result;
        },
      );

      /**
       * apply plans and executes a prepared stack in one operation. Applications
       * that require a separate review step can retain the plan and use applyPlan
       * to execute that exact set of changes later.
       */
      const apply = Effect.fn("ResourceStackLifecycle.apply")(function* (
        prepared: ResourcePreparedStack,
      ) {
        const planned = yield* plan(prepared);

        const result: ResourceApplyResult = yield* applyPlan(planned);

        return result;
      });

      /**
       * destroy plans and executes teardown for a prepared stack. A separately
       * reviewed teardown can be executed through destroyPlan with its captured
       * graph and saved-state check intact.
       */
      const destroy = Effect.fn("ResourceStackLifecycle.destroy")(function* (
        prepared: ResourcePreparedStack,
      ) {
        const planned = yield* planDestroy(prepared);

        const result: ResourceDestroyResult = yield* destroyPlan(planned);

        return result;
      });

      return {
        applyActions,
        applyAction,
        prepare,
        plan,
        planDestroy,
        validatePlan,
        reconcile,
        applyPlan,
        destroyPlan,
        apply,
        destroy,
      };
    }),
  },
) {}

export const resourceStackLifecycleLayer = Layer.effect(
  ResourceStackLifecycle,
  ResourceStackLifecycle.make,
).pipe(
  Layer.provideMerge([
    resourceGraphStoreLayer,
    resourceStateStoreBaseLayer,
    resourcePlannerLayer,
    resourceOutputResolverLayer,
    resourceStackProgressLayer,
    assetsLayer,
  ]),
);
