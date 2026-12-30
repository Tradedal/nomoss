import {
  Array as Arr,
  Context,
  Data,
  Effect,
  HashMap,
  JsonPatch,
  JsonPointer,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Ref,
  Schema,
  SchemaGetter,
  SchemaIssue,
  String as Str,
  Struct,
} from "effect";

import { ProviderIdSchema } from "../../providers/provider.js";
import {
  ResourceOutputBinding,
  ResourceOutputResolutionMissing,
} from "./resourceOutputBinding.js";

export { ResourceOutputResolutionMissing };

export const ResourceKeySchema = Schema.Struct({
  logicalId: Schema.NonEmptyString,
});

export type ResourceKey = typeof ResourceKeySchema.Type;

/**
 * ResourcePropertyPath identifies the declared input that output resolution
 * will replace. Segments name object properties or decimal array indexes; an
 * empty path addresses all props. Property names retain punctuation so a name
 * that contains a period is not interpreted as several nested fields.
 */
export const ResourcePropertyPathSchema = Schema.Array(Schema.String);

export type ResourcePropertyPath = typeof ResourcePropertyPathSchema.Type;

export const ResourceTypeSchema = Schema.Struct({
  provider: ProviderIdSchema,
  service: Schema.NonEmptyString,
  resource: Schema.NonEmptyString,
});

export type ResourceType = typeof ResourceTypeSchema.Type;

/**
 * The ResourceEntity class lets a dependent request identify its source before
 * the provider assigns an ID. Saved references retain this identity across
 * stack reloads and resource replacements.
 *
 * @see refs/effect/packages/effect/src/Data.ts (Class)
 */
export class ResourceEntity<
  Type extends ResourceType = ResourceType,
> extends Data.Class<{
  readonly key: ResourceKey;
  readonly resourceType: Type;
}> {}

const outputBinding = Symbol("nomoss/ResourceDeclaration/outputBinding");

/**
 * The ResourceDeclaration class keeps the validated props available to the
 * application while the provider works with resolved requests. A relationship
 * saves only the entity's identity and the mapping required by the request.
 *
 * @see refs/effect/packages/effect/src/Data.ts (Class)
 */
export class ResourceDeclaration<
  Type extends ResourceType,
  Props,
