import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Graph,
  HashMap,
  HashSet,
  JsonPatch,
  JsonPointer,
  Layer,
  Match,
  Number as Num,
  Option,
  Order,
  Predicate,
  Record,
  Result,
  Schema,
  String as Str,
  Struct,
} from "effect";

import {
  type DependencyEdge,
  PlanAction,
  type ResourceKey,
  ResourceModel,
  type ResourceNode,
  type ResourcePlan,
  type ResourcePropertyPath,
  resourceGeneration,
  resourceInstanceKey,
  resourceModelLayer,
} from "../resource/model.js";
import type { ResourceState } from "../state/resourceState.js";

export type ResourceDependencyGraph = Graph.DirectedGraph<
  ResourceNode,
  DependencyEdge
>;

class ResourceRemovalDependencyCycle extends Data.TaggedError(
  "ResourceRemovalDependencyCycle",
)<{ readonly stackName: string }> {
  override get message() {
    return `Saved resource dependencies for stack "${this.stackName}" form a cycle. Nomoss cannot order the removals safely.`;
  }
}

/**
 * The ResourcePlannerService type exposes the operations for reviewing stack
 * changes and ordering their execution.
 */
export type ResourcePlannerService = ResourcePlanner["Service"];

/**
 * SelectedAction retains the graph location used to assign a planned action
 * to a dependency batch. The public plan exposes the action so the renderer
 * and executor do not need to repeat that graph lookup.
 */
type SelectedAction = {
  readonly action: PlanAction;
  readonly index: Graph.NodeIndex;
  readonly key: string;
};

/**
 * batchDepthOrder determines whether dependency batches execute from sources
 * to dependents for apply or from dependents to sources for teardown.
 */
const batchDepthOrder = (direction: "forward" | "reverse") =>
  Match.value(direction).pipe(
    Match.when("forward", () => Order.Number),
    Match.orElse(() => Order.flip(Order.Number)),
  );

/**
 * collectDestroyDependents includes resources that would still depend on a
 * requested removal. This selection allows teardown to remove those
 * dependents before their source resources.
 */
const collectDestroyDependents = (
  desired: ResourceDependencyGraph,
  remaining: ReadonlyArray<Graph.NodeIndex>,
  selected: HashSet.HashSet<string>,
): HashSet.HashSet<string> =>
  Option.match(Arr.head(remaining), {
    onNone: () => selected,
    onSome: (index) =>
      Option.match(
        Option.filter(
          Graph.getNode(desired, index),
          (node) => HashSet.has(selected, node.key.logicalId) === false,
        ),
        {
          onNone: () =>
            collectDestroyDependents(desired, Arr.drop(remaining, 1), selected),
          onSome: (node) =>
            collectDestroyDependents(
              desired,
              Arr.appendAll(
                Arr.drop(remaining, 1),
                Graph.neighborsDirected(desired, index, "outgoing"),
              ),
              HashSet.add(selected, node.key.logicalId),
            ),
        },
      ),
  });

/**
 * selectDestroyActions returns teardown actions for the selected resource
 * keys in graph order. Their graph indexes remain attached so removal batches
 * can account for dependencies before they reverse execution order.
 */
const selectDestroyActions = (
  desired: ResourceDependencyGraph,
  destroyKeys: HashSet.HashSet<string>,
): ReadonlyArray<SelectedAction> =>
  Arr.flatMap(
    Arr.fromIterable(Graph.topo(desired)),
    ([index, node]): ReadonlyArray<SelectedAction> =>
      Match.value(HashSet.has(destroyKeys, node.key.logicalId)).pipe(
        Match.when(true, () => [
          {
            action: PlanAction.Destroy({ node }),
            index,
            key: node.key.logicalId,
          },
        ]),
        Match.orElse(() => []),
      ),
  );

/**
 * depthByKey returns dependency depths for actions supplied in topological
 * order. Dependencies without a selected action contribute no pending work,
 * so an action with no selected prerequisites starts at depth zero.
 */
