import {
  Array as Arr,
  Context,
  DateTime,
  Effect,
  Equal,
  Graph,
  HashMap,
  Layer,
  Match,
  Option,
  Order,
  Path,
  Predicate,
  Record,
  Ref,
  Schema,
  Semaphore,
  String as Str,
  Stream,
} from "effect";
import { KeyValueStore } from "effect/persistence";
import {
  type DependencyEdge,
  ResourceEntityTypeMismatch,
  type ResourceKey,
  type ResourceNode,
  type ResourceOperation,
  ResourceOutputResolutionMissing,
  type ResourceType,
  ResourceTypeSchema,
  resourceGeneration,
  resourceInstanceKey,
} from "../resource/model.js";
import type { ResourceCommandFailure } from "../resource/resourceCommandPolicy.js";
import {
  type EnvironmentState,
  EnvironmentStateSchema,
  type ResourceCreateAttempt,
  type ResourceFailure,
  ResourceFailureSchema,
  type ResourceState,
  ResourceStateSchema,
  type ResourceStateSnapshot,
} from "./resourceState.js";
import { StateSecretService } from "./stateSecretService.js";

const matchesResourceInstance = (node: ResourceNode) => {
  const instanceKey = resourceInstanceKey(node);

  return (state: ResourceState) =>
    resourceInstanceKey(state.node) === instanceKey;
};

/**
 * The ResourceStateStore service requires secret handling and schema-validated
 * storage to succeed before its working records become available to output
 * access. Saved progress belongs to individual provider generations, while
 * application values remain attached to the last applied instance until its
 * successor is committed.
 */