> extends Data.Class<{
  readonly entity: ResourceEntity<Type>;
  readonly props: Props;
  readonly [outputBinding]: ResourceOutputBinding | undefined;
}> {
  /**
   * The fields method keeps the graph's validated entity with the stack that
   * owns its outputs. A standalone declaration takes its type from the same
   * schema that checks a registered entity.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (tag and Struct.make)
   */
  static fields<Type extends ResourceType, Props>(
    defaultType: () => Type,
    source: ResourceKey | ResourceEntity<Type>,
    props: Props,
    binding?: ResourceOutputBinding,
  ) {
    const entity = Match.value(source).pipe(
      Match.when(
        Schema.is(ResourceKeySchema),
        (key) => new ResourceEntity({ key, resourceType: defaultType() }),
      ),
      Match.orElse((entity) => entity),
    );

    return { entity, props, [outputBinding]: binding };
  }

  /**
   * The key getter identifies the logical resource across replacements.
   */
  get key() {
    return this.entity.key;
  }

  /**
   * The resourceType getter constrains the relationships that can accept
   * this declaration before the provider assigns an ID.
   */
  get resourceType() {
    return this.entity.resourceType;
  }

  protected readOutput<Value>(property: string, schema: Schema.Schema<Value>) {
    return ResourceOutputBinding.value(
      this[outputBinding],
      this.key,
      property,
      schema,
    );
  }

  /**
   * The outputReference method selects a field before the provider has supplied
   * its value. Apply reads decoded state, so the field's transport conversion
   * must run only when the provider responds.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  protected outputReference<
    Fields extends Schema.Struct.Fields,
    Name extends keyof Fields & string,
  >(fields: Fields, name: Name) {
    return new ResourceOutput(this.key, name, Schema.toType(fields[name]));
  }
}

/**
 * The ResourceRequestMappingSchema schema preserves the shape required by a
 * dependent request. Each selected source output replaces an existing location
 * in that shape, so one entity can supply a scalar or several related values.
 */
export const ResourceRequestMappingSchema = Schema.Struct({
  value: Schema.Json,
  outputs: Schema.NonEmptyArray(
    Schema.Struct({
      source: ResourcePropertyPathSchema,
      target: ResourcePropertyPathSchema,
    }),
  ),
});

export type ResourceRequestMapping = typeof ResourceRequestMappingSchema.Type;

export const ResourceReferenceRecordSchema = Schema.TaggedStruct(
  "ResourceReference",
  {
    source: ResourceKeySchema,
    resourceType: ResourceTypeSchema,
    mapping: ResourceRequestMappingSchema,
  },
);

export type ResourceReferenceRecord = typeof ResourceReferenceRecordSchema.Type;

/**
 * The ResourceReferenceSchema constructor accepts an entity of the permitted
 * resource type. Its JSON codec saves the source identity and provider mapping
 * without the source's properties. Scalar IDs and output references fail this
 * schema before graph registration.
 */
export const ResourceReferenceSchema = <Type extends ResourceType>(
  resourceType: Schema.Schema<Type>,
  mapping: ResourceRequestMapping,
) => {
  const requestMapping = ResourceRequestMappingSchema.make(mapping);
  const mappingEqual = Schema.toEquivalence(ResourceRequestMappingSchema);
  const reference = Schema.declareConstructor<ResourceEntity<Type>>()(
    [Schema.toType(resourceType)],
    ([resourceType]) =>
      (input, ast, options) =>
        Match.value(input).pipe(
          Match.when(
            Schema.is(Schema.instanceOf(ResourceDeclaration)),
            (resource) => resource.entity,
          ),
          Match.orElse((identity) => identity),
          Effect.succeed,
          Effect.filterOrFail(
            Schema.is(Schema.instanceOf(ResourceEntity)),
            () => new SchemaIssue.InvalidType(ast, input, options),
          ),
          Effect.flatMap((entity) =>
            Schema.decodeUnknownEffect(
              Schema.Struct({
                key: ResourceKeySchema,
                resourceType: Schema.toType(resourceType),
              }),
            )(entity).pipe(Effect.mapError((error) => error.issue)),
          ),
          Effect.map((value) => new ResourceEntity(value)),
        ),
    {
      expected: "ResourceEntity",
      toCodec: ([resourceType]) => {
        const savedSchema = Schema.TaggedStruct("ResourceReference", {
          source: ResourceKeySchema,
          resourceType: Schema.toType(resourceType),
          mapping: ResourceRequestMappingSchema.check(
            Schema.makeFilter((value) => mappingEqual(value, requestMapping)),
          ),
        });

        return Schema.link<ResourceEntity<Type>>()(savedSchema, {
          decode: SchemaGetter.transform(
            (saved) =>
              new ResourceEntity({
                key: saved.source,
                resourceType: saved.resourceType,
              }),
          ),
          encode: SchemaGetter.transform((entity) => {
            const saved: typeof savedSchema.Type = {
              _tag: "ResourceReference",
              source: entity.key,
              resourceType: entity.resourceType,
              mapping: requestMapping,
            };

            return saved;
          }),
        });
      },
    },
  );

  return reference;
};

export const ResourceRelationshipSchema = Schema.Struct({
  property: ResourcePropertyPathSchema,
  reference: ResourceReferenceRecordSchema,
});

export type ResourceRelationship = typeof ResourceRelationshipSchema.Type;

/**
 * Property dependencies supply provider outputs to dependent inputs.
 * Prerequisites require execution order and do not substitute a value.
 */
export const DependencyEdgeSchema = Schema.Union([
  Schema.Struct({
    kind: Schema.Literal("relationship"),
    property: ResourcePropertyPathSchema,
    reference: ResourceReferenceRecordSchema,
  }),
  Schema.Struct({
    kind: Schema.Literal("property"),
    property: ResourcePropertyPathSchema,
    sourceProperty: Schema.NonEmptyString,
  }),
  Schema.Struct({
    kind: Schema.Literal("prerequisite"),
    reason: Schema.NonEmptyString,
  }),
]);

export type DependencyEdge = Schema.Schema.Type<typeof DependencyEdgeSchema>;

/**
 * Saved dependencies retain the source and output name so apply can obtain
 * provider values after creation and after a caller reloads a plan.
 */
export const ResourceOutputRefSchema = Schema.TaggedStruct(
  "ResourceOutputRef",
  {
    source: ResourceKeySchema,
    property: Schema.NonEmptyString,
  },
);

export const ResourceOutputReference = Symbol(
  "nomoss/ResourceOutput/reference",
);

/**
 * The ResourceOutput class records an internal dependency before its provider
 * value exists. Resource properties expose applied values directly; this
 * descriptor is encoded in deferred requests and interpreted by execution.
 */
export class ResourceOutput<Value> extends Data.Class<{
  readonly [ResourceOutputReference]: typeof ResourceOutputRefSchema.Type;
  readonly schema: Schema.Codec<Value>;
}> {
  constructor(
    source: ResourceKey,
    property: string,
    schema: Schema.Schema<Value>,
  ) {
    super({
      schema: Schema.toType(schema),
      [ResourceOutputReference]: ResourceOutputRefSchema.make({
        _tag: "ResourceOutputRef",
        source,
        property,
      }),
    });
  }
}

/**
 * The ResourceOutputSchema constructor lets declaration schemas accept typed
 * outputs and encode their dependencies for graph storage. It reconstructs
 * saved outputs with the field's value schema; provider requests validate the
 * resolved value.
 */
export const ResourceOutputSchema = <S extends Schema.Constraint>(value: S) =>
  Schema.declareConstructor<ResourceOutput<S["Type"]>>()(
    [value],
    ([value]) =>
      (input, ast, options) =>
        Match.value(input).pipe(
          Match.when(Schema.is(Schema.instanceOf(ResourceOutput)), (input) => {
            const reference = input[ResourceOutputReference];
            const output: ResourceOutput<S["Type"]> = new ResourceOutput(
              reference.source,
              reference.property,
              Schema.toType(value),
            );

            return Effect.succeed(output);
          }),
          Match.orElse(() =>
            Effect.fail(new SchemaIssue.InvalidType(ast, input, options)),
          ),
        ),
    {
      expected: "ResourceOutput",
      toCodec: ([value]) =>
        Schema.link<ResourceOutput<S["Type"]>>()(ResourceOutputRefSchema, {
          decode: SchemaGetter.transform(
            (reference) =>
              new ResourceOutput(
                reference.source,
                reference.property,
                Schema.toType(value),
              ),
          ),
          encode: SchemaGetter.transform(
            (output) => output[ResourceOutputReference],
          ),
        }),
    },
  );

export type ResourceInputJson =
  | null
  | string
  | number
  | boolean
  | ResourceOutput<Schema.Json>
  | ReadonlyArray<ResourceInputJson>
  | { readonly [key: string]: ResourceInputJson };

/**
 * JSON provider inputs can contain outputs inside policy documents and other
 * unstructured properties. Their saved form contains dependency records;
 * resolved provider requests must still contain ordinary JSON values.
 */
export const ResourceInputJsonSchema: Schema.Codec<ResourceInputJson> =
  Schema.Union([
    Schema.Null,
    Schema.String,
    Schema.Finite,
    Schema.Boolean,
    ResourceOutputSchema(Schema.Json),
    Schema.Array(Schema.suspend(() => ResourceInputJsonSchema)),
    Schema.Record(
      Schema.String,
      Schema.suspend(() => ResourceInputJsonSchema),
    ),
  ]);

/**
 * The ResourceReplacementSchema schema requires a reviewed operation order
 * because providers differ in whether creation or removal must finish first.
 * Property paths select which changes require replacement. When the paths
 * are absent, the rule applies to every selected change.
 * The former name conflict marker identifies saved orders that the planner
 * must recover using the current declaration's rule.
 */
export const ResourceReplacementSchema = Schema.Struct({
  order: Schema.Literals(["createBeforeDestroy", "destroyBeforeCreate"]),
  properties: Schema.optionalKey(
    Schema.NonEmptyArray(ResourcePropertyPathSchema),
  ),
  conflict: Schema.optionalKey(
    Schema.Struct({
      input: Schema.NonEmptyString,
      output: Schema.NonEmptyString,
      comparison: Schema.Literals(["exact", "caseInsensitive"]),
    }),
  ),
});

/**
 * The ResourceSchemaAnnotationSchema schema keeps provider dispatch and
 * protected-output rules usable after a restart, before the application
 * registers its declaration validators. Saved replacement rules also preserve
 * the operation order selected for an unfinished instance.
 */
export const ResourceSchemaAnnotationSchema = Schema.Struct({
  provider: ProviderIdSchema,
  service: Schema.NonEmptyString,
  resource: Schema.NonEmptyString,
  operation: Schema.Literals(["create", "read", "update", "delete"]),
  stateSecretOutputKeys: Schema.Array(Schema.NonEmptyString),
  /**
   * A write-only credential can appear in a saved request before AWS
   * receives it. Protect the entire property when it contains a secret,
   * including nested passwords in an IAM login profile.
   *
   * @see ../../../refs/cloudformation-resource-schema/README.md (writeOnlyProperties)
   */
  stateSecretInputKeys: Schema.optionalKey(
    Schema.NonEmptyArray(
      Schema.Union([Schema.NonEmptyString, ResourcePropertyPathSchema]),
    ),
  ),
  replacement: Schema.optionalKey(ResourceReplacementSchema),
  /**
   * List an output only if every in-place update preserves its saved value.
   * A dependent that reads only these outputs can keep its current request.
   */
  stableOutputsOnUpdate: Schema.optionalKey(
    Schema.NonEmptyArray(Schema.NonEmptyString),
  ),
  primaryIdentifier: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^\/properties(?:\/(?:[^/~]|~[01])+)+$/),
      ),
    ),
  ),
  cloudControl: Schema.optionalKey(
    Schema.Struct({
      typeName: Schema.NonEmptyString,
      primaryIdentifier: Schema.Array(Schema.NonEmptyString),
      readOnlyProperties: Schema.Array(Schema.NonEmptyString),
      createOnlyProperties: Schema.Array(Schema.NonEmptyString),
      writeOnlyProperties: Schema.Array(Schema.NonEmptyString),
    }),
  ),
});