const depthByKey = (
  desired: ResourceDependencyGraph,
  selectedActions: ReadonlyArray<SelectedAction>,
): HashMap.HashMap<string, number> =>
  Arr.reduce(
    selectedActions,
    HashMap.empty<string, number>(),
    (depths, entry) =>
      HashMap.set(
        depths,
        entry.key,
        Arr.reduce(
          Graph.neighborsDirected(desired, entry.index, "incoming"),
          -1,
          (highest, dependencyIndex) =>
            Num.max(
              highest,
              Option.getOrElse(
                Option.flatMap(
                  Graph.getNode(desired, dependencyIndex),
                  (dependencyNode) =>
                    HashMap.get(depths, dependencyNode.key.logicalId),
                ),
                () => -1,
              ),
            ),
        ) + 1,
      ),
  );

/**
 * batchesFor groups selected actions by dependency depth. Forward ordering
 * places prerequisites before dependents; reverse ordering allows teardown
 * to remove resources before the resources they still depend on.
 */
const batchesFor = (
  desired: ResourceDependencyGraph,
  selectedActions: ReadonlyArray<SelectedAction>,
  direction: "forward" | "reverse",
): ReadonlyArray<ReadonlyArray<PlanAction>> => {
  const depths = depthByKey(desired, selectedActions);

  const actionsByDepth = Arr.reduce(
    selectedActions,
    HashMap.empty<number, ReadonlyArray<PlanAction>>(),
    (grouped, entry) =>
      Option.match(HashMap.get(depths, entry.key), {
        onNone: () => grouped,
        onSome: (depth) =>
          HashMap.set(
            grouped,
            depth,
            Arr.append(
              Option.getOrElse(HashMap.get(grouped, depth), () => []),
              entry.action,
            ),
          ),
      }),
  );

  return Arr.map(
    Arr.sort(
      Arr.map(HashMap.toEntries(actionsByDepth), ([depth]) => depth),
      batchDepthOrder(direction),
    ),
    (depth) => Option.getOrElse(HashMap.get(actionsByDepth, depth), () => []),
  );
};

const id = "nomoss/core/stack/planner/ResourcePlanner";

/**
 * The ResourcePlanner service assumes applied resources and saved lifecycle
 * records describe one stack snapshot. Its plans retain the selected
 * replacement order and resource dependencies needed for reviewed execution.
 */
