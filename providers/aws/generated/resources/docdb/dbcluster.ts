// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ServerlessV2ScalingConfiguration = Schema.Struct({
  MinCapacity: Schema.Finite,
  MaxCapacity: Schema.Finite,
}).annotate({ identifier: "ServerlessV2ScalingConfiguration" });

const ResourceInputProperties = Schema.Struct({
  StorageEncrypted: Schema.optionalKey(Schema.Boolean),
  RestoreToTime: Schema.optionalKey(Schema.String),
  SnapshotIdentifier: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
  DBClusterIdentifier: Schema.optionalKey(Schema.String),
  PreferredBackupWindow: Schema.optionalKey(Schema.String),
  RotateMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  NetworkType: Schema.optionalKey(Schema.String),
  CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
  GlobalClusterIdentifier: Schema.optionalKey(Schema.String),
  RestoreType: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  EngineVersion: Schema.optionalKey(Schema.String),
  StorageType: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  ServerlessV2ScalingConfiguration: Schema.optionalKey(
    ServerlessV2ScalingConfiguration,
  ),
  PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
  MasterUserSecretKmsKeyId: Schema.optionalKey(Schema.String),
  DBSubnetGroupName: Schema.optionalKey(Schema.String),
  DeletionProtection: Schema.optionalKey(Schema.Boolean),
  UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
  ManageMasterUserPassword: Schema.optionalKey(Schema.Boolean),
  MasterUserPassword: Schema.optionalKey(Schema.String),
  SourceDBClusterIdentifier: Schema.optionalKey(Schema.String),
  MasterUsername: Schema.optionalKey(Schema.String),
  DBClusterParameterGroupName: Schema.optionalKey(Schema.String),
  BackupRetentionPeriod: Schema.optionalKey(Schema.Int),
  EnableCloudwatchLogsExports: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type AWSDBClusterProps = typeof AWSDBClusterPropsSchema.Type;

export const AWSDBClusterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "docdb",
  resource: "dbcluster",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["SnapshotIdentifier"],
      ["KmsKeyId"],
      ["MasterUsername"],
      ["SourceDBClusterIdentifier"],
      ["DBClusterIdentifier"],
      ["AvailabilityZones"],
      ["DBSubnetGroupName"],
      ["StorageEncrypted"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSDBClusterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDBClusterResourceSchema,
);

export type AWSDBClusterOutputs = typeof AWSDBClusterOutputsSchema.Type;

export const AWSDBClusterOutputsSchema = Schema.Struct({
  ReadEndpoint: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
  ClusterResourceId: Schema.optionalKey(Schema.String),
});

export type AWSDBClusterRequest = typeof AWSDBClusterRequestSchema.Type;

export const AWSDBClusterRequestSchema = ResourceInputProperties;

/**
 * The AWSDBClusterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBClusterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("docdb"),
  resource: Schema.tag("dbcluster"),
});

/**
 * The AWSDBClusterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBClusterResource<
  Props = AWSDBClusterProps,
> extends ResourceDeclaration<
  typeof AWSDBClusterResourceTypeSchema.Type,
  Props
> {
  /**
   * The ReadEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReadEndpoint() {
    return this.readOutput(
      "ReadEndpoint",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.ReadEndpoint),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.Id),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The ClusterResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterResourceId() {
    return this.readOutput(
      "ClusterResourceId",
      Schema.requiredKey(AWSDBClusterOutputsSchema.fields.ClusterResourceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBClusterOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDBClusterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBClusterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBClusterDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBClusterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBClusterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBClusterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBClusterResource(fields);
}

/**
 * The AWSDBCluster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBCluster = Effect.fn("AWSDBCluster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBClusterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBClusterPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBClusterResourceTypeSchema,
    {
      propsSchema: AWSDBClusterPropsSchema,
      requestSchema: AWSDBClusterRequestSchema,
      outputsSchema: AWSDBClusterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBClusterResource = createAWSDBClusterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