export type ResourceSchemaAnnotation = Schema.Schema.Type<
  typeof ResourceSchemaAnnotationSchema
>;

/**
 * A provider read must describe the resource identified by saved state. This
 * failure preserves the different values so reconciliation can report the read
 * and retain the saved resource's identity.
 */
export class ResourceIdentityMismatch extends Data.TaggedError(
  "ResourceIdentityMismatch",
)<{
  readonly logicalId?: string;
  readonly property: string;
  readonly expected: Schema.Json;
  readonly actual: Schema.Json;
}> {
  override get message() {
    return `Provider read returned a different ${this.property} for the saved resource`;
  }
}

export const ResourceSchemaAnnotationId = Symbol.for(
  "@nomoss/resourceSchemaAnnotation",
);

export const CloudFormationPropertyReferenceSchema = Schema.Struct({
  targetCloudFormationType: Schema.NonEmptyString,
  targetPropertyPath: Schema.NonEmptyString,
});

export type CloudFormationPropertyReference = Schema.Schema.Type<
  typeof CloudFormationPropertyReferenceSchema
>;

export const CloudFormationPropertyReferencesAnnotationId = Symbol.for(
  "@nomoss/cloudFormationPropertyReferences",
);

declare module "effect/Schema" {
  namespace Annotations {
    interface Annotations {
      readonly [ResourceSchemaAnnotationId]?: ResourceSchemaAnnotation;
      readonly [CloudFormationPropertyReferencesAnnotationId]?: ReadonlyArray<CloudFormationPropertyReference>;
    }
  }
}

const lifecycleSchema = Schema.Struct({ protected: Schema.Boolean });
export type ResourceLifecycleOptions = typeof lifecycleSchema.Type;

