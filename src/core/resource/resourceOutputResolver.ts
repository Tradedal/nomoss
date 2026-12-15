import {
  Array as Arr,
  Context,
  Data,
  Effect,
  JsonPatch,
  JsonPointer,
  Layer,
  Match,
  Option,
  Predicate,
  Record as Rec,
  Schema,
} from "effect";

import {
  DependencyEdgeSchema,
  ResourceModel,
  type ResourceNode,
  ResourceOutput,
  ResourceOutputReference,
  ResourceOutputResolutionMissing,
  type ResourcePropertyPath,
  type ResourceReferenceRecord,
  resourceModelLayer,
} from "./model.js";
import type { ResourceDependency } from "./resourceGraphStore.js";

const sameDependencyEdge = Schema.toEquivalence(DependencyEdgeSchema);

/** Array indices accept `0` and `12`; `01` can only be an object key. */
const arrayIndex = /^(?:0|[1-9]\d*)$/;

/**
 * ResourceOutputPropertyPathInvalid identifies a dependency whose target input
 * does not exist in the declared props. Resolution fails before the provider
 * call so the request cannot silently omit the required output substitution.
 */
export class ResourceOutputPropertyPathInvalid extends Data.TaggedError(
  "ResourceOutputPropertyPathInvalid",
)<{
  readonly logicalId: string;
  readonly property: ResourcePropertyPath;
}> {}

/**
 * Dependent provider requests use the output schemas registered during
 * declaration to validate their source values. Execution must share that
 * ResourceModel instance so missing or invalid values stop the dependent
 * mutation before provider I/O.
 */