export class ResourceStateStore extends Context.Service<ResourceStateStore>()(
  "nomoss/core/state/stateStore/ResourceStateStore",
  {
    make: Effect.gen(function* () {
      const keyValueStore = yield* KeyValueStore.KeyValueStore;
      const stateSecrets = yield* StateSecretService;
      const changes = yield* Semaphore.make(1);
      const working = yield* Ref.make(
        HashMap.empty<string, ReadonlyArray<ResourceState>>(),
      );

      const storage = KeyValueStore.toSchemaStore(
        keyValueStore,
        EnvironmentStateSchema,
      );

      /**
       * By default, output reads use the oldest remaining generation until
       * the stack removes it. Dependency resolution can request the newest
       * generation after excluding creations that still need confirmation.
       */
      const resourcesFromStates = (
        states: ReadonlyArray<ResourceState>,
        order = Order.Number,
      ) =>
        Arr.flatMap(
          Record.values(
            Arr.groupBy(states, (state) => state.node.key.logicalId),
          ),
          (instances) =>
            Arr.match(
              Arr.filter(instances, (state) => state._tag !== "Deleted"),
              {
                onEmpty: () => [],
                onNonEmpty: () => {
                  const first = Arr.sort(
                    instances,
                    Order.mapInput(order, (state: ResourceState) =>
                      resourceGeneration(state.node),
                    ),
                  )[0];

                  return Match.value(first).pipe(
                    Match.tag(
                      "Created",
                      "Updated",
                      "Deleting",
                      "Deleted",
                      ({ node }) => [node],
                    ),
                    Match.tag("Updating", ({ previous }) => [previous]),
                    Match.orElse(() => []),
                  );
                },
              },
            ),
        );

      /**
       * Dependent requests can use a confirmed successor while the stack
       * retains its predecessor for consumers that still need to move.
       * Unconfirmed creations have no outputs available for resolution.
       *
       * @see ../../../docs/design/resource-operations.md (Replace a resource)
       * @see ../../../refs/effect/packages/effect/src/Order.ts (flip)
       */
      const dependencyResources = (states: ReadonlyArray<ResourceState>) =>
        resourcesFromStates(
          Arr.filter(states, (state) => state._tag !== "Creating"),
          Order.flip(Order.Number),
        );

      /**
       * The ownedResources service method includes instances that teardown can
       * locate from saved state. An accepted creation qualifies once its
       * provider identity is saved, even if confirmation has yet to finish.
       * An unfinished update still uses the last applied identity.
       */
      const ownedResources = (
        states: ReadonlyArray<ResourceState>,
      ): ReadonlyArray<ResourceNode> =>
        Arr.flatMap(states, (state) =>
          Match.value(state).pipe(
            Match.tag("Created", "Updated", "Deleting", ({ node }) => [node]),
            Match.tag("Updating", ({ previous }) => [previous]),
            Match.when({ _tag: "Creating", submitted: true }, ({ node }) => [
              node,
            ]),
            Match.tag("Creating", () => []),
            Match.tag("Deleted", () => []),
            Match.exhaustive,
          ),
        );

      const readStateDocument = Effect.fn(
        "ResourceStateStore.readStateDocument",
      )((stack: string) =>
        storage.get(`${stack}.json`).pipe(
          Effect.map(
            Option.match({
              onNone: (): ReadonlyArray<ResourceState> => [],
              onSome: (state) => state.resources,
            }),
          ),
        ),
      );

      /**
       * The readSavedStates service method reads the saved document after any
       * active write finishes. It leaves secret values and working records
       * untouched.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const readSavedStates = Effect.fn("ResourceStateStore.readSavedStates")(
        readStateDocument,
        changes.withPermits(1),
      );

      const savedStacks = Stream.fromIterableEffect(storage.keys).pipe(
        Stream.filter(Str.endsWith(".json")),
        Stream.map(Str.replace(/\.json$/, "")),
      );

      /**
       * The findOwnedResources method resolves a provider request without a
       * stack name. It includes unfinished removals and keeps generations
       * separate so a caller can reject ambiguous identities.
       *
       * @see ../../../refs/effect/packages/effect/src/Stream.ts (mapEffect and runCollect)
       */
      const findOwnedResources = Effect.fn(
        "ResourceStateStore.findOwnedResources",
      )(
        (matches: (node: ResourceNode) => boolean) =>
          savedStacks.pipe(
            Stream.mapEffect(readStateDocument),
            Stream.map(ownedResources),
            Stream.flattenIterable,
            Stream.filter(matches),
            Stream.runCollect,
          ),
        changes.withPermits(1),
      );

      /**
       * An adoption can claim an existing provider object only when no other
       * stack in this store owns it or is applying a claim to it. Include
       * unfinished creations because the provider may have accepted a request
       * before Nomoss could record the response. A failed adoption with no
       * submitted request or recorded attempt has no claim to retain.
       *
       * @see ../../../refs/effect/packages/effect/src/persistence/KeyValueStore.ts (keys)
       */
      const findResourceOwner = Effect.fn(
        "ResourceStateStore.findResourceOwner",
      )(
        (
          stack: string,
          node: ResourceNode,
          matches: (candidate: ResourceNode) => boolean,
        ) =>
          savedStacks.pipe(
            Stream.mapEffect((owner) =>
              readStateDocument(owner).pipe(
                Effect.map((states) => {
                  const activeCreations = Arr.flatMap(states, (state) =>
                    Match.value(state).pipe(
                      Match.tag("Creating", ({ node, lastFailure, attempt }) =>
                        Option.liftPredicate(
                          node,
                          () =>
                            node.adoption === undefined ||
                            lastFailure === undefined ||
                            attempt !== undefined,
                        ).pipe(Option.toArray),
                      ),
                      Match.orElse(() => []),
                    ),
                  );

                  const candidates = Arr.appendAll(
                    ownedResources(states),
                    activeCreations,
                  );

                  return Arr.findFirst(
                    candidates,
                    (candidate) =>
                      (owner !== stack ||
                        resourceInstanceKey(candidate) !==
                          resourceInstanceKey(node)) &&
                      matches(candidate),
                  ).pipe(
                    Option.map(({ key }) => ({
                      stack: owner,
                      logicalId: key.logicalId,
                    })),
                  );
                }),
              ),
            ),
            Stream.map(Option.toArray),
            Stream.flattenIterable,
            Stream.runHead,
          ),
        changes.withPermits(1),
      );

      const restoreResourceStates = Effect.fn(
        "ResourceStateStore.restoreResourceStates",
      )(function* (stack: string) {
        const states = yield* readStateDocument(stack);

        const restored: ReadonlyArray<ResourceState> =
          yield* stateSecrets.restoreStateSecrets(states);

        yield* Ref.update(working, HashMap.set(stack, restored));

        return restored;
      });

      /**
       * The loadResourceStates service method restores saved secret values and
       * publishes the snapshot for output reads. The same permit guards writes
       * so a slow restore cannot publish older records after a newer write.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const loadResourceStates = Effect.fn(
        "ResourceStateStore.loadResourceStates",
      )(restoreResourceStates, changes.withPermits(1));

      /**
       * The currentResource service method uses records restored by a lifecycle
       * load or successful state write, so application output access performs
       * no storage or provider work. Pending updates and composed operations
       * retain the last applied value until their successor is committed.
       */
      const currentResource = (stack: string, key: ResourceKey) => {
        const states = Option.getOrElse(
          HashMap.get(Ref.getUnsafe(working), stack),
          () => [],
        );

        const resource: Option.Option<ResourceNode> = Arr.findFirst(
          resourcesFromStates(states),
          (node) => node.key.logicalId === key.logicalId,
        );

        return resource;
      };

      /**
       * The loadSnapshot service method gives plan validation the complete
       * retry records and the applied values from the same state read. An
       * unfinished operation contributes its last applied instance so the
       * requested configuration remains eligible for execution.
       */
      const loadSnapshot = Effect.fn("ResourceStateStore.loadSnapshot")(
        function* (stack: string) {
          const states = yield* loadResourceStates(stack);

          const resources: ReadonlyArray<ResourceNode> =
            resourcesFromStates(states);

          const snapshot: ResourceStateSnapshot = { states, resources };

          return snapshot;
        },
      );

      /**
       * The loadResources service method gives callers the currently applied
       * instances with their protected outputs restored. A replacement keeps
       * its existing application outputs until the predecessor is removed.
       */
      const loadResources = Effect.fn("ResourceStateStore.loadResources")(
        function* (stack: string) {
          const snapshot = yield* loadSnapshot(stack);

          const resources: ReadonlyArray<ResourceNode> = snapshot.resources;

          return resources;
        },
      );

      /**
       * Each reader sees one snapshot of the producer's applied outputs.
       * Load another snapshot after the producer deploys a replacement.
       * Supply both schemas from the same resource module. The reader checks
       * the saved resource type before it validates the outputs. Schema.toType
       * accepts the values the provider already decoded.
       *
       * @see ../../../refs/effect/packages/effect/src/Schema.ts (toType and toEquivalence)
       */
      const loadOutputs = Effect.fn("ResourceStateStore.loadOutputs")(
        function* (stack: string) {
          const resources = yield* loadResources(stack);

          return Effect.fn("ResourceStateStore.readOutput")(function* <
            Outputs extends Schema.Schema<unknown>,
            Key extends keyof Outputs["Type"] & string,
          >(
            logicalId: string,
            expected: ResourceType,
            schema: Outputs,
            property: Key,
          ) {
            const missing = () =>
              new ResourceOutputResolutionMissing({
                sourceLogicalId: logicalId,
                property,
              });

            const node = yield* Effect.fromOption(
              Arr.findFirst(
                resources,
                (entry) => entry.key.logicalId === logicalId,
              ),
              missing,
            );

            yield* Effect.succeed(ResourceTypeSchema.make(node.schema)).pipe(
              Effect.filterOrFail(
                (actual) =>
                  Schema.toEquivalence(ResourceTypeSchema)(expected, actual),
                (actual) =>
                  new ResourceEntityTypeMismatch({
                    source: node.key,
                    expected,
                    actual,
                  }),
              ),
            );

            const outputs: Outputs["Type"] = yield* Schema.decodeEffect(
              Schema.toType(schema),
            )(node.outputs);

            return yield* Effect.fromOption(
              Option.fromUndefinedOr(outputs[property]),
              missing,
            );
          });
        },
      );

      const persistResourceStates = Effect.fn(
        "ResourceStateStore.persistResourceStates",
      )(function* (stack: string, resources: ReadonlyArray<ResourceState>) {
        const externalized = yield* stateSecrets.persistStateSecrets(
          stack,
          resources,
        );

        const state: EnvironmentState = {
          schemaVersion: 1,
          stack,
          resources: externalized,
        };

        yield* storage.set(`${stack}.json`, state);
        yield* Ref.update(working, HashMap.set(stack, resources));
      });

      /**
       * The saveResourceStates service method replaces all records for a stack
       * and updates output reads before it releases the state-store permit.
       * Secret storage must succeed before the state document is written.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const saveResourceStates = Effect.fn(
        "ResourceStateStore.saveResourceStates",
      )(persistResourceStates, changes.withPermits(1));

      /**
       * The saveResources service method requires the final owned collection
       * from a completed stack operation. Omitted nodes release their saved
       * records, so callers must retain every instance still needed for recovery.
       * Existing Updated statuses remain intact. The shared write permit
       * protects the complete state replacement from concurrent lost updates.
       */
      const saveResources = Effect.fn("ResourceStateStore.saveResources")(
        function* (stack: string, resources: ReadonlyArray<ResourceNode>) {
          const states = yield* restoreResourceStates(stack);

          const completedAt = yield* DateTime.now.pipe(
            Effect.map(DateTime.formatIso),
          );

          const resourceStates: ReadonlyArray<ResourceState> = Arr.map(
            resources,
            (node) => {
              const previous = Arr.findFirst(
                states,
                (state) => state.node.key.logicalId === node.key.logicalId,
              );

              const state: ResourceState = Match.value(previous).pipe(
                Match.when({ _tag: "Some", value: { _tag: "Updated" } }, () =>
                  ResourceStateSchema.make({
                    _tag: "Updated",
                    node,
                    completedAt,
                  }),
                ),
                Match.orElse(() =>
                  ResourceStateSchema.make({
                    _tag: "Created",
                    node,
                    completedAt,
                  }),
                ),
              );

              return state;
            },
          );

          yield* persistResourceStates(stack, resourceStates);
        },
        changes.withPermits(1),
      );

      /**
       * The markResourceStarted service method gives the caller a durable
       * record of the action before it contacts the provider. Updates must
       * supply resolved inputs because a later removal may need those
       * values to undo a partial change. A retried create retains the
       * identity the provider already returned.
       */
      const markResourceStarted = Effect.fn(
        "ResourceStateStore.markResourceStarted",
      )(function* (stack: string, action: ResourceOperation) {
        const states = yield* restoreResourceStates(stack);

        const existing = Arr.findFirst(
          states,
          matchesResourceInstance(action.node),
        );

        const startedAt = yield* DateTime.now.pipe(
          Effect.map(DateTime.formatIso),
        );

        const resourceState: ResourceState = Match.value(action).pipe(
          Match.tag("Create", ({ node }) =>
            existing.pipe(
              Option.flatMap(
                Match.type<ResourceState>().pipe(
                  Match.whenOr(
                    { _tag: "Creating", submitted: true },
                    { _tag: "Creating", attempt: Match.defined },
                    (state) => state,
                  ),
                  Match.tag("Creating", (state) =>
                    ResourceStateSchema.make({ ...state, node, startedAt }),
                  ),
                  Match.option,
                ),
              ),
              Option.getOrElse(() =>
                ResourceStateSchema.make({
                  _tag: "Creating",
                  node,
                  startedAt,
                  unsubmitted: true,
                }),
              ),
            ),
          ),
          Match.tag("Update", ({ node, current }) =>
            ResourceStateSchema.make({
              _tag: "Updating",
              node,
              previous: current,
              startedAt,
            }),
          ),
          Match.tag("Delete", "Destroy", ({ node }) => {
            const removal = existing.pipe(
              Option.map(
                Match.type<ResourceState>().pipe(
                  Match.tag("Updating", ({ node }) => ({
                    pendingUpdate: node,
                    checkpoint: undefined,
                  })),
                  Match.tag("Deleting", ({ pendingUpdate, checkpoint }) => ({
                    pendingUpdate,
                    checkpoint,
                  })),
                  Match.orElse(() => ({
                    pendingUpdate: undefined,
                    checkpoint: undefined,
                  })),
                ),
              ),
              Option.getOrUndefined,
            );

            return ResourceStateSchema.make({
              _tag: "Deleting",
              node,
              pendingUpdate: removal?.pendingUpdate,
              checkpoint: removal?.checkpoint,
              startedAt,
            });
          }),
          Match.exhaustive,
        );

        const resourceStates: ReadonlyArray<ResourceState> = Arr.append(
          Arr.filter(
            states,
            (state) =>
              resourceInstanceKey(state.node) !==
              resourceInstanceKey(resourceState.node),
          ),
          resourceState,
        );

        yield* persistResourceStates(stack, resourceStates);

        return resourceState;
      }, changes.withPermits(1));

      /**
       * A removal can erase provider data needed to confirm cleanup. Save that
       * data against the active removal before submitting the delete so a retry
       * can finish confirmation after the provider stops returning the resource.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const recordResourceRemoval = Effect.fn(
        "ResourceStateStore.recordResourceRemoval",
      )(function* (
        stack: string,
        node: ResourceNode,
        checkpoint: Schema.JsonObject,
      ) {
        const states = yield* restoreResourceStates(stack);

        const matches = matchesResourceInstance(node);
        const index = yield* Arr.findFirstIndex(
          states,
          (state) => state._tag === "Deleting" && matches(state),
        ).pipe(Effect.fromOption);

        const updated = yield* Arr.modify(states, index, (state) =>
          Match.value(state).pipe(
            Match.tag(
              "Deleting",
              ({ node, pendingUpdate, startedAt, lastFailure }) =>
                ResourceStateSchema.make({
                  _tag: "Deleting",
                  node,
                  pendingUpdate,
                  startedAt,
                  lastFailure,
                  checkpoint,
                }),
            ),
            Match.orElse(() => state),
          ),
        ).pipe(Effect.fromOption);

        yield* persistResourceStates(stack, updated);
      }, changes.withPermits(1));

      /**
       * Wait for this call to succeed before sending the first create
       * request, so a restart can recover its token. A saved attempt or
       * provider response means a retry must use the existing record.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const recordResourceCreateAttempt = Effect.fn(
        "ResourceStateStore.recordResourceCreateAttempt",
      )(function* (
        stack: string,
        node: ResourceNode,
        attempt: ResourceCreateAttempt,
      ) {
        const states = yield* restoreResourceStates(stack);

        const unsubmittedCreation = Match.type<ResourceState>().pipe(
          Match.when({ _tag: "Creating", unsubmitted: true }, (state) => state),
          Match.option,
        );

        const matchesInstance = matchesResourceInstance(node);
        const active = yield* Arr.findFirst(states, (state) =>
          unsubmittedCreation(state).pipe(
            Option.filter(matchesInstance),
            Option.filter(({ attempt }) => Predicate.isUndefined(attempt)),
            Option.filter(({ submitted }) => Predicate.isUndefined(submitted)),
          ),
        ).pipe(Effect.fromOption);

        const recorded = ResourceStateSchema.make({
          _tag: "Creating",
          node: active.node,
          startedAt: active.startedAt,
          lastFailure: active.lastFailure,
          attempt,
        });

        yield* persistResourceStates(
          stack,
          Arr.map(states, (state) =>
            Match.value(state === active).pipe(
              Match.when(true, () => recorded),
              Match.orElse(() => state),
            ),
          ),
        );
      }, changes.withPermits(1));

      /**
       * The recordResourceCreateReceipt service method saves an asynchronous
       * provider request ID before the provider assigns a resource ID. A retry
       * can poll that request while the stack still considers creation unfinished.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const recordResourceCreateReceipt = Effect.fn(
        "ResourceStateStore.recordResourceCreateReceipt",
      )(function* (
        stack: string,
        node: ResourceNode,
        receipt: Schema.JsonObject,
      ) {
        const states = yield* restoreResourceStates(stack);
        const matches = matchesResourceInstance(node);
        const pending = Match.type<ResourceState>().pipe(
          Match.when(
            { _tag: "Creating", attempt: Match.defined },
            (state) => state,
          ),
          Match.option,
        );

        const active = yield* Arr.findFirst(states, (state) =>
          pending(state).pipe(
            Option.filter(matches),
            Option.filter(({ submitted }) => Predicate.isUndefined(submitted)),
            Option.filter(({ attempt }) =>
              Predicate.isUndefined(attempt.receipt),
            ),
          ),
        ).pipe(Effect.fromOption);

        const recorded = ResourceStateSchema.make({
          ...active,
          attempt: { ...active.attempt, receipt },
        });

        yield* persistResourceStates(
          stack,
          Arr.map(states, (state) =>
            Match.value(state === active).pipe(
              Match.when(true, () => recorded),
              Match.orElse(() => state),
            ),
          ),
        );
      }, changes.withPermits(1));

      /**
       * Once a create returns, teardown can use the saved provider ID for
       * this generation. Dependent resources wait for confirmation before
       * they can use the returned outputs.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const recordResourceCreation = Effect.fn(
        "ResourceStateStore.recordResourceCreation",
      )(function* (stack: string, node: ResourceNode) {
        const states = yield* restoreResourceStates(stack);

        const creation = Match.type<ResourceState>().pipe(
          Match.tag("Creating", (state) => state),
          Match.option,
        );

        const matchesInstance = matchesResourceInstance(node);
        const active = yield* Arr.findFirst(states, (state) =>
          creation(state).pipe(Option.filter(matchesInstance)),
        ).pipe(Effect.fromOption);

        yield* persistResourceStates(
          stack,
          Arr.map(states, (state) =>
            Match.value(state === active).pipe(
              Match.when(true, () =>
                ResourceStateSchema.make({ ...active, node, submitted: true }),
              ),
              Match.orElse(() => state),
            ),
          ),
        );
      }, changes.withPermits(1));

      /**
       * A definitive rejection releases only the creation intent for this
       * generation. A recorded provider identity still requires teardown or
       * recovery, and the predecessor remains owned by the stack.
       */
      const rejectResourceCreation = Effect.fn(
        "ResourceStateStore.rejectResourceCreation",
      )(function* (stack: string, node: ResourceNode) {
        const states = yield* restoreResourceStates(stack);
        const retained = Arr.filter(
          states,
          (state) =>
            state._tag !== "Creating" ||
            state.submitted === true ||
            resourceInstanceKey(state.node) !== resourceInstanceKey(node),
        );

        yield* persistResourceStates(stack, retained);
      }, changes.withPermits(1));

      /**
       * The rejectResourceUpdate service method restores the last completed
       * action for this instance so a later plan can use a corrected
       * declaration. The caller must establish that no attempt at the update
       * changed the provider resource before releasing the saved request.
       *
       * @see ../../../refs/effect/packages/effect/src/Semaphore.ts (withPermits)
       */
      const rejectResourceUpdate = Effect.fn(
        "ResourceStateStore.rejectResourceUpdate",
      )(function* (
        stack: string,
        previous: Extract<ResourceState, { _tag: "Created" | "Updated" }>,
      ) {
        const states = yield* restoreResourceStates(stack);
        const key = resourceInstanceKey(previous.node);

        const restored = Arr.map(states, (state) =>
          Match.value(state).pipe(
            Match.when(
              (state) =>
                state._tag === "Updating" &&
                resourceInstanceKey(state.node) === key,
              () => previous,
            ),
            Match.orElse(() => state),
          ),
        );

        yield* persistResourceStates(stack, restored);
      }, changes.withPermits(1));

      /**
       * The markResourceApplied service method requires a validated node and
       * its completed operation status. Its saved result belongs to that node's
       * generation, leaving progress for other instances available to retries.
       * Deleted results remain until the containing operation commits.
       */
      const markResourceApplied = Effect.fn(
        "ResourceStateStore.markResourceApplied",
      )(function* (
        stack: string,
        node: ResourceNode,
        stateTag: "Created" | "Updated" | "Deleted",
      ) {
        const states = yield* restoreResourceStates(stack);

        const completedAt = yield* DateTime.now.pipe(
          Effect.map(DateTime.formatIso),
        );

        const resourceState: ResourceState = ResourceStateSchema.make({
          _tag: stateTag,
          node,
          completedAt,
        });

        const resourceStates: ReadonlyArray<ResourceState> = Arr.append(
          Arr.filter(
            states,
            (state) =>
              resourceInstanceKey(state.node) !== resourceInstanceKey(node),
          ),
          resourceState,
        );

        yield* persistResourceStates(stack, resourceStates);
      }, changes.withPermits(1));

      /**
       * The completeResourceActions service method requires every operation for
       * the logical resource to have succeeded. It releases saved removal
       * results so application output access advances to the remaining applied
       * instance.
       */
      const completeResourceActions = Effect.fn(
        "ResourceStateStore.completeResourceActions",
      )(function* (stack: string, key: ResourceKey) {
        const states = yield* restoreResourceStates(stack);

        const retained = Arr.filter(
          states,
          Predicate.not(
            Predicate.Struct({
              _tag: Equal.equals("Deleted"),
              node: Predicate.Struct({
                key: Predicate.Struct({
                  logicalId: Equal.equals(key.logicalId),
                }),
              }),
            }),
          ),
        );

        yield* persistResourceStates(stack, retained);
      }, changes.withPermits(1));

      /**
       * The markResourceFailure service method records a failure only against
       * an active operation for the supplied instance. Completed records and
       * other generations keep their existing results, allowing retries to
       * identify the unfinished work.
       */
      const markResourceFailure = Effect.fn(
        "ResourceStateStore.markResourceFailure",
      )(function* (
        stack: string,
        node: ResourceNode,
        cause: ResourceCommandFailure,
      ) {
        const states = yield* restoreResourceStates(stack);

        const occurredAt = yield* DateTime.now.pipe(
          Effect.map(DateTime.formatIso),
        );

        const failure: ResourceFailure = ResourceFailureSchema.make({
          errorTag: cause._tag,
          message: cause.message,
          occurredAt,
        });

        const resourceStates: ReadonlyArray<ResourceState> = Arr.map(
          states,
          (state) =>
            Match.value(state).pipe(
              Match.when(
                () =>
                  resourceInstanceKey(state.node) !== resourceInstanceKey(node),
                () => state,
              ),
              Match.when(
                {
                  _tag: "Creating",
                  node: { key: { logicalId: node.key.logicalId } },
                },
                (creating) =>
                  ResourceStateSchema.make({
                    ...creating,
                    lastFailure: failure,
                  }),
              ),
              Match.when(
                {
                  _tag: "Updating",
                  node: { key: { logicalId: node.key.logicalId } },
                },
                (updating) =>
                  ResourceStateSchema.make({
                    ...updating,
                    lastFailure: failure,
                  }),
              ),
              Match.when(
                {
                  _tag: "Deleting",
                  node: { key: { logicalId: node.key.logicalId } },
                },
                (deleting) =>
                  ResourceStateSchema.make({
                    ...deleting,
                    lastFailure: failure,
                  }),
              ),
              Match.orElse(() => state),
            ),
        );

        yield* persistResourceStates(stack, resourceStates);
      }, changes.withPermits(1));

      /**
       * The resourcesFromGraph service method preserves the supplied graph
       * snapshot's node values and dependency order. Planning and final state
       * publication can therefore use values from the same captured declaration.
       */
      const resourcesFromGraph = (
        graph: Graph.DirectedGraph<ResourceNode, DependencyEdge>,
      ) => {
        const resources: ReadonlyArray<ResourceNode> = Arr.fromIterable(
          Graph.values(Graph.topo(graph)),
        );

        return resources;
      };

      return {
        currentResource,
        ownedResources,
        readSavedStates,
        findOwnedResources,
        findResourceOwner,
        loadResourceStates,
        loadSnapshot,
        loadResources,
        loadOutputs,
        dependencyResources,
        saveResourceStates,
        saveResources,
        markResourceStarted,
        recordResourceCreation,
        recordResourceRemoval,
        recordResourceCreateAttempt,
        recordResourceCreateReceipt,
        rejectResourceCreation,
        rejectResourceUpdate,
        markResourceApplied,
        completeResourceActions,
        markResourceFailure,
        resourcesFromGraph,
      };
    }),
  },
) {}

/**
 * The resourceStateStoreBaseLayer Layer requires the application's storage and
 * secret services so lifecycle mutations and output access share the configured
 * persistence.
 */
export const resourceStateStoreBaseLayer = Layer.effect(
  ResourceStateStore,
  ResourceStateStore.make,
);

/**
 * KeyValueStore.layerFileSystem resolves each stack document relative to
 * the project's .nomoss/state directory. Supply an absolute project root
 * when commands run from different directories.
 *
 * @see ../../../refs/effect/packages/effect/src/persistence/KeyValueStore.ts (layerFileSystem)
 */
export const resourceStateFileStorage = (projectRoot = ".") =>
  Layer.unwrap(
    Effect.map(Path.Path, (path) =>
      KeyValueStore.layerFileSystem(path.join(projectRoot, ".nomoss", "state")),
    ),
  );

export const resourceStateFileStorageLayer = resourceStateFileStorage();