/**
 * The ResourceNodeSchema schema retains request relationships alongside the
 * provider identity and outputs needed for later mutations. Its generation
 * identifies the physical instance for persistence, while relationships use
 * the stable declaration identity to find the current applied source. Saved
 * dependency IDs let teardown also honor edges that supplied ordering or
 * values outside those relationships.
 */
export const ResourceNodeSchema = Schema.Struct({
  key: ResourceKeySchema,
  generation: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  schema: ResourceSchemaAnnotationSchema,
  props: Schema.Json,
  outputs: Schema.Json,
  adoption: Schema.optionalKey(Schema.JsonObject),
  /** A saved true value releases ownership on removal without deleting the provider object. */
  retainOnDelete: Schema.optionalKey(Schema.Boolean),
  lifecycle: Schema.optionalKey(
    Schema.Union([
      lifecycleSchema,
      lifecycleSchema.pipe(Schema.encodeKeys({ protected: "preventDestroy" })),
    ]),
  ),
  cloudControlIdentifier: Schema.optionalKey(Schema.NonEmptyString),
  relationships: Schema.optionalKey(Schema.Array(ResourceRelationshipSchema)),
  dependencyLogicalIds: Schema.optionalKey(Schema.Array(Schema.NonEmptyString)),
  sensitivePropertyPaths: Schema.optionalKey(
    Schema.Array(ResourcePropertyPathSchema),
  ),
});

export type ResourceNode = Schema.Schema.Type<typeof ResourceNodeSchema>;

const lifecycleOptions = Context.Reference<ResourceNode["lifecycle"]>(
  "nomoss/core/resource/model/lifecycleOptions",
  { defaultValue: () => undefined },
);

/**
 * The withLifecycle function applies the protection setting to resources
 * registered by the enclosed declaration. The saved instance keeps the
 * setting after the declaration disappears.
 *
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (provideService)
 */
export const withLifecycle = (
  options: NonNullable<ResourceNode["lifecycle"]>,
) => Effect.provideService(lifecycleOptions, options);

/**
 * The selectResourceOutput function follows a path in validated outputs. A missing
 * identity or relationship value must fail before the next provider request.
 *
 * @see ../../../refs/effect/packages/effect/src/Array.ts (get)
 * @see ../../../refs/effect/packages/effect/src/JsonPointer.ts (formatUriFragment)
 */
export const selectResourceOutput = (
  sourceLogicalId: string,
  outputs: Schema.Json,
  path: ResourcePropertyPath,
) =>
  Effect.reduce(
    path,
    () => outputs,
    (current, segment) =>
      Match.value(current).pipe(
        Match.when(Arr.isArray<Schema.Json>, (values) =>
          Option.liftPredicate(segment, (key) =>
            /^(?:0|[1-9]\d*)$/.test(key),
          ).pipe(Option.flatMap(() => Arr.get(values, Number(segment)))),
        ),
        Match.when(
          (value): value is Schema.JsonObject => Predicate.isObject(value),
          (values) => Record.get<string, Schema.Json>(values, segment),
        ),
        Match.orElse(() => Option.none<Schema.Json>()),
        Effect.fromOption,
        Effect.mapError(
          () =>
            new ResourceOutputResolutionMissing({
              sourceLogicalId,
              property: JsonPointer.formatUriFragment(path),
            }),
        ),
      ),
  );

/**
 * The isSensitivePath helper matches provider property paths, including
 * wildcards that cover every item in a collection.
 *
 * @see ../../../refs/cloudformation-resource-schema/README.md (writeOnlyProperties)
 */
export const isSensitivePath = (
  path: ResourcePropertyPath,
  sensitive: ReadonlyArray<ResourcePropertyPath>,
): boolean =>
  Arr.some(
    sensitive,
    (secret) =>
      secret.length <= path.length &&
      Arr.every(
        secret,
        (segment, index) => segment === "*" || segment === path[index],
      ),
  );

/**
 * A selected property owns its entire value. Stopping there keeps a reference's
 * source properties out of the dependent resource and a credential's contents
 * out of subsequent selections.
 *
 * @see ../../../refs/effect/packages/effect/src/Array.ts (flatMap)
 */
export const collectResourceProperties = <A>(
  props: Schema.Json,
  select: (value: Schema.Json, path: ResourcePropertyPath) => Option.Option<A>,
) => {
  const visit = (
    value: Schema.Json,
    path: ResourcePropertyPath,
  ): ReadonlyArray<A> =>
    Option.match(select(value, path), {
      onSome: (selected) => [selected],
      onNone: () =>
        Match.value(value).pipe(
          Match.when(Schema.is(Schema.Array(Schema.Json)), (values) =>
            Arr.flatMap(values, (item, index) =>
              visit(item, [...path, String(index)]),
            ),
          ),
          Match.when(Schema.is(Schema.JsonObject), (values) =>
            Arr.flatMap(Record.toEntries(values), ([name, item]) =>
              visit(item, [...path, name]),
            ),
          ),
          Match.orElse(() => []),
        ),
    });

  return visit(props, []);
};

/**
 * The resourceGeneration helper preserves the instance identity of legacy
 * saved nodes by interpreting an omitted generation as zero.
 */
export const resourceGeneration = (node: ResourceNode): number =>
  node.generation ?? 0;