export class ResourceOutputResolver extends Context.Service<ResourceOutputResolver>()(
  "nomoss/core/resource/resourceOutputResolver",
  {
    make: Effect.gen(function* () {
      const model = yield* ResourceModel;

      /**
       * The replaceProperty service method requires an existing request
       * location. A malformed mapping fails instead of silently adding a
       * property that the declaration never supplied.
       */
      const replaceProperty = Effect.fn(
        "ResourceOutputResolver.replaceProperty",
      )(function* (
        logicalId: string,
        props: Schema.Json,
        property: ResourcePropertyPath,
        value: Schema.Json,
      ) {
        const path = Match.value(property.length).pipe(
          Match.when(0, () => ""),
          Match.orElse(
            () =>
              `/${Arr.join(Arr.map(property, JsonPointer.escapeToken), "/")}`,
          ),
        );
        const updated: Schema.Json = yield* Effect.try({
          try: () => JsonPatch.apply([{ op: "replace", path, value }], props),
          catch: () =>
            new ResourceOutputPropertyPathInvalid({ logicalId, property }),
        });

        return updated;
      });

      /**
       * The resolveReference service method obtains request values from the
       * current applied entity. The source must match the declared resource
       * type and its complete outputs must pass their registered schema before
       * any selected value can be used.
       */
      const resolveReference = Effect.fn(
        "ResourceOutputResolver.resolveReference",
      )(function* (
        reference: ResourceReferenceRecord,
        resources: ReadonlyArray<ResourceNode>,
      ) {
        const source = yield* Arr.findFirst(
          resources,
          (node) => node.key.logicalId === reference.source.logicalId,
        ).pipe(
          Effect.fromOption,
          Effect.mapError(
            () =>
              new ResourceOutputResolutionMissing({
                sourceLogicalId: reference.source.logicalId,
                property: JsonPointer.formatUriFragment(
                  reference.mapping.outputs[0].source,
                ),
              }),
          ),
        );

        yield* model.validateResourceReference(reference, source);

        const outputs = yield* model.validateResourceOutputs(
          source.schema,
          source.outputs,
        );

        // ResourceModel has checked the output schema. Check only the
        // current container while following the selected path.
        // See refs/effect/packages/effect/src/Array.ts (isArray) and
        // refs/effect/packages/effect/src/Predicate.ts (isObject).
        const value: Schema.Json = yield* Effect.reduce(
          reference.mapping.outputs,
          () => reference.mapping.value,
          (current, mapping) =>
            Effect.gen(function* () {
              const output = yield* Effect.reduce(
                mapping.source,
                () => outputs,
                (current, segment) =>
                  Match.value(current).pipe(
                    Match.when(Arr.isArray<Schema.Json>, (values) =>
                      Option.liftPredicate(segment, (key) =>
                        arrayIndex.test(key),
                      ).pipe(
                        Option.flatMap(() => Arr.get(values, Number(segment))),
                      ),
                    ),
                    Match.when(
                      (value): value is Schema.JsonObject =>
                        Predicate.isObject(value),
                      (values) => Rec.get<string, Schema.Json>(values, segment),
                    ),
                    Match.orElse(() => Option.none<Schema.Json>()),
                    Effect.fromOption,
                    Effect.mapError(
                      () =>
                        new ResourceOutputResolutionMissing({
                          sourceLogicalId: source.key.logicalId,
                          property: JsonPointer.formatUriFragment(
                            mapping.source,
                          ),
                        }),
                    ),
                  ),
              );

              const mapped: Schema.Json = yield* replaceProperty(
                source.key.logicalId,
                current,
                mapping.target,
                output,
              );

              return mapped;
            }),
        );

        return value;
      });

      /**
       * Deferred request descriptors require an applied source before execution
       * can substitute their values. A compatible schema can add constraints.
       * Missing resources or fields produce ResourceOutputResolutionMissing;
       * invalid provider data or a rejected value produces SchemaError.
       */
      const resolveOutput = Effect.fn("ResourceOutputResolver.resolveOutput")(
        function* <Value>(
          output: ResourceOutput<Value>,
          resources: ReadonlyArray<ResourceNode>,
          schema?: Schema.Schema<NoInfer<Value>>,
        ) {
          const reference = output[ResourceOutputReference];
          const source = yield* Arr.findFirst(
            resources,
            (resource) => resource.key.logicalId === reference.source.logicalId,
          ).pipe(
            Effect.fromOption,
            Effect.mapError(
              () =>
                new ResourceOutputResolutionMissing({
                  property: reference.property,
                  sourceLogicalId: reference.source.logicalId,
                }),
            ),
          );

          const providerValue = yield* model.decodeOutput(
            source,
            reference.property,
            output.schema,
          );

          const value: Value = yield* Option.match(
            Option.fromUndefinedOr(schema),
            {
              onNone: () => Effect.succeed(providerValue),
              onSome: (expected) =>
                Schema.decodeUnknownEffect(Schema.toType(expected))(
                  providerValue,
                ),
            },
          );

          return value;
        },
      );

      const resolve = Effect.fn("ResourceOutputResolver.resolveResourceNode")(
        function* (
          node: ResourceNode,
          resources: ReadonlyArray<ResourceNode>,
          dependencies: ReadonlyArray<ResourceDependency>,
          phase: "plan" | "apply",
        ) {
          const savedRelationships: ReadonlyArray<ResourceDependency> = Arr.map(
            node.relationships ?? [],
            ({ property, reference }) => ({
              source: reference.source,
              target: node.key,
              edge: { kind: "relationship", property, reference },
            }),
          );

          const incoming = Arr.dedupeWith(
            Arr.appendAll(
              Arr.filter(
                dependencies,
                ({ target, edge }) =>
                  target.logicalId === node.key.logicalId &&
                  edge.kind !== "prerequisite",
              ),
              savedRelationships,
            ),
            (left: ResourceDependency, right: ResourceDependency) =>
              left.source.logicalId === right.source.logicalId &&
              sameDependencyEdge(left.edge, right.edge),
          );

          const sensitivePropertyPaths = Arr.flatMap(
            incoming,
            ({ source, edge }) => {
              const resource = Arr.findFirst(
                resources,
                (node) => node.key.logicalId === source.logicalId,
              );

              const protectedOutputs = Option.match(resource, {
                onNone: () => [],
                onSome: (node) => node.schema.stateSecretOutputKeys,
              });

              return Match.value(edge).pipe(
                Match.when(
                  { kind: "property" },
                  ({ property, sourceProperty }) =>
                    Arr.filter([property], () =>
                      Arr.contains(protectedOutputs, sourceProperty),
                    ),
                ),
                Match.when(
                  { kind: "relationship" },
                  ({ property, reference }) =>
                    Arr.map(
                      Arr.filter(reference.mapping.outputs, (mapping) =>
                        Option.exists(Arr.head(mapping.source), (key) =>
                          Arr.contains(protectedOutputs, key),
                        ),
                      ),
                      (mapping) => Arr.appendAll(property, mapping.target),
                    ),
                ),
                Match.orElse(() => []),
              );
            },
          );

          const { props, complete } = yield* Effect.reduce(
            incoming,
            () => ({ props: node.props, complete: true }),
            (current, dependency) =>
              Match.value(dependency.edge).pipe(
                Match.when({ kind: "relationship" }, (edge) =>
                  Option.some({
                    property: edge.property,
                    value: resolveReference(edge.reference, resources),
                  }),
                ),
                Match.when({ kind: "property" }, (edge) =>
                  Option.some({
                    property: edge.property,
                    value: resolveOutput(
                      new ResourceOutput(
                        dependency.source,
                        edge.sourceProperty,
                        Schema.Json,
                      ),
                      resources,
                    ),
                  }),
                ),
                Match.orElse(() => Option.none()),
                Option.map(({ property, value }) =>
                  value.pipe(
                    Effect.flatMap((resolved) =>
                      replaceProperty(
                        node.key.logicalId,
                        current.props,
                        property,
                        resolved,
                      ),
                    ),
                    Effect.map((props) => ({ ...current, props })),
                    Effect.catchIf(
                      (failure) =>
                        phase === "plan" &&
                        failure._tag === "ResourceOutputResolutionMissing",
                      () => Effect.succeed({ ...current, complete: false }),
                    ),
                  ),
                ),
                Effect.transposeOption,
                Effect.map(Option.getOrElse(() => current)),
              ),
          );

          // ResourceNodeSchema retains these paths so saved request copies of
          // protected outputs can be redacted after the source changes.
          const resolvedNode: ResourceNode = Arr.match(sensitivePropertyPaths, {
            onEmpty: () => ({ ...node, props }),
            onNonEmpty: (paths) => ({
              ...node,
              props,
              sensitivePropertyPaths: paths,
            }),
          });

          yield* model
            .validateResourceRequest(resolvedNode)
            .pipe(
              Effect.when(
                Effect.succeed(
                  complete && Arr.isReadonlyArrayNonEmpty(incoming),
                ),
              ),
            );

          return resolvedNode;
        },
      );

      /**
       * Planning substitutes every available value before comparing the
       * request with the last applied inputs. A missing output leaves its
       * own reference pending so the plan can still compare other properties.
       *
       * @see ../../../refs/effect/packages/effect/src/Effect.ts (reduce and catchIf)
       */
      const resolvePlanNode = (
        node: ResourceNode,
        resources: ReadonlyArray<ResourceNode>,
        dependencies: ReadonlyArray<ResourceDependency>,
      ) => resolve(node, resources, dependencies, "plan");

      /**
       * Apply checks every reference and validates the complete provider
       * request. A missing output stops the mutation until the source exists.
       *
       * @see ../../../docs/application/resource-operations.md (Create a resource)
       */
      const resolveNode = (
        node: ResourceNode,
        resources: ReadonlyArray<ResourceNode>,
        dependencies: ReadonlyArray<ResourceDependency>,
      ) => resolve(node, resources, dependencies, "apply");

      return {
        resolveOutput,
        resolveNode,
        resolvePlanNode,
        resolveReference,
        replaceProperty,
      };
    }),
  },
) {}

export const resourceOutputResolverLayer = Layer.effect(
  ResourceOutputResolver,
  ResourceOutputResolver.make,
).pipe(Layer.provideMerge(resourceModelLayer));
