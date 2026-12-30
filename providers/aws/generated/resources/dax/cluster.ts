// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const SSESpecification = Schema.Struct({
  SSEEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SSESpecification" });

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

export type AWSClusterProps = typeof AWSClusterPropsSchema.Type;

export const AWSClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "dax",
  resource: "cluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["IAMRoleARN"],
      ["SSESpecification"],
      ["ClusterEndpointEncryptionType"],
      ["NetworkType"],
      ["ClusterName"],
      ["NodeType"],
      ["SubnetGroupName"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSClusterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SSESpecification: Schema.optionalKey(SSESpecification),
    Description: Schema.optionalKey(Schema.String),
    ReplicationFactor: Schema.Int,
    ParameterGroupName: Schema.optionalKey(Schema.String),
    AvailabilityZones: Schema.optionalKey(ResourceInputItems),
    IAMRoleARN: Schema.String,
    SubnetGroupName: Schema.optionalKey(Schema.String),
    PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
    ClusterEndpointEncryptionType: Schema.optionalKey(Schema.String),
    NotificationTopicARN: Schema.optionalKey(Schema.String),
    SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
    NetworkType: Schema.optionalKey(Schema.String),
    NodeType: Schema.String,
    ClusterName: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSClusterResourceSchema,
);

export type AWSClusterOutputs = typeof AWSClusterOutputsSchema.Type;

export const AWSClusterOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ClusterDiscoveryEndpoint: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  ClusterDiscoveryEndpointURL: Schema.optionalKey(Schema.String),
});

export type AWSClusterRequest = typeof AWSClusterRequestSchema.Type;

export const AWSClusterRequestSchema = Schema.Struct({
  SSESpecification: Schema.optionalKey(SSESpecification),
  Description: Schema.optionalKey(Schema.String),
  ReplicationFactor: Schema.Int,
  ParameterGroupName: Schema.optionalKey(Schema.String),
  AvailabilityZones: Schema.optionalKey(ResourceInputItems),
  IAMRoleARN: Schema.String,
  SubnetGroupName: Schema.optionalKey(Schema.String),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  ClusterEndpointEncryptionType: Schema.optionalKey(Schema.String),
  NotificationTopicARN: Schema.optionalKey(Schema.String),
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
  NetworkType: Schema.optionalKey(Schema.String),
  NodeType: Schema.String,
  ClusterName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dax"),
  resource: Schema.tag("cluster"),
});

/**
 * The AWSClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClusterResource<
  Props = AWSClusterProps,
> extends ResourceDeclaration<typeof AWSClusterResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The ClusterDiscoveryEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterDiscoveryEndpoint() {
    return this.readOutput(
      "ClusterDiscoveryEndpoint",
      Schema.requiredKey(
        AWSClusterOutputsSchema.fields.ClusterDiscoveryEndpoint,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSClusterOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ClusterDiscoveryEndpointURL getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterDiscoveryEndpointURL() {
    return this.readOutput(
      "ClusterDiscoveryEndpointURL",
      Schema.requiredKey(
        AWSClusterOutputsSchema.fields.ClusterDiscoveryEndpointURL,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClusterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClusterResource(fields);
}

/**
 * The AWSCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCluster = Effect.fn("AWSCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClusterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClusterResourceTypeSchema,
    {
      propsSchema: AWSClusterPropsSchema,
      requestSchema: AWSClusterRequestSchema,
      outputsSchema: AWSClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClusterResource = createAWSClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