/**
 * The resourceInstanceKey helper distinguishes saved instances that share a
 * declaration identity. State updates and recovery use this key so completing
 * an operation on one instance preserves the other instances still owned.
 */
export const resourceInstanceKey = (node: ResourceNode): string =>
  `${resourceGeneration(node)}:${node.key.logicalId}`;

/**
 * The ResourceOperation type requires its target node to identify the provider
 * instance being changed. Updates retain the last applied node so execution
 * can preserve its outputs when the resolved inputs are unchanged.
 */
export type ResourceOperation = Data.TaggedEnum<{
  Create: {
    readonly node: ResourceNode;
  };
  Update: {
    readonly node: ResourceNode;
    readonly current: ResourceNode;
  };
  Delete: {
    readonly node: ResourceNode;
  };
  Destroy: {
    readonly node: ResourceNode;
  };
}>;

export const ResourceOperation = Data.taggedEnum<ResourceOperation>();

/**
 * The PlanAction type requires replacement operations to retain their reviewed
 * order so execution and terminal presentation describe the same provider work.
 * Provider policies receive those operations separately through the ordinary
 * command protocol.
 */
export type PlanAction =
  | ResourceOperation
  | {
      readonly _tag: "Replace";
      readonly node: ResourceNode;
      readonly current: ResourceNode;
      readonly operations: ReadonlyArray<ResourceOperation>;
      readonly conditional?: true;
    };

export const PlanAction = Data.taggedEnum<PlanAction>();

/**
 * Apply removes independent resources before running changes to the desired
 * graph. A resource that a pending update still uses remains owned until the
 * update succeeds. Explicit teardown uses its own removal order.
 */
export type ResourcePlan = {
  readonly protectionChanges?: ReadonlyArray<ResourceNode>;
  readonly createOrUpdate: ReadonlyArray<ReadonlyArray<PlanAction>>;
  readonly delete: ReadonlyArray<ReadonlyArray<PlanAction>>;
  readonly deleteAfterUpdate?: ReadonlyArray<ReadonlyArray<PlanAction>>;
  readonly destroy: ReadonlyArray<ReadonlyArray<PlanAction>>;
};

export class ResourceSchemaAnnotationMissing extends Data.TaggedError(
  "ResourceSchemaAnnotationMissing",
)<{
  readonly logicalId: string;
}> {}

export class ResourceOutputSchemaMissing extends Data.TaggedError(
  "ResourceOutputSchemaMissing",
)<{
  readonly schema: ResourceSchemaAnnotation;
}> {}

export class ResourceRequestSchemaMissing extends Data.TaggedError(
  "ResourceRequestSchemaMissing",
)<{
  readonly schema: ResourceSchemaAnnotation;
}> {}

export class ResourceEntityTypeMismatch extends Data.TaggedError(
  "ResourceEntityTypeMismatch",
)<{
  readonly source: ResourceKey;
  readonly expected: ResourceType;
  readonly actual: ResourceType;
}> {}

export class ResourceReferenceSourceMismatch extends Data.TaggedError(
  "ResourceReferenceSourceMismatch",
)<{
  readonly expected: ResourceKey;
  readonly actual: ResourceKey;
}> {}

export const annotateResourceSchema = <
  Resource,
  ResourceSchema extends Schema.Schema<Resource>,
>(
  schema: ResourceSchema,
  annotation: ResourceSchemaAnnotation,
) =>
  schema.annotate({
    [ResourceSchemaAnnotationId]:
      ResourceSchemaAnnotationSchema.make(annotation),
  });

export const readResourceSchemaAnnotation = (schema: Schema.Schema<unknown>) =>
  Option.fromUndefinedOr(
    Schema.resolveAnnotations(schema)?.[ResourceSchemaAnnotationId],
  ).pipe(
    Option.flatMap((annotation) =>
      ResourceSchemaAnnotationSchema.makeOption(annotation),
    ),
  );

/**
 * ResourceModel validates resource values and converts them to and from JSON
 * for declaration, provider operations, and persistence. Its registered output
 * schemas remain available to provider reads in the same runtime, and its
 * resource labels keep plans and diagnostics consistent.
 */
