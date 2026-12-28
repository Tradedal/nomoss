import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Graph,
  Layer,
  Match,
  Option,
  Order,
  Record as Rec,
  Ref,
  Schema,
} from "effect";

import {
  CompiledContentCatalogSchema,
  type ContentGraphEdge,
  ContentGraphEdgeSchema,
  type ContentGraphNode,
} from "./catalog.js";
import {
  type ContentReference,
  contentReferenceString,
  type EntryRef,
} from "./contentReference.js";

type ContentGraphState = {
  readonly graph: Graph.DirectedGraph<ContentGraphNode, ContentGraphEdge>;
  readonly indexByReference: ReadonlyMap<string, Graph.NodeIndex>;
};

export type ContentEntryRelation = {
  readonly field: string;
  readonly order: number;
  readonly reference: EntryRef;
};

/**
 * The edgeReferences helper orients each link from the declaration that
 * needs a value to the declaration that supplies it. Readers follow outgoing
 * links to find the targets selected by an entry.
 */
const edgeReferences = (edge: ContentGraphEdge) =>
  Match.value(edge).pipe(
    Match.tag("CollectionModelEdge", ({ collection, model }) => ({
      source: collection,
      target: model,
    })),
    Match.tag("SingletonModelEdge", ({ singleton, model }) => ({
      source: singleton,
      target: model,
    })),
    Match.tag("RelationFieldModelEdge", ({ field, model }) => ({
      source: field,
      target: model,
    })),
    Match.tag("RelationFieldCollectionEdge", ({ field, collection }) => ({
      source: field,
      target: collection,
    })),
    Match.tag("ModularComponentFieldModelEdge", ({ field, model }) => ({
      source: field,
      target: model,
    })),
    Match.tag("ModularComponentFieldComponentEdge", ({ field, component }) => ({
      source: field,
      target: component,
    })),
    Match.tag("DocumentModelEdge", ({ document, model }) => ({
      source: document,
      target: model,
    })),
    Match.tag("EntryModelEdge", ({ entry, model }) => ({
      source: entry,
      target: model,
    })),
    Match.tag("EntryComponentEdge", ({ entry, component }) => ({
      source: entry,
      target: component,
    })),
    Match.tag("EntryReferenceEdge", ({ entry, reference }) => ({
      source: entry,
      target: reference,
    })),
    Match.exhaustive,
  );

/**
 * The ContentNodeNotFound error identifies the reference a caller must
 * register before it can read or link the node.
 */
export class ContentNodeNotFound extends Data.TaggedError(
  "ContentNodeNotFound",
)<{
  readonly ref: ContentReference;
}> {}

/**
 * The DuplicateContentNode error identifies a conflict with a previous
 * declaration. The original node keeps its reference.
 */
export class DuplicateContentNode extends Data.TaggedError(
  "DuplicateContentNode",
)<{
  readonly ref: ContentReference;
}> {}

/**
 * The ContentGraphStore service assigns each reference one node in the
 * current build. Register nodes and links in sequence because each write
 * replaces the snapshot that the operation read.
 *
 * @see refs/effect/LLMS.md (Context.Service)
 * @see refs/effect/packages/effect/src/Ref.ts (get and set)
 */
