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

const ClientConfigurations = Schema.Struct({
  Clients: Schema.String,
  Options: Schema.Array(Schema.String),
}).annotate({ identifier: "ClientConfigurations" });

const NfsExports = Schema.Struct({
  ClientConfigurations: Schema.Array(ClientConfigurations),
}).annotate({ identifier: "NfsExports" });

const OriginSnapshot = Schema.Struct({
  SnapshotARN: Schema.String,
  CopyStrategy: Schema.String,
}).annotate({ identifier: "OriginSnapshot" });

const UserAndGroupQuotas = Schema.Struct({
  Type: Schema.String,
  Id: Schema.Int,
  StorageCapacityQuotaGiB: Schema.Int,
}).annotate({ identifier: "UserAndGroupQuotas" });

const OpenZFSConfiguration = Schema.Struct({
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  Options: Schema.optionalKey(Schema.Array(Schema.String)),
  DataCompressionType: Schema.optionalKey(Schema.String),
  NfsExports: Schema.optionalKey(Schema.Array(NfsExports)),
  StorageCapacityQuotaGiB: Schema.optionalKey(Schema.Int),
  CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
  ParentVolumeId: Schema.String,
  StorageCapacityReservationGiB: Schema.optionalKey(Schema.Int),
  RecordSizeKiB: Schema.optionalKey(Schema.Int),
  OriginSnapshot: Schema.optionalKey(OriginSnapshot),
  UserAndGroupQuotas: Schema.optionalKey(Schema.Array(UserAndGroupQuotas)),
}).annotate({ identifier: "OpenZFSConfiguration" });

const TieringPolicy = Schema.Struct({
  CoolingPeriod: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TieringPolicy" });

const AutocommitPeriod = Schema.Struct({
  Value: Schema.optionalKey(Schema.Int),
  Type: Schema.String,
}).annotate({ identifier: "AutocommitPeriod" });

const RetentionPeriod = Schema.Struct({
  Value: Schema.optionalKey(Schema.Int),
  Type: Schema.String,
}).annotate({ identifier: "RetentionPeriod" });

const SnaplockRetentionPeriod = Schema.Struct({
  MinimumRetention: RetentionPeriod,
  DefaultRetention: RetentionPeriod,
  MaximumRetention: RetentionPeriod,
}).annotate({ identifier: "SnaplockRetentionPeriod" });

const SnaplockConfiguration = Schema.Struct({
  AuditLogVolume: Schema.optionalKey(Schema.String),
  VolumeAppendModeEnabled: Schema.optionalKey(Schema.String),
  AutocommitPeriod: Schema.optionalKey(AutocommitPeriod),
  RetentionPeriod: Schema.optionalKey(SnaplockRetentionPeriod),
  PrivilegedDelete: Schema.optionalKey(Schema.String),
  SnaplockType: Schema.String,
}).annotate({ identifier: "SnaplockConfiguration" });

const AggregateConfiguration = Schema.Struct({
  Aggregates: Schema.optionalKey(Schema.Array(Schema.String)),
  ConstituentsPerAggregate: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "AggregateConfiguration" });

const OntapConfiguration = Schema.Struct({
  JunctionPath: Schema.optionalKey(Schema.String),
  StorageVirtualMachineId: Schema.String,
  TieringPolicy: Schema.optionalKey(TieringPolicy),
  SizeInMegabytes: Schema.optionalKey(Schema.String),
  VolumeStyle: Schema.optionalKey(Schema.String),
  SizeInBytes: Schema.optionalKey(Schema.String),
  SecurityStyle: Schema.optionalKey(Schema.String),
  SnaplockConfiguration: Schema.optionalKey(SnaplockConfiguration),
  AggregateConfiguration: Schema.optionalKey(AggregateConfiguration),
  SnapshotPolicy: Schema.optionalKey(Schema.String),
  StorageEfficiencyEnabled: Schema.optionalKey(Schema.String),
  CopyTagsToBackups: Schema.optionalKey(Schema.String),
  OntapVolumeType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OntapConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  OpenZFSConfiguration: Schema.optionalKey(OpenZFSConfiguration),
  VolumeType: Schema.optionalKey(Schema.String),
  BackupId: Schema.optionalKey(Schema.String),
  OntapConfiguration: Schema.optionalKey(OntapConfiguration),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Name: Schema.String,
});

export type AWSVolumeProps = typeof AWSVolumePropsSchema.Type;

export const AWSVolumeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "fsx",
  resource: "volume",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["BackupId"], ["VolumeType"]],
  },
  primaryIdentifier: ["/properties/VolumeId"],
});

export const AWSVolumePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVolumeResourceSchema,
);

export type AWSVolumeOutputs = typeof AWSVolumeOutputsSchema.Type;

export const AWSVolumeOutputsSchema = Schema.Struct({
  ResourceARN: Schema.optionalKey(Schema.String),
  VolumeId: Schema.optionalKey(Schema.String),
  UUID: Schema.optionalKey(Schema.String),
});

export type AWSVolumeRequest = typeof AWSVolumeRequestSchema.Type;

export const AWSVolumeRequestSchema = ResourceInputProperties;

/**
 * The AWSVolumeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVolumeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("volume"),
});

/**
 * The AWSVolumeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVolumeResource<
  Props = AWSVolumeProps,
> extends ResourceDeclaration<typeof AWSVolumeResourceTypeSchema.Type, Props> {
  /**
   * The ResourceARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceARN() {
    return this.readOutput(
      "ResourceARN",
      Schema.requiredKey(AWSVolumeOutputsSchema.fields.ResourceARN),
    );
  }
  /**
   * The VolumeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VolumeId() {
    return this.readOutput(
      "VolumeId",
      Schema.requiredKey(AWSVolumeOutputsSchema.fields.VolumeId),
    );
  }
  /**
   * The UUID getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UUID() {
    return this.readOutput(
      "UUID",
      Schema.requiredKey(AWSVolumeOutputsSchema.fields.UUID),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVolumeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSVolumeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVolumeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVolumeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSVolumeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVolumeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVolumeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVolumeResource(fields);
}

/**
 * The AWSVolume function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVolume = Effect.fn("AWSVolume")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVolumeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSVolumePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVolumeResourceTypeSchema,
    {
      propsSchema: AWSVolumePropsSchema,
      requestSchema: AWSVolumeRequestSchema,
      outputsSchema: AWSVolumeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVolumeResource = createAWSVolumeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
