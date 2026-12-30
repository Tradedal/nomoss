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

const DataReadCacheConfiguration = Schema.Struct({
  SizingMode: Schema.optionalKey(Schema.String),
  SizeGiB: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DataReadCacheConfiguration" });

const MetadataConfiguration = Schema.Struct({
  Mode: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "MetadataConfiguration" });

const LustreConfiguration = Schema.Struct({
  DriveCacheType: Schema.optionalKey(Schema.String),
  AutoImportPolicy: Schema.optionalKey(Schema.String),
  EfaEnabled: Schema.optionalKey(Schema.Boolean),
  ImportedFileChunkSize: Schema.optionalKey(Schema.Int),
  DeploymentType: Schema.optionalKey(Schema.String),
  ThroughputCapacity: Schema.optionalKey(Schema.Int),
  DataCompressionType: Schema.optionalKey(Schema.String),
  DataReadCacheConfiguration: Schema.optionalKey(DataReadCacheConfiguration),
  ImportPath: Schema.optionalKey(Schema.String),
  WeeklyMaintenanceStartTime: Schema.optionalKey(Schema.String),
  MetadataConfiguration: Schema.optionalKey(MetadataConfiguration),
  DailyAutomaticBackupStartTime: Schema.optionalKey(Schema.String),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  ExportPath: Schema.optionalKey(Schema.String),
  PerUnitStorageThroughput: Schema.optionalKey(Schema.Int),
  AutomaticBackupRetentionDays: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "LustreConfiguration" });

const DiskIopsConfiguration = Schema.Struct({
  Mode: Schema.optionalKey(Schema.String),
  Iops: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "DiskIopsConfiguration" });

const OntapConfiguration = Schema.Struct({
  HAPairs: Schema.optionalKey(Schema.Int),
  FsxAdminPassword: Schema.optionalKey(Schema.String),
  ThroughputCapacityPerHAPair: Schema.optionalKey(Schema.Int),
  DeploymentType: Schema.String,
  ThroughputCapacity: Schema.optionalKey(Schema.Int),
  EndpointIpAddressRange: Schema.optionalKey(Schema.String),
  RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
  WeeklyMaintenanceStartTime: Schema.optionalKey(Schema.String),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  DailyAutomaticBackupStartTime: Schema.optionalKey(Schema.String),
  AutomaticBackupRetentionDays: Schema.optionalKey(Schema.Int),
  EndpointIpv6AddressRange: Schema.optionalKey(Schema.String),
  PreferredSubnetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OntapConfiguration" });

const SelfManagedActiveDirectoryConfiguration = Schema.Struct({
  FileSystemAdministratorsGroup: Schema.optionalKey(Schema.String),
  UserName: Schema.optionalKey(Schema.String),
  DomainName: Schema.optionalKey(Schema.String),
  OrganizationalUnitDistinguishedName: Schema.optionalKey(Schema.String),
  DomainJoinServiceAccountSecret: Schema.optionalKey(Schema.String),
  DnsIps: Schema.optionalKey(Schema.Array(Schema.String)),
  Password: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SelfManagedActiveDirectoryConfiguration" });

const AuditLogConfiguration = Schema.Struct({
  FileAccessAuditLogLevel: Schema.String,
  FileShareAccessAuditLogLevel: Schema.String,
  AuditLogDestination: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AuditLogConfiguration" });

const FsrmConfiguration = Schema.Struct({
  FsrmServiceEnabled: Schema.Boolean,
  EventLogDestination: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FsrmConfiguration" });

const WindowsConfiguration = Schema.Struct({
  SelfManagedActiveDirectoryConfiguration: Schema.optionalKey(
    SelfManagedActiveDirectoryConfiguration,
  ),
  AuditLogConfiguration: Schema.optionalKey(AuditLogConfiguration),
  ActiveDirectoryId: Schema.optionalKey(Schema.String),
  DeploymentType: Schema.optionalKey(Schema.String),
  Aliases: Schema.optionalKey(Schema.Array(Schema.String)),
  ThroughputCapacity: Schema.Int,
  WeeklyMaintenanceStartTime: Schema.optionalKey(Schema.String),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  DailyAutomaticBackupStartTime: Schema.optionalKey(Schema.String),
  AutomaticBackupRetentionDays: Schema.optionalKey(Schema.Int),
  FsrmConfiguration: Schema.optionalKey(FsrmConfiguration),
  PreferredSubnetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WindowsConfiguration" });

const ClientConfigurations = Schema.Struct({
  Clients: Schema.optionalKey(Schema.String),
  Options: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ClientConfigurations" });

const NfsExports = Schema.Struct({
  ClientConfigurations: Schema.optionalKey(Schema.Array(ClientConfigurations)),
}).annotate({ identifier: "NfsExports" });

const UserAndGroupQuotas = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Int),
  StorageCapacityQuotaGiB: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "UserAndGroupQuotas" });

const RootVolumeConfiguration = Schema.Struct({
  ReadOnly: Schema.optionalKey(Schema.Boolean),
  DataCompressionType: Schema.optionalKey(Schema.String),
  NfsExports: Schema.optionalKey(Schema.Array(NfsExports)),
  CopyTagsToSnapshots: Schema.optionalKey(Schema.Boolean),
  RecordSizeKiB: Schema.optionalKey(Schema.Int),
  UserAndGroupQuotas: Schema.optionalKey(Schema.Array(UserAndGroupQuotas)),
}).annotate({ identifier: "RootVolumeConfiguration" });

const ReadCacheConfiguration = Schema.Struct({
  SizingMode: Schema.optionalKey(Schema.String),
  SizeGiB: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ReadCacheConfiguration" });

const OpenZFSConfiguration = Schema.Struct({
  Options: Schema.optionalKey(Schema.Array(Schema.String)),
  CopyTagsToVolumes: Schema.optionalKey(Schema.Boolean),
  DeploymentType: Schema.String,
  ThroughputCapacity: Schema.optionalKey(Schema.Int),
  RootVolumeConfiguration: Schema.optionalKey(RootVolumeConfiguration),
  EndpointIpAddressRange: Schema.optionalKey(Schema.String),
  ReadCacheConfiguration: Schema.optionalKey(ReadCacheConfiguration),
  RouteTableIds: Schema.optionalKey(Schema.Array(Schema.String)),
  WeeklyMaintenanceStartTime: Schema.optionalKey(Schema.String),
  DiskIopsConfiguration: Schema.optionalKey(DiskIopsConfiguration),
  DailyAutomaticBackupStartTime: Schema.optionalKey(Schema.String),
  CopyTagsToBackups: Schema.optionalKey(Schema.Boolean),
  AutomaticBackupRetentionDays: Schema.optionalKey(Schema.Int),
  EndpointIpv6AddressRange: Schema.optionalKey(Schema.String),
  PreferredSubnetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OpenZFSConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  StorageType: Schema.optionalKey(Schema.String),
  KmsKeyId: Schema.optionalKey(Schema.String),
  StorageCapacity: Schema.optionalKey(Schema.Int),
  LustreConfiguration: Schema.optionalKey(LustreConfiguration),
  BackupId: Schema.optionalKey(Schema.String),
  OntapConfiguration: Schema.optionalKey(OntapConfiguration),
  SubnetIds: Schema.Array(Schema.String),
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  WindowsConfiguration: Schema.optionalKey(WindowsConfiguration),
  FileSystemTypeVersion: Schema.optionalKey(Schema.String),
  OpenZFSConfiguration: Schema.optionalKey(OpenZFSConfiguration),
  NetworkType: Schema.optionalKey(Schema.String),
  FileSystemType: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSFileSystemProps = typeof AWSFileSystemPropsSchema.Type;

export const AWSFileSystemResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "fsx",
  resource: "filesystem",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["KmsKeyId"],
      ["SecurityGroupIds"],
      ["FileSystemType"],
      ["SubnetIds"],
      ["BackupId"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSFileSystemPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFileSystemResourceSchema,
);

export type AWSFileSystemOutputs = typeof AWSFileSystemOutputsSchema.Type;

export const AWSFileSystemOutputsSchema = Schema.Struct({
  ResourceARN: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  LustreMountName: Schema.optionalKey(Schema.String),
  RootVolumeId: Schema.optionalKey(Schema.String),
  DNSName: Schema.optionalKey(Schema.String),
});

export type AWSFileSystemRequest = typeof AWSFileSystemRequestSchema.Type;

export const AWSFileSystemRequestSchema = ResourceInputProperties;

/**
 * The AWSFileSystemResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFileSystemResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("filesystem"),
});

/**
 * The AWSFileSystemResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFileSystemResource<
  Props = AWSFileSystemProps,
> extends ResourceDeclaration<
  typeof AWSFileSystemResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceARN() {
    return this.readOutput(
      "ResourceARN",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.ResourceARN),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.Id),
    );
  }
  /**
   * The LustreMountName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LustreMountName() {
    return this.readOutput(
      "LustreMountName",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.LustreMountName),
    );
  }
  /**
   * The RootVolumeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RootVolumeId() {
    return this.readOutput(
      "RootVolumeId",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.RootVolumeId),
    );
  }
  /**
   * The DNSName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DNSName() {
    return this.readOutput(
      "DNSName",
      Schema.requiredKey(AWSFileSystemOutputsSchema.fields.DNSName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFileSystemOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFileSystemOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFileSystemDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFileSystemDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFileSystemResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFileSystemResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFileSystemResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFileSystemResource(fields);
}

/**
 * The AWSFileSystem function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFileSystem = Effect.fn("AWSFileSystem")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFileSystemProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFileSystemPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFileSystemResourceTypeSchema,
    {
      propsSchema: AWSFileSystemPropsSchema,
      requestSchema: AWSFileSystemRequestSchema,
      outputsSchema: AWSFileSystemOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFileSystemResource = createAWSFileSystemDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