export class ResourcePlanner extends Context.Service<ResourcePlanner>()(id, {
  make: Effect.gen(function* () {
    const resourceModel = yield* ResourceModel;

    /**
     * The pointer helper preserves a property name that contains a literal
     * slash when the planner compares that name with a JSON Patch path.
     *
     * @see ../../../refs/effect/packages/effect/src/JsonPointer.ts (escapeToken)
     */
    const pointer = (path: ResourcePropertyPath) =>
      Arr.match(path, {
        onEmpty: () => "",
        onNonEmpty: (segments) =>
          `/${Arr.join(Arr.map(segments, JsonPointer.escapeToken), "/")}`,
      });

    /**
     * The overlaps helper counts a change to a containing object as a possible
     * change to an immutable member. A change to a child also counts when the
     * containing object is immutable.
     */
    const overlaps = (left: string, right: string) =>
      left === right ||
      Str.startsWith(`${left}/`)(right) ||
      Str.startsWith(`${right}/`)(left);

    const hasSavedOutputs = Schema.is(Schema.JsonObject);

    /**
     * A CloudFormation update preserves the primary identifier. An API mapping
     * can keep its API ID when an update changes only the route. For a
     * replacement, apply reads the new API's ID before it updates the mapping.
     *
     * @see https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-test-contract.html#resource-type-test-contract-update
     */
    const refreshedDependency = (action: PlanAction, edge: DependencyEdge) => {
      const outputIsStable = (key: string) =>
        action._tag === "Update" &&
        (Arr.contains(action.node.schema.stableOutputsOnUpdate ?? [], key) ||
          (action.node.schema.provider === "aws" &&
            Arr.contains(
              action.node.schema.primaryIdentifier ?? [],
              pointer(["properties", key]),
            ))) &&
        hasSavedOutputs(action.current.outputs) &&
        Record.has<string, Schema.Json>(action.current.outputs, key);

      return Match.value(edge).pipe(
        Match.discriminatorsExhaustive("kind")({
          prerequisite: () => Option.none(),
          property: ({ property, sourceProperty }) =>
            Option.liftPredicate(
              pointer(property),
              () => !outputIsStable(sourceProperty),
            ),
          relationship: ({ property, reference }) => {
            const needsRefresh = Arr.some(
              reference.mapping.outputs,
              ({ source }) => source.length !== 1 || !outputIsStable(source[0]),
            );

            return Option.liftPredicate(pointer(property), () => needsRefresh);
          },
        }),
      );
    };

    /**
     * The currentResourcesByKey helper requires one last-applied instance per
     * logical resource. Matching by declaration identity lets a changed request
     * retain ownership of its existing provider object during planning.
     */
    const currentResourcesByKey = (current: ReadonlyArray<ResourceNode>) =>
      HashMap.fromIterable(
        Arr.map(current, (node) => [node.key.logicalId, node] as const),
      );

    /**
     * The requiresReplacement helper assumes the planner has selected the
     * resource for a change or dependency refresh. A rule without property
     * paths requests replacement for either selection. Selected paths include
     * changes to a containing object or a nested value. A false result keeps
     * the candidate on the ordinary update path.
     */
    const requiresReplacement = (node: ResourceNode, current: ResourceNode) =>
      Option.exists(Option.fromUndefinedOr(node.schema.replacement), (rule) =>
        Option.match(Option.fromUndefinedOr(rule.properties), {
          onNone: () => true,
          onSome: (properties) =>
            Arr.some(JsonPatch.get(current.props, node.props), (change) =>
              Arr.some(properties, (path) =>
                overlaps(pointer(path), change.path),
              ),
            ),
        }),
      );

    /**
     * The replacementAction helper reuses an unfinished instance's generation
     * and saved operation order when constructing a recovery plan. Only
     * operations without completed results remain in the returned plan, so a
     * retry can proceed without repeating provider work.
     */
    const replacementAction = (
      node: ResourceNode,
      current: ResourceNode,
      states: ReadonlyArray<ResourceState>,
      pending: Option.Option<ResourceState>,
    ) => {
      const generation = Option.match(pending, {
        onNone: () => resourceGeneration(current) + 1,
        onSome: (state) => resourceGeneration(state.node),
      });
      // Successors saved by the former name conflict rule can still carry a
      // destroy-first order. Use the current declaration's rule for those
      // records so a retry cannot execute that order.
      const savedRule = pending.pipe(
        Option.flatMap((state) =>
          Option.fromUndefinedOr(state.node.schema.replacement),
        ),
        Option.filter(({ conflict }) => conflict === undefined),
      );
      const rule = Option.orElse(savedRule, () =>
        Option.fromUndefinedOr(node.schema.replacement),
      );
      const schema = Option.match(rule, {
        onNone: () => node.schema,
        onSome: (replacement) => Struct.assign(node.schema, { replacement }),
      });
      const target: ResourceNode = { ...node, schema, generation };
      const create = PlanAction.Create({ node: target });
      const remove = PlanAction.Destroy({ node: current });
      const order = Option.map(rule, ({ order }) => order).pipe(
        Option.getOrUndefined,
      );
      const ordered = Match.value(order).pipe(
        Match.when("createBeforeDestroy", () => [create, remove]),
        Match.orElse(() => [remove, create]),
      );

      const operations = Arr.filter(
        ordered,
        Predicate.not((operation: typeof create | typeof remove) =>
          Arr.some(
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
                  Match.tag("Destroy", () => state._tag === "Deleted"),
                  Match.exhaustive,
                ),
            ),
          ),
        ),
      );

      return PlanAction.Replace({ node: target, current, operations });
    };

    /**
     * The selectCreateOrUpdateActions helper keeps a dependent resource in the
     * plan when an earlier action may change its request values. Execution must
     * resolve those values after the source finishes and can retain the applied
     * instance when its request is unchanged. Explicit prerequisites affect
     * ordering without requesting that dependent refresh.
     *
     * When an update ends without confirmation, the provider may already
     * have changed. Selecting an action even when the declaration returns
     * to its last applied values lets the stack check the unfinished
     * request before it treats the resource as current.
     */
    const selectCreateOrUpdateActions = (
      desired: ResourceDependencyGraph,
      current: ReadonlyArray<ResourceNode>,
      states: ReadonlyArray<ResourceState>,
    ): ReadonlyArray<SelectedAction> => {
      const currentByKey = currentResourcesByKey(current);
      const ordered = Arr.fromIterable(Graph.topo(desired));

      const selected = Arr.reduce(
        ordered,
        HashMap.empty<Graph.NodeIndex, SelectedAction>(),
        (selected, [index, node]) => {
          const refreshed = Arr.flatMap(
            Graph.incomingEdges(desired, index),
            (edge) =>
              Graph.getEdge(desired, edge).pipe(
                Option.flatMap(({ source, data }) =>
                  HashMap.get(selected, source).pipe(
                    Option.flatMap(({ action }) =>
                      refreshedDependency(action, data),
                    ),
                  ),
                ),
                Option.toArray,
              ),
          );

          return Option.match(HashMap.get(currentByKey, node.key.logicalId), {
            onNone: () =>
              HashMap.set(selected, index, {
                action: PlanAction.Create({ node }),
                index,
                key: node.key.logicalId,
              }),
            onSome: (currentNode) => {
              const unfinishedUpdate = Arr.some(
                states,
                Predicate.and(
                  (state: ResourceState) =>
                    resourceInstanceKey(state.node) ===
                    resourceInstanceKey(currentNode),
                  Match.type<ResourceState>().pipe(
                    Match.tag("Updating", () => true),
                    Match.tag("Deleting", ({ pendingUpdate }) =>
                      Predicate.isNotUndefined(pendingUpdate),
                    ),
                    Match.orElse(() => false),
                  ),
                ),
              );

              return Option.match(
                Option.liftPredicate(
                  currentNode,
                  Predicate.or(
                    () => unfinishedUpdate,
                    Predicate.or(
                      () => Arr.isReadonlyArrayNonEmpty(refreshed),
                      (candidate: ResourceNode) =>
                        !resourceModel.propsEqual(candidate, node),
                    ),
                  ),
                ),
                {
                  onNone: () => selected,
                  onSome: (candidate) => {
                    const instance = Option.match(
                      Option.fromUndefinedOr(candidate.generation),
                      {
                        onNone: () => ({}),
                        onSome: (generation) => ({ generation }),
                      },
                    );
                    const desired: ResourceNode = { ...node, ...instance };
                    const pending = Arr.findFirst(
                      states,
                      Predicate.and(
                        (state: ResourceState) =>
                          state.node.key.logicalId === node.key.logicalId,
                        (state) =>
                          resourceGeneration(state.node) >
                          resourceGeneration(candidate),
                      ),
                    );

                    const replace =
                      Option.isSome(pending) ||
                      requiresReplacement(node, candidate);
                    const conditional = Arr.some(
                      node.schema.replacement?.properties ?? [],
                      (path) =>
                        Arr.some(refreshed, (property) =>
                          overlaps(pointer(path), property),
                        ),
                    );
                    const action = Match.value({ replace, conditional }).pipe(
                      Match.when({ replace: true }, () =>
                        replacementAction(node, candidate, states, pending),
                      ),
                      Match.when({ conditional: true }, () =>
                        Struct.assign(
                          replacementAction(node, candidate, states, pending),
                          { conditional: true as const },
                        ),
                      ),
                      Match.orElse(() =>
                        PlanAction.Update({
                          current: candidate,
                          node: desired,
                        }),
                      ),
                    );

                    return HashMap.set(selected, index, {
                      action,
                      index,
                      key: node.key.logicalId,
                    });
                  },
                },
              );
            },
          });
        },
      );

      const actions: ReadonlyArray<SelectedAction> = Arr.flatMap(
        ordered,
        ([index]) => HashMap.get(selected, index).pipe(Option.toArray),
      );

      return actions;
    };

    /**
     * The createOrUpdateBatches service method keeps resources that consume
     * changed source outputs scheduled after those sources. Execution can
     * resolve their requests at that point and preserve an existing instance
     * when the resolved values are unchanged. Saved lifecycle records remove
     * completed operations from replacement plans.
     */
    const createOrUpdateBatches = (
      desired: ResourceDependencyGraph,
      current: ReadonlyArray<ResourceNode>,
      states: ReadonlyArray<ResourceState> = [],
    ) => {
      const batches: ResourcePlan["createOrUpdate"] = batchesFor(
        desired,
        selectCreateOrUpdateActions(desired, current, states),
        "forward",
      );

      return batches;
    };

    /**
     * desiredResourceKeys identifies the resources retained by the declaration.
     * Saved keys absent from this set are candidates for deletion during apply.
     */
    const desiredResourceKeys = (graph: ResourceDependencyGraph) =>
      HashSet.fromIterable(
        Arr.map(
          Arr.fromIterable(Graph.topo(graph)),
          ([, node]) => node.key.logicalId,
        ),
      );

    /**
     * resourceIndexes associates stable resource keys with locations in this
     * graph. Requested teardown roots can then identify graph nodes. An index
     * from another snapshot does not identify the same resource.
     */
    const resourceIndexes = (graph: ResourceDependencyGraph) =>
      HashMap.fromIterable(
        Arr.map(
          Arr.fromIterable(Graph.nodes(graph)),
          ([index, node]) => [node.key.logicalId, index] as const,
        ),
      );
    /**
     * destroyKeysFor returns requested teardown roots and their reachable
     * dependents. Roots absent from the graph select nothing; shared dependents
     * appear only once even when several roots reach them.
     */
    const destroyKeysFor = (
      desired: ResourceDependencyGraph,
      destroyRoots: ReadonlyArray<ResourceKey>,
    ) =>
      resourceIndexes(desired).pipe((indexByKey) =>
        Arr.reduce(destroyRoots, HashSet.empty<string>(), (selected, root) =>
          Option.match(HashMap.get(indexByKey, root.logicalId), {
            onNone: () => selected,
            onSome: (index) =>
              collectDestroyDependents(desired, [index], selected),
          }),
        ),
      );

    /**
     * destroyBatches returns teardown actions for the selected roots and their
     * dependents in reverse dependency order. Resources that still use a source
     * are removed before that source can be destroyed.
     */
    const destroyBatches = (
      desired: ResourceDependencyGraph,
      destroyRoots: ReadonlyArray<ResourceKey>,
    ) => {
      const batches: ResourcePlan["destroy"] = destroyKeysFor(
        desired,
        destroyRoots,
      ).pipe((destroyKeys) =>
        batchesFor(
          desired,
          selectDestroyActions(desired, destroyKeys),
          "reverse",
        ),
      );

      return batches;
    };

    const savedDependencies = (node: ResourceNode) =>
      node.dependencyLogicalIds ??
      Arr.map(
        node.relationships ?? [],
        ({ reference }) => reference.source.logicalId,
      );

    /**
     * The orderOwnedResources helper keeps every saved generation
     * together because dependency IDs refer to the logical resource. Older
     * records supply the entity relationships they saved before dependency IDs
     * were recorded.
     *
     * @see ../../../refs/effect/packages/effect/src/Graph.ts (Graph.directed, Graph.addNode, Graph.addEdge, Graph.isAcyclic and Graph.topo)
     */
    const orderOwnedResources = Effect.fn(
      "ResourcePlanner.orderOwnedResources",
    )(function* (stackName: string, owned: ReadonlyArray<ResourceNode>) {
      const resources = Arr.groupBy(owned, (node) => node.key.logicalId);

      const graph = Graph.directed<ReadonlyArray<ResourceNode>, undefined>(
        (mutable) => {
          const groups = Arr.map(
            Record.toEntries(resources),
            ([logicalId, nodes]) => ({
              logicalId,
              nodes,
              index: Graph.addNode(mutable, nodes),
            }),
          );

          const indexes = HashMap.fromIterable(
            Arr.map(groups, ({ logicalId, index }) => [logicalId, index]),
          );

          Arr.forEach(groups, ({ nodes, index }) => {
            const dependencies = Arr.dedupe(
              Arr.flatMap(nodes, savedDependencies),
            );

            const sources = Arr.getSomes(
              Arr.map(dependencies, (dependency) =>
                HashMap.get(indexes, dependency),
              ),
            );

            Arr.forEach(sources, (source) => {
              Graph.addEdge(mutable, source, index, undefined);
            });
          });
        },
      );

      const ordered = yield* Effect.succeed(graph).pipe(
        Effect.filterOrFail(
          Graph.isAcyclic,
          () => new ResourceRemovalDependencyCycle({ stackName }),
        ),
        Effect.map((graph) =>
          Arr.fromIterable(Graph.values(Graph.topo(graph))),
        ),
      );

      return Arr.reverse(ordered);
    });

    /**
     * The deleteBatches service method plans removal of every owned instance
     * whose logical ID is absent from the desired graph. Saved dependencies
     * put removed consumers ahead of the resources they use.
     */
    const deleteBatches = Effect.fn("ResourcePlanner.deleteBatches")(function* (
      stackName: string,
      desired: ResourceDependencyGraph,
      owned: ReadonlyArray<ResourceNode>,
    ) {
      const desiredKeys = desiredResourceKeys(desired);

      const removed = Arr.filter(
        owned,
        (node) => HashSet.has(desiredKeys, node.key.logicalId) === false,
      );

      const ordered = yield* orderOwnedResources(stackName, removed);

      return Arr.map(ordered, (nodes) =>
        Arr.map(nodes, (node) => PlanAction.Delete({ node })),
      );
    });

    /**
     * The destroyOwnedBatches service method plans teardown of all owned
     * instances with dependents ahead of the resources they use.
     */
    const destroyOwnedBatches = Effect.fn(
      "ResourcePlanner.destroyOwnedBatches",
    )(function* (stackName: string, owned: ReadonlyArray<ResourceNode>) {
      const ordered = yield* orderOwnedResources(stackName, owned);

      return Arr.map(ordered, (nodes) =>
        Arr.map(nodes, (node) => PlanAction.Destroy({ node })),
      );
    });

    /**
     * A removed resource cannot release its own prerequisites until its
     * retained consumer drops the reference. Walking the existing removal
     * order carries that delay to the removed resource's prerequisites.
     *
     * @see ../../../refs/effect/packages/effect/src/Array.ts (difference, partition and unzip)
     * @see ../../../refs/effect/packages/effect/src/HashSet.ts (union)
     */
    const orderApplyRemovals = (
      removals: ResourcePlan["delete"],
      changes: ResourcePlan["createOrUpdate"],
    ) => {
      const withdrawn = HashSet.fromIterable(
        Arr.flatMap(Arr.flatten(changes), (action) =>
          Match.value(action).pipe(
            Match.tag("Update", ({ current, node }) =>
              Arr.difference(
                savedDependencies(current),
                savedDependencies(node),
              ),
            ),
            Match.orElse(() => []),
          ),
        ),
      );
      const deferred = Arr.reduce(
        Arr.flatten(removals),
        withdrawn,
        (keys, { node }) =>
          Match.value(HashSet.has(keys, node.key.logicalId)).pipe(
            Match.when(true, () =>
              HashSet.union(
                keys,
                HashSet.fromIterable(savedDependencies(node)),
              ),
            ),
            Match.orElse(() => keys),
          ),
      );
      const [later, earlier] = Arr.unzip(
        Arr.map(removals, (batch) =>
          Arr.partition(batch, (action) =>
            Match.value(HashSet.has(deferred, action.node.key.logicalId)).pipe(
              Match.when(true, () => Result.succeed(action)),
              Match.orElse(() => Result.fail(action)),
            ),
          ),
        ),
      );

      return {
        delete: Arr.filter(earlier, Arr.isReadonlyArrayNonEmpty),
        deleteAfterUpdate: Arr.filter(later, Arr.isReadonlyArrayNonEmpty),
      };
    };

    /**
     * The planFromGraph service method requires current resources and saved
     * lifecycle records to describe the same stack snapshot. Its separate
     * apply and teardown groups let callers review only the work their command
     * will execute, including the remaining operations of a replacement.
     */
    const planFromGraph = Effect.fn("ResourcePlanner.planFromGraph")(function* (
      stackName: string,
      desired: ResourceDependencyGraph,
      current: ReadonlyArray<ResourceNode>,
      owned: ReadonlyArray<ResourceNode>,
      states: ReadonlyArray<ResourceState>,
      destroyRoots: ReadonlyArray<ResourceKey> = [],
    ) {
      const removals = yield* deleteBatches(stackName, desired, owned);
      const createOrUpdate = createOrUpdateBatches(desired, current, states);
      const { delete: beforeUpdate, deleteAfterUpdate } = orderApplyRemovals(
        removals,
        createOrUpdate,
      );

      const plan: ResourcePlan = {
        createOrUpdate,
        delete: beforeUpdate,
        deleteAfterUpdate,
        destroy: destroyBatches(desired, destroyRoots),
      };

      return plan;
    });

    return {
      requiresReplacement,
      createOrUpdateBatches,
      deleteBatches,
      destroyBatches,
      destroyOwnedBatches,
      planFromGraph,
    };
  }),
}) {}

export const resourcePlannerLayer = Layer.effect(
  ResourcePlanner,
  ResourcePlanner.make,
).pipe(Layer.provideMerge(resourceModelLayer));