export class ResourceModel extends Context.Service<ResourceModel>()(
  "nomoss/core/resource/model/ResourceModel",
  {
    make: Effect.gen(function* () {
      const outputContracts = yield* Ref.make(
        HashMap.empty<
          Pick<
            ResourceSchemaAnnotation,
            "provider" | "service" | "resource" | "operation"
          >,
          {
            readonly schema: ResourceSchemaAnnotation;
            readonly decoder: Schema.Decoder<Schema.Json>;
          }
        >(),
      );

      const requestContracts = yield* Ref.make(
        HashMap.empty<
          Pick<
            ResourceSchemaAnnotation,
            "provider" | "service" | "resource" | "operation"
          >,
          Schema.Decoder<Schema.Json>
        >(),
      );

      /**
       * The registerRequestSchema service method retains the resolved input
       * contract for a provider resource. Entity references use a different
       * declaration schema because their values do not exist until apply.
       */
      const registerRequestSchema = Effect.fn(
        "ResourceModel.registerRequestSchema",
      )(function* <Props>(
        schema: ResourceSchemaAnnotation,
        requestSchema: Schema.Schema<Props>,
      ) {
        const decoder: Schema.Decoder<Schema.Json> = Schema.toType(
          requestSchema,
        ).pipe(Schema.decodeTo(Schema.Json));

        yield* Ref.update(
          requestContracts,
          HashMap.set(
            Struct.pick(schema, [
              "provider",
              "service",
              "resource",
              "operation",
            ]),
            decoder,
          ),
        );

        const registered: ResourceSchemaAnnotation = schema;

        return registered;
      });

      /**
       * The validateResourceRequest service method checks completed properties
       * before a dependent mutation. A missing resolved input contract prevents
       * execution even when all entity references have supplied values.
       */
      const validateResourceRequest = Effect.fn(
        "ResourceModel.validateResourceRequest",
      )(function* (node: ResourceNode) {
        const contracts = yield* Ref.get(requestContracts);
        const decoder = yield* HashMap.get(
          contracts,
          Struct.pick(node.schema, [
            "provider",
            "service",
            "resource",
            "operation",
          ]),
        ).pipe(
          Effect.fromOption,
          Effect.mapError(
            () => new ResourceRequestSchemaMissing({ schema: node.schema }),
          ),
        );

        yield* Schema.decodeEffect(decoder)(node.props);

        const validated: ResourceNode = node;

        return validated;
      });

      /**
       * The entityFromNode service method gives provider declarations a typed
       * entity whose type must agree with their canonical schema annotation.
       * Its properties and eventual output values remain in the shared graph.
       */
      const entityFromNode = Effect.fn("ResourceModel.entityFromNode")(
        function* <Type extends ResourceType>(
          node: ResourceNode,
          resourceType: Schema.Schema<Type>,
        ) {
          const type = yield* Schema.decodeUnknownEffect(
            Schema.toType(resourceType),
          )(node.schema);
          const entity: ResourceEntity<Type> = new ResourceEntity({
            key: node.key,
            resourceType: type,
          });

          return entity;
        },
      );

      /**
       * The validateResourceReference service method rejects a reference whose
       * source key or resource type disagrees with the registered or applied
       * resource. A matching scalar identifier cannot authorize another type.
       */
      const validateResourceReference = Effect.fn(
        "ResourceModel.validateResourceReference",
      )(function* (reference: ResourceReferenceRecord, source: ResourceNode) {
        yield* Effect.fail(
          new ResourceReferenceSourceMismatch({
            expected: reference.source,
            actual: source.key,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Schema.toEquivalence(ResourceKeySchema)(
                reference.source,
                source.key,
              ) === false,
            ),
          ),
        );

        const actual: ResourceType = Struct.pick(source.schema, [
          "provider",
          "service",
          "resource",
        ]);

        yield* Effect.fail(
          new ResourceEntityTypeMismatch({
            source: source.key,
            expected: reference.resourceType,
            actual,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Schema.toEquivalence(ResourceTypeSchema)(
                reference.resourceType,
                actual,
              ) === false,
            ),
          ),
        );

        const validated: ResourceNode = source;

        return validated;
      });

      /**
       * The relationshipsFromProps service method retains each entity reference
       * at its destination path for persistence. Encoded references terminate
       * traversal so a source entity's own properties cannot become inputs of
       * its dependent resource.
       */
      const relationshipsFromProps = (props: Schema.Json) =>
        collectResourceProperties<ResourceRelationship>(
          props,
          (value, property) =>
            Option.liftPredicate(
              value,
              Schema.is(ResourceReferenceRecordSchema),
            ).pipe(Option.map((reference) => ({ property, reference }))),
        );

      /**
       * registerOutputsSchema retains a declaration's schema for provider
       * outputs read later in this runtime. Validation uses decoded values
       * and does not require services used only for transport decoding.
       */
      const registerOutputsSchema = Effect.fn(
        "ResourceModel.registerOutputsSchema",
      )(function* (
        schema: ResourceSchemaAnnotation,
        outputsSchema: Schema.Schema<unknown>,
      ) {
        const decoder: Schema.Decoder<Schema.Json> = Schema.toType(
          outputsSchema,
        ).pipe(Schema.decodeTo(Schema.Json));

        yield* Ref.update(
          outputContracts,
          HashMap.set(
            Struct.pick(schema, [
              "provider",
              "service",
              "resource",
              "operation",
            ]),
            { schema, decoder },
          ),
        );

        const registered: ResourceSchemaAnnotation = schema;

        return registered;
      });

      /**
       * validateResourceOutputs checks declared outputs and returns the full
       * provider JSON model for observations and persistence. The output schema
       * must be registered before this operation can succeed.
       */
      const validateResourceOutputs = Effect.fn(
        "ResourceModel.validateResourceOutputs",
      )(function* (schema: ResourceSchemaAnnotation, model: Schema.Json) {
        const contracts = yield* Ref.get(outputContracts);

        const contract = yield* Effect.fromOption(
          HashMap.get(
            contracts,
            Struct.pick(schema, [
              "provider",
              "service",
              "resource",
              "operation",
            ]),
          ),
        ).pipe(
          Effect.mapError(() => new ResourceOutputSchemaMissing({ schema })),
        );

        yield* Schema.decodeEffect(contract.decoder)(model);

        const outputs: Schema.Json = model;

        return outputs;
      });

      /**
       * nodeFromResource returns a validated JSON node from a typed declaration.
       * Provider metadata is required, and the output schema remains registered
       * in this model for later provider reads and output resolution. Invalid
       * inputs fail before a node is available for graph registration.
       * Omitted output values describe a declaration that awaits provider execution;
       * supplied values must satisfy the registered output contract.
       */
      const nodeFromResource = Effect.fn("ResourceModel.nodeFromResource")(
        function* <
          Props,
          Outputs,
          PropsSchema extends Schema.Schema<Props>,
          OutputsSchema extends Schema.Schema<Outputs>,
        >(input: {
          readonly key: ResourceKey;
          readonly retainOnDelete?: boolean | undefined;
          readonly lifecycle?: ResourceLifecycleOptions | undefined;
          readonly propsSchema: PropsSchema;
          readonly outputsSchema: OutputsSchema;
          readonly requestSchema?: Schema.Schema<Schema.Json> | undefined;
          readonly props: NoInfer<Props>;
          readonly outputs?: NoInfer<Outputs> | undefined;
        }) {
          const schema = yield* readResourceSchemaAnnotation(
            input.propsSchema,
          ).pipe(
            Effect.fromOption,
            Effect.mapError(
              () =>
                new ResourceSchemaAnnotationMissing({
                  logicalId: input.key.logicalId,
                }),
            ),
          );

          const resourceProps = yield* encodeJson(
            input.propsSchema,
            input.props,
          );

          const resourceOutputs: Schema.Json = yield* Option.match(
            Option.fromUndefinedOr(input.outputs),
            {
              onNone: () => Effect.succeed({}),
              onSome: (outputs) => encodeJson(input.outputsSchema, outputs),
            },
          );

          yield* registerOutputsSchema(schema, input.outputsSchema);

          yield* Effect.forEach(
            Option.toArray(Option.fromUndefinedOr(input.requestSchema)),
            (requestSchema) => registerRequestSchema(schema, requestSchema),
          );

          const relationships = relationshipsFromProps(resourceProps);
          const base = {
            key: input.key,
            schema,
            props: resourceProps,
            outputs: resourceOutputs,
          };
          const declaration = Option.match(
            Option.fromUndefinedOr(
              input.lifecycle ?? (yield* lifecycleOptions),
            ),
            {
              onNone: () => base,
              onSome: (lifecycle) => Struct.assign(base, { lifecycle }),
            },
          );
          const removal = Option.match(
            Option.fromUndefinedOr(input.retainOnDelete),
            {
              onNone: () => declaration,
              onSome: (retainOnDelete) =>
                Struct.assign(declaration, { retainOnDelete }),
            },
          );
          const resourceNode: ResourceNode = yield* Schema.decodeEffect(
            ResourceNodeSchema,
          )(
            Match.value(Arr.isReadonlyArrayNonEmpty(relationships)).pipe(
              Match.when(true, () => Struct.assign(removal, { relationships })),
              Match.orElse(() => removal),
            ),
          );

          return resourceNode;
        },
      );

      /**
       * The withOutputs service method returns a node with validated provider
       * outputs for persistence and dependent resources. Invalid outputs fail
       * before a node with those outputs can be returned.
       */
      const withOutputs = Effect.fn("ResourceModel.withOutputs")(function* (
        node: ResourceNode,
        outputs: Schema.Json,
      ) {
        const validated = yield* validateResourceOutputs(node.schema, outputs);

        const updated: ResourceNode = yield* Schema.decodeEffect(
          ResourceNodeSchema,
        )({ ...node, outputs: validated });

        return updated;
      });

      /**
       * The decodeProps service method returns typed declared properties through
       * the supplied domain schema. A resource policy receives a schema failure when saved or
       * resolved properties do not satisfy its operation's contract.
       */
      const decodeProps = Effect.fn("ResourceModel.decodeProps")(function* <
        Props,
      >(node: ResourceNode, schema: Schema.Schema<Props>) {
        const props: Props = yield* decodeJson(schema, node.props);

        return props;
      });

      /**
       * decodeOutputs returns the complete output document decoded through the
       * caller's schema, which may permit absent fields. decodeOutput and
       * resolveOutput require a particular output value to be present.
       */
      const decodeOutputs = Effect.fn("ResourceModel.decodeOutputs")(function* <
        Outputs,
      >(node: ResourceNode, schema: Schema.Schema<Outputs>) {
        const outputs: Outputs = yield* decodeJson(schema, node.outputs);

        return outputs;
      });

      /**
       * decodeOutput returns one output validated against the registered
       * provider model and the caller's field schema. An absent field fails
       * with ResourceOutputResolutionMissing; a value rejected by
       * either schema fails with SchemaError.
       */
      const decodeOutput = Effect.fn("ResourceModel.decodeOutput")(function* <
        S extends Schema.Constraint,
      >(node: ResourceNode, property: string, schema: S) {
        const outputs = yield* Schema.decodeUnknownEffect(
          Schema.Record(Schema.String, Schema.Json),
        )(node.outputs);

        const value = yield* Record.get(outputs, property).pipe(
          Effect.fromOption,
          Effect.mapError(
            () =>
              new ResourceOutputResolutionMissing({
                property,
                sourceLogicalId: node.key.logicalId,
              }),
          ),
        );

        yield* validateResourceOutputs(node.schema, node.outputs);

        const output: S["Type"] = yield* Schema.decodeEffect(schema)(value);

        return output;
      });

      /**
       * The readAppliedOutput service method projects an available value from
       * materialized lifecycle state without I/O. Both the complete provider
       * outputs and selected property must satisfy their canonical schemas.
       * Missing contracts or values throw the same domain failures as execution.
       */
      const readAppliedOutput = <S extends Schema.Constraint>(
        node: ResourceNode,
        property: string,
        schema: S,
      ) => {
        const contract = Option.getOrThrowWith(
          HashMap.get(
            Ref.getUnsafe(outputContracts),
            Struct.pick(node.schema, [
              "provider",
              "service",
              "resource",
              "operation",
            ]),
          ),
          () => new ResourceOutputSchemaMissing({ schema: node.schema }),
        );
        Schema.decodeSync(contract.decoder)(node.outputs);
        const outputs = Schema.decodeUnknownSync(
          Schema.Record(Schema.String, Schema.Json),
        )(node.outputs);
        const selected = Option.getOrThrowWith(
          Record.get(outputs, property),
          () =>
            new ResourceOutputResolutionMissing({
              property,
              sourceLogicalId: node.key.logicalId,
            }),
        );
        const value: S["Type"] = Schema.decodeSync(Schema.toType(schema))(
          selected,
        );
        return value;
      };

      /**
       * withObservedOutputs accepts a provider read only when its declared
       * identity matches the saved resource. The current registered contract
       * also supplies identity rules for records saved before those annotations
       * existed. A rejected observation leaves persistence to retain prior state.
       */
      const withObservedOutputs = Effect.fn(
        "ResourceModel.withObservedOutputs",
      )(function* (node: ResourceNode, outputs: Schema.Json) {
        const contracts = yield* Ref.get(outputContracts);
        const contract = yield* Effect.fromOption(
          HashMap.get(
            contracts,
            Struct.pick(node.schema, [
              "provider",
              "service",
              "resource",
              "operation",
            ]),
          ),
        ).pipe(
          Effect.mapError(
            () => new ResourceOutputSchemaMissing({ schema: node.schema }),
          ),
        );

        const observed = yield* withOutputs(node, outputs);
        const identifiers = contract.schema.primaryIdentifier ?? [];

        yield* validateResourceOutputs(node.schema, node.outputs).pipe(
          Effect.when(Effect.succeed(identifiers.length > 0)),
        );

        yield* Effect.forEach(identifiers, (path) =>
          Effect.gen(function* () {
            const segments = Arr.map(
              Arr.drop(Str.split(path, "/"), 2),
              JsonPointer.unescapeToken,
            );
            const property = Arr.join(segments, "/");
            const expected = yield* selectResourceOutput(
              node.key.logicalId,
              node.outputs,
              segments,
            );
            const actual = yield* selectResourceOutput(
              node.key.logicalId,
              observed.outputs,
              segments,
            );

            yield* Effect.fail(
              new ResourceIdentityMismatch({
                logicalId: node.key.logicalId,
                property,
                expected,
                actual,
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(JsonPatch.get(expected, actual).length > 0),
              ),
            );
          }),
        );

        const updated: ResourceNode = observed;

        return updated;
      });

      /**
       * decodeJson validates a stored JSON value against a schema's decoded
       * type. Transport-only transformations and their required services do not
       * participate when the method reads an already decoded resource value.
       */
      const decodeJson = Effect.fn("ResourceModel.decodeJson")(function* <
        Resource,
      >(schema: Schema.Schema<Resource>, encoded: Schema.Json) {
        const decoded: Resource = yield* Schema.decodeEffect(
          Schema.toCodecJson(Schema.toType(schema)),
        )(encoded);

        return decoded;
      });

      /**
       * encodeJson validates a decoded domain value and converts it to JSON for
       * graph storage. Values incompatible with either the domain schema or
       * JSON fail before the method adds them to the resource node.
       */
      const encodeJson = Effect.fn("ResourceModel.encodeJson")(function* <
        Resource,
      >(schema: Schema.Schema<Resource>, value: NoInfer<Resource>) {
        const json: Schema.Json = yield* Schema.encodeEffect(
          Schema.toCodecJson(Schema.toType(schema)),
        )(value);

        return json;
      });

      /**
       * propsEqual compares declared JSON properties for mutation selection.
       * Provider outputs and other node metadata do not make otherwise equal
       * desired properties count as an update.
       */
      const propsEqual = (left: ResourceNode, right: ResourceNode) => {
        const equal: boolean = Predicate.and(
          (node: ResourceNode) =>
            Schema.toEquivalence(Schema.Json)(left.props, node.props),
          (node) =>
            Schema.toEquivalence(Schema.Array(ResourceRelationshipSchema))(
              left.relationships ?? [],
              node.relationships ?? [],
            ),
        )(right);

        return equal;
      };

      const resourceLabel = (node: ResourceNode) => {
        const label: string = `${node.schema.provider}:${node.schema.service}:${node.schema.resource}/${node.key.logicalId}`;

        return label;
      };

      const actionString = (action: PlanAction) => {
        const description: string = `${action._tag} ${resourceLabel(action.node)}`;

        return description;
      };

      return {
        registerRequestSchema,
        validateResourceRequest,
        entityFromNode,
        validateResourceReference,
        relationshipsFromProps,
        registerOutputsSchema,
        validateResourceOutputs,
        nodeFromResource,
        withOutputs,
        withObservedOutputs,
        decodeProps,
        decodeOutputs,
        decodeOutput,
        readAppliedOutput,
        decodeJson,
        encodeJson,
        propsEqual,
        resourceLabel,
        actionString,
      };
    }),
  },
) {}

/**
 * Declaration and provider execution reuse this Layer so output schemas
 * registered at declaration time remain available during execution.
 */
export const resourceModelLayer = Layer.effect(
  ResourceModel,
  ResourceModel.make,
);
