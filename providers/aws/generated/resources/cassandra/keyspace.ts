// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2,}-[a-z]+-[0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_]{1,47}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const RegionList = Schema.Array(Schema.String.check(resourcePattern_1)).check(
  Schema.isMinLength(2),
  Schema.isMaxLength(20),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "RegionList",
  }),
);

const ReplicationSpecification = Schema.Struct({
  ReplicationStrategy: Schema.optionalKey(
    Schema.Literals(["SINGLE_REGION", "MULTI_REGION"]),
  ),
  RegionList: Schema.optionalKey(RegionList),
})
  .check(
    Schema.makeFilter(
      (input: object) =>
        !Object.hasOwn(input, "RegionList") ||
        Object.hasOwn(input, "ReplicationStrategy"),
    ),
  )
  .annotate({ identifier: "ReplicationSpecification" });

const ResourceInputProperties = Schema.Struct({
  KeyspaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name for Cassandra keyspace",
    }).check(resourcePattern_2),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  ReplicationSpecification: Schema.optionalKey(ReplicationSpecification),
  ClientSideTimestampsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether client-side timestamps are enabled (true) or disabled (false) for all tables in the keyspace. To add a Region to a single-Region keyspace with at least one table, the value must be set to true. After you enabled client-side timestamps for a table, you can’t disable it again.",
    }),
  ),
});

export type AWSKeyspaceProps = typeof AWSKeyspacePropsSchema.Type;

export const AWSKeyspaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cassandra",
  resource: "keyspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KeyspaceName"]],
  },
  primaryIdentifier: ["/properties/KeyspaceName"],
});

export const AWSKeyspacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKeyspaceResourceSchema,
);

export type AWSKeyspaceOutputs = typeof AWSKeyspaceOutputsSchema.Type;

export const AWSKeyspaceOutputsSchema = Schema.Struct({
  KeyspaceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Name for Cassandra keyspace",
    }).check(resourcePattern_2),
  ),
});

export type AWSKeyspaceRequest = typeof AWSKeyspaceRequestSchema.Type;

export const AWSKeyspaceRequestSchema = ResourceInputProperties;

/**
 * The AWSKeyspaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeyspaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cassandra"),
  resource: Schema.tag("keyspace"),
});

/**
 * The AWSKeyspaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeyspaceResource<
  Props = AWSKeyspaceProps,
> extends ResourceDeclaration<
  typeof AWSKeyspaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The KeyspaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyspaceName() {
    return this.readOutput(
      "KeyspaceName",
      Schema.requiredKey(AWSKeyspaceOutputsSchema.fields.KeyspaceName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeyspaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSKeyspaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeyspaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeyspaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKeyspaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeyspaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeyspaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeyspaceResource(fields);
}

/**
 * The AWSKeyspace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKeyspace = Effect.fn("AWSKeyspace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSKeyspaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSKeyspacePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSKeyspaceResourceTypeSchema,
    {
      propsSchema: AWSKeyspacePropsSchema,
      requestSchema: AWSKeyspaceRequestSchema,
      outputsSchema: AWSKeyspaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSKeyspaceResource = createAWSKeyspaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