export class ContentGraphStore extends Context.Service<ContentGraphStore>()(
  "@nomoss/cms/ContentGraphStore",
  {
    make: Effect.gen(function* () {
      const initialState: ContentGraphState = {
        graph: Graph.directed<ContentGraphNode, ContentGraphEdge>(),
        indexByReference: new Map(),
      };

      const state = yield* Ref.make(initialState);
      const contentEdgesEqual = Schema.toEquivalence(ContentGraphEdgeSchema);

      /**
       * The indexFor helper resolves a reference in the same snapshot that
       * the caller will read. Index zero identifies the first node.
       */
      const indexFor = (ref: ContentReference, graphState: ContentGraphState) =>
        Effect.fromNullishOr(
          graphState.indexByReference.get(contentReferenceString(ref)),
        ).pipe(Effect.mapError(() => new ContentNodeNotFound({ ref })));

      return {
        /**
         * The reset Effect clears all graph references. Callers must register
         * the models again before they can declare new collections.
         */
        reset: Ref.set(state, initialState),

        /**
         * The addContentNode method rejects a second declaration with the
         * same reference. Later links use the index that Graph.addNode
         * assigns within the current graph.
         *
         * @see refs/effect/packages/effect/src/Graph.ts, beginMutation, addNode and endMutation
         */
        addContentNode: Effect.fn("ContentGraphStore.addContentNode")(
          function* (node: ContentGraphNode) {
            const graphState = yield* Ref.get(state);
            const ref = node.ref;
            const reference = contentReferenceString(ref);

            yield* Effect.filterOrFail(
              Effect.void,
              () => !graphState.indexByReference.has(reference),
              () => new DuplicateContentNode({ ref }),
            );

            const mutable = Graph.beginMutation(graphState.graph);
            const nodeIndex = Graph.addNode(mutable, node);
            const graph = Graph.endMutation(mutable);
            const indexByReference = new Map(graphState.indexByReference).set(
              reference,
              nodeIndex,
            );

            yield* Ref.set(state, { graph, indexByReference });
          },
        ),

        /**
         * The addContentEdge method requires both entries to exist.
         * A repeated link at the same position leaves the graph unchanged.
         * Parallel edges preserve other fields and positions for the same pair.
         *
         * @see refs/effect/packages/effect/src/Graph.ts (edgesBetween and mutate)
         * @see refs/effect/packages/effect/src/Schema.ts (toEquivalence)
         */
        addContentEdge: Effect.fn("ContentGraphStore.addContentEdge")(
          function* (edge: ContentGraphEdge) {
            const graphState = yield* Ref.get(state);
            const references = edgeReferences(edge);
            const sourceIndex = yield* indexFor(references.source, graphState);
            const targetIndex = yield* indexFor(references.target, graphState);

            const duplicate = Arr.some(
              Graph.edgesBetween(graphState.graph, sourceIndex, targetIndex),
              (index) =>
                Option.exists(
                  Graph.getEdge(graphState.graph, index),
                  ({ data }) => contentEdgesEqual(data, edge),
                ),
            );

            yield* Effect.suspend(() =>
              Ref.set(state, {
                graph: Graph.mutate(graphState.graph, (mutable) => {
                  Graph.addEdge(mutable, sourceIndex, targetIndex, edge);
                }),
                indexByReference: graphState.indexByReference,
              }),
            ).pipe(Effect.when(Effect.succeed(!duplicate)));
          },
        ),

        /**
         * The node method fails with ContentNodeNotFound when the current
         * catalog lacks the reference. The error retains the requested ID.
         */
        node: Effect.fn("ContentGraphStore.node")(function* (
          ref: ContentReference,
        ) {
          const graphState = yield* Ref.get(state);
          const nodeIndex = yield* indexFor(ref, graphState);

          const node: ContentGraphNode = yield* Effect.fromOption(
            Graph.getNode(graphState.graph, nodeIndex),
            () => new ContentNodeNotFound({ ref }),
          );

          return node;
        }),

        /**
         * The entryRelations method groups links by field and returns each
         * group in the order the author specified. The outgoing edges also
         * include the model declaration, which has no place in a link field.
         *
         * @see refs/effect/packages/effect/src/Graph.ts (outgoingEdges and getEdge)
         */
        entryRelations: Effect.fn("ContentGraphStore.entryRelations")(
          function* (entry: ContentReference) {
            const graphState = yield* Ref.get(state);
            const sourceIndex = yield* indexFor(entry, graphState);

            const outgoing = Graph.outgoingEdges(graphState.graph, sourceIndex);
            const edges = Arr.flatMap(outgoing, (index) =>
              Option.toArray(Graph.getEdge(graphState.graph, index)),
            );

            const relationsToOrder: ReadonlyArray<ContentEntryRelation> =
              Arr.filter(
                Arr.map(edges, ({ data }) => data),
                (data) => data._tag === "EntryReferenceEdge",
              );

            const orderedRelations = Arr.sortWith(
              relationsToOrder,
              ({ order }) => order,
              Order.Number,
            );
            const relations = Rec.map(
              Arr.groupBy(orderedRelations, ({ field }) => field),
              Arr.map(({ reference }) => reference),
            );

            return relations;
          },
        ),

        /**
         * The catalog method returns the current nodes and links by reference.
         * The result omits the numeric indices that apply only to this graph.
         *
         * @see refs/effect/packages/effect/src/Graph.ts (values, nodes and edges)
         */
        catalog: Effect.fn("ContentGraphStore.catalog")(function* () {
          const graphState = yield* Ref.get(state);
          const catalog = CompiledContentCatalogSchema.make({
            nodes: Arr.fromIterable(
              Graph.values(Graph.nodes(graphState.graph)),
            ),
            edges: Arr.map(
              Arr.fromIterable(Graph.values(Graph.edges(graphState.graph))),
              (edge) => edge.data,
            ),
          });

          return catalog;
        }),
      };
    }),
  },
) {
  /**
   * The layer value gives each build an empty graph. Collections in the
   * same build need to share this instance to resolve links between them.
   *
   * @see refs/effect/packages/effect/src/Layer.ts (effect)
   */
  static readonly layer = Layer.effect(
    ContentGraphStore,
    ContentGraphStore.make,
  );
}
