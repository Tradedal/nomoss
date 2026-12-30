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

const SybaseSettings = Schema.Struct({
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SybaseSettings" });

const RedisSettings = Schema.Struct({
  SslSecurityProtocol: Schema.optionalKey(Schema.String),
  AuthUserName: Schema.optionalKey(Schema.String),
  ServerName: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Finite),
  SslCaCertificateArn: Schema.optionalKey(Schema.String),
  AuthPassword: Schema.optionalKey(Schema.String),
  AuthType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RedisSettings" });

const OracleSettings = Schema.Struct({
  AsmPassword: Schema.optionalKey(Schema.String),
  DirectPathParallelLoad: Schema.optionalKey(Schema.Boolean),
  AdditionalArchivedLogDestId: Schema.optionalKey(Schema.Int),
  SpatialDataOptionToGeoJsonFunctionName: Schema.optionalKey(Schema.String),
  ReplacePathPrefix: Schema.optionalKey(Schema.Boolean),
  FailTasksOnLobTruncation: Schema.optionalKey(Schema.Boolean),
  AsmServer: Schema.optionalKey(Schema.String),
  SecretsManagerOracleAsmAccessRoleArn: Schema.optionalKey(Schema.String),
  OraclePathPrefix: Schema.optionalKey(Schema.String),
  ReadAheadBlocks: Schema.optionalKey(Schema.Int),
  StandbyDelayTime: Schema.optionalKey(Schema.Int),
  AllowSelectNestedTables: Schema.optionalKey(Schema.Boolean),
  AddSupplementalLogging: Schema.optionalKey(Schema.Boolean),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  UseBFile: Schema.optionalKey(Schema.Boolean),
  EnableHomogenousTablespace: Schema.optionalKey(Schema.Boolean),
  AsmUser: Schema.optionalKey(Schema.String),
  UseDirectPathFullLoad: Schema.optionalKey(Schema.Boolean),
  SecurityDbEncryption: Schema.optionalKey(Schema.String),
  ParallelAsmReadThreads: Schema.optionalKey(Schema.Int),
  ArchivedLogDestId: Schema.optionalKey(Schema.Int),
  UsePathPrefix: Schema.optionalKey(Schema.String),
  UseLogminerReader: Schema.optionalKey(Schema.Boolean),
  SecurityDbEncryptionName: Schema.optionalKey(Schema.String),
  DirectPathNoLog: Schema.optionalKey(Schema.Boolean),
  SecretsManagerOracleAsmSecretId: Schema.optionalKey(Schema.String),
  CharLengthSemantics: Schema.optionalKey(Schema.String),
  NumberDatatypeScale: Schema.optionalKey(Schema.Int),
  ReadTableSpaceName: Schema.optionalKey(Schema.Boolean),
  AccessAlternateDirectly: Schema.optionalKey(Schema.Boolean),
  UseAlternateFolderForOnline: Schema.optionalKey(Schema.Boolean),
  ArchivedLogsOnly: Schema.optionalKey(Schema.Boolean),
  ExtraArchivedLogDestIds: Schema.optionalKey(Schema.Array(Schema.Int)),
  RetryInterval: Schema.optionalKey(Schema.Int),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OracleSettings" });

const KafkaSettings = Schema.Struct({
  Broker: Schema.optionalKey(Schema.String),
  SaslPassword: Schema.optionalKey(Schema.String),
  MessageFormat: Schema.optionalKey(Schema.String),
  SslClientCertificateArn: Schema.optionalKey(Schema.String),
  IncludeTransactionDetails: Schema.optionalKey(Schema.Boolean),
  SecurityProtocol: Schema.optionalKey(Schema.String),
  IncludeTableAlterOperations: Schema.optionalKey(Schema.Boolean),
  SslCaCertificateArn: Schema.optionalKey(Schema.String),
  IncludeControlDetails: Schema.optionalKey(Schema.Boolean),
  IncludePartitionValue: Schema.optionalKey(Schema.Boolean),
  NoHexPrefix: Schema.optionalKey(Schema.Boolean),
  SslClientKeyArn: Schema.optionalKey(Schema.String),
  SslClientKeyPassword: Schema.optionalKey(Schema.String),
  SaslUserName: Schema.optionalKey(Schema.String),
  MessageMaxBytes: Schema.optionalKey(Schema.Int),
  Topic: Schema.optionalKey(Schema.String),
  PartitionIncludeSchemaTable: Schema.optionalKey(Schema.Boolean),
  IncludeNullAndEmpty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KafkaSettings" });

const MySqlSettings = Schema.Struct({
  ServerTimezone: Schema.optionalKey(Schema.String),
  EventsPollInterval: Schema.optionalKey(Schema.Int),
  ParallelLoadThreads: Schema.optionalKey(Schema.Int),
  AfterConnectScript: Schema.optionalKey(Schema.String),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  TargetDbType: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  CleanSourceMetadataOnMismatch: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "MySqlSettings" });

const S3Settings = Schema.Struct({
  TimestampColumnName: Schema.optionalKey(Schema.String),
  EnableStatistics: Schema.optionalKey(Schema.Boolean),
  DatePartitionSequence: Schema.optionalKey(Schema.String),
  CsvNullValue: Schema.optionalKey(Schema.String),
  IncludeOpForFullLoad: Schema.optionalKey(Schema.Boolean),
  CdcInsertsAndUpdates: Schema.optionalKey(Schema.Boolean),
  BucketName: Schema.optionalKey(Schema.String),
  ServerSideEncryptionKmsKeyId: Schema.optionalKey(Schema.String),
  UseTaskStartTimeForFullLoadTimestamp: Schema.optionalKey(Schema.Boolean),
  GlueCatalogGeneration: Schema.optionalKey(Schema.Boolean),
  DataFormat: Schema.optionalKey(Schema.String),
  CsvDelimiter: Schema.optionalKey(Schema.String),
  AddTrailingPaddingCharacter: Schema.optionalKey(Schema.Boolean),
  IgnoreHeaderRows: Schema.optionalKey(Schema.Int),
  CannedAclForObjects: Schema.optionalKey(Schema.String),
  Rfc4180: Schema.optionalKey(Schema.Boolean),
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
  ParquetTimestampInMillisecond: Schema.optionalKey(Schema.Boolean),
  PreserveTransactions: Schema.optionalKey(Schema.Boolean),
  BucketFolder: Schema.optionalKey(Schema.String),
  DatePartitionDelimiter: Schema.optionalKey(Schema.String),
  EncodingType: Schema.optionalKey(Schema.String),
  AddColumnName: Schema.optionalKey(Schema.Boolean),
  CdcMinFileSize: Schema.optionalKey(Schema.Int),
  ParquetVersion: Schema.optionalKey(Schema.String),
  ExternalTableDefinition: Schema.optionalKey(Schema.String),
  UseCsvNoSupValue: Schema.optionalKey(Schema.Boolean),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  CdcPath: Schema.optionalKey(Schema.String),
  CsvNoSupValue: Schema.optionalKey(Schema.String),
  CdcMaxBatchInterval: Schema.optionalKey(Schema.Int),
  CsvRowDelimiter: Schema.optionalKey(Schema.String),
  RowGroupLength: Schema.optionalKey(Schema.Int),
  DataPageSize: Schema.optionalKey(Schema.Int),
  DatePartitionEnabled: Schema.optionalKey(Schema.Boolean),
  DictPageSizeLimit: Schema.optionalKey(Schema.Int),
  CompressionType: Schema.optionalKey(Schema.String),
  DatePartitionTimezone: Schema.optionalKey(Schema.String),
  CdcInsertsOnly: Schema.optionalKey(Schema.Boolean),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  EncryptionMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Settings" });

const KinesisSettings = Schema.Struct({
  MessageFormat: Schema.optionalKey(Schema.String),
  IncludeTransactionDetails: Schema.optionalKey(Schema.Boolean),
  IncludeTableAlterOperations: Schema.optionalKey(Schema.Boolean),
  IncludeControlDetails: Schema.optionalKey(Schema.Boolean),
  IncludePartitionValue: Schema.optionalKey(Schema.Boolean),
  StreamArn: Schema.optionalKey(Schema.String),
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
  NoHexPrefix: Schema.optionalKey(Schema.Boolean),
  PartitionIncludeSchemaTable: Schema.optionalKey(Schema.Boolean),
  IncludeNullAndEmpty: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "KinesisSettings" });

const RedshiftSettings = Schema.Struct({
  ConnectionTimeout: Schema.optionalKey(Schema.Int),
  MapBooleanAsBoolean: Schema.optionalKey(Schema.Boolean),
  AfterConnectScript: Schema.optionalKey(Schema.String),
  FileTransferUploadStreams: Schema.optionalKey(Schema.Int),
  BucketName: Schema.optionalKey(Schema.String),
  ServerSideEncryptionKmsKeyId: Schema.optionalKey(Schema.String),
  ExplicitIds: Schema.optionalKey(Schema.Boolean),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  TruncateColumns: Schema.optionalKey(Schema.Boolean),
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
  ReplaceChars: Schema.optionalKey(Schema.String),
  TimeFormat: Schema.optionalKey(Schema.String),
  BucketFolder: Schema.optionalKey(Schema.String),
  ReplaceInvalidChars: Schema.optionalKey(Schema.String),
  RemoveQuotes: Schema.optionalKey(Schema.Boolean),
  LoadTimeout: Schema.optionalKey(Schema.Int),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  TrimBlanks: Schema.optionalKey(Schema.Boolean),
  DateFormat: Schema.optionalKey(Schema.String),
  CompUpdate: Schema.optionalKey(Schema.Boolean),
  AcceptAnyDate: Schema.optionalKey(Schema.Boolean),
  WriteBufferSize: Schema.optionalKey(Schema.Int),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  CaseSensitiveNames: Schema.optionalKey(Schema.Boolean),
  EmptyAsNull: Schema.optionalKey(Schema.Boolean),
  EncryptionMode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RedshiftSettings" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const MongoDbSettings = Schema.Struct({
  Port: Schema.optionalKey(Schema.Int),
  ExtractDocId: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  AuthSource: Schema.optionalKey(Schema.String),
  AuthMechanism: Schema.optionalKey(Schema.String),
  Username: Schema.optionalKey(Schema.String),
  DocsToInvestigate: Schema.optionalKey(Schema.String),
  ServerName: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  AuthType: Schema.optionalKey(Schema.String),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  Password: Schema.optionalKey(Schema.String),
  NestingLevel: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MongoDbSettings" });

const IbmDb2Settings = Schema.Struct({
  LoadTimeout: Schema.optionalKey(Schema.Int),
  SetDataCaptureChanges: Schema.optionalKey(Schema.Boolean),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  KeepCsvFiles: Schema.optionalKey(Schema.Boolean),
  CurrentLsn: Schema.optionalKey(Schema.String),
  MaxKBytesPerRead: Schema.optionalKey(Schema.Int),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  WriteBufferSize: Schema.optionalKey(Schema.Int),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IbmDb2Settings" });

const NeptuneSettings = Schema.Struct({
  MaxRetryCount: Schema.optionalKey(Schema.Int),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  S3BucketFolder: Schema.optionalKey(Schema.String),
  ErrorRetryDuration: Schema.optionalKey(Schema.Int),
  IamAuthEnabled: Schema.optionalKey(Schema.Boolean),
  S3BucketName: Schema.optionalKey(Schema.String),
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "NeptuneSettings" });

const ElasticsearchSettings = Schema.Struct({
  EndpointUri: Schema.optionalKey(Schema.String),
  ErrorRetryDuration: Schema.optionalKey(Schema.Int),
  FullLoadErrorPercentage: Schema.optionalKey(Schema.Int),
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ElasticsearchSettings" });

const DocDbSettings = Schema.Struct({
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  DocsToInvestigate: Schema.optionalKey(Schema.Int),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  ExtractDocId: Schema.optionalKey(Schema.Boolean),
  NestingLevel: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DocDbSettings" });

const DynamoDbSettings = Schema.Struct({
  ServiceAccessRoleArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DynamoDbSettings" });

const MicrosoftSqlServerSettings = Schema.Struct({
  ReadBackupOnly: Schema.optionalKey(Schema.Boolean),
  TlogAccessMode: Schema.optionalKey(Schema.String),
  BcpPacketSize: Schema.optionalKey(Schema.Int),
  Port: Schema.optionalKey(Schema.Int),
  SafeguardPolicy: Schema.optionalKey(Schema.String),
  UseThirdPartyBackupDevice: Schema.optionalKey(Schema.Boolean),
  DatabaseName: Schema.optionalKey(Schema.String),
  UseBcpFullLoad: Schema.optionalKey(Schema.Boolean),
  Username: Schema.optionalKey(Schema.String),
  QuerySingleAlwaysOnNode: Schema.optionalKey(Schema.Boolean),
  ServerName: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  ControlTablesFileGroup: Schema.optionalKey(Schema.String),
  ForceLobLookup: Schema.optionalKey(Schema.Boolean),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  TrimSpaceInChar: Schema.optionalKey(Schema.Boolean),
  Password: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MicrosoftSqlServerSettings" });

const GcpMySQLSettings = Schema.Struct({
  AfterConnectScript: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(Schema.Int),
  DatabaseName: Schema.optionalKey(Schema.String),
  CleanSourceMetadataOnMismatch: Schema.optionalKey(Schema.Boolean),
  ServerTimezone: Schema.optionalKey(Schema.String),
  EventsPollInterval: Schema.optionalKey(Schema.Int),
  ParallelLoadThreads: Schema.optionalKey(Schema.Int),
  Username: Schema.optionalKey(Schema.String),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  ServerName: Schema.optionalKey(Schema.String),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  Password: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GcpMySQLSettings" });

const PostgreSqlSettings = Schema.Struct({
  PluginName: Schema.optionalKey(Schema.String),
  MapBooleanAsBoolean: Schema.optionalKey(Schema.Boolean),
  AfterConnectScript: Schema.optionalKey(Schema.String),
  ExecuteTimeout: Schema.optionalKey(Schema.Int),
  DdlArtifactsSchema: Schema.optionalKey(Schema.String),
  FailTasksOnLobTruncation: Schema.optionalKey(Schema.Boolean),
  HeartbeatEnable: Schema.optionalKey(Schema.Boolean),
  BabelfishDatabaseName: Schema.optionalKey(Schema.String),
  DatabaseMode: Schema.optionalKey(Schema.String),
  CaptureDdls: Schema.optionalKey(Schema.Boolean),
  MaxFileSize: Schema.optionalKey(Schema.Int),
  HeartbeatFrequency: Schema.optionalKey(Schema.Int),
  SecretsManagerSecretId: Schema.optionalKey(Schema.String),
  SecretsManagerAccessRoleArn: Schema.optionalKey(Schema.String),
  HeartbeatSchema: Schema.optionalKey(Schema.String),
  SlotName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PostgreSqlSettings" });

const ResourceInputProperties = Schema.Struct({
  SybaseSettings: Schema.optionalKey(SybaseSettings),
  RedisSettings: Schema.optionalKey(RedisSettings),
  OracleSettings: Schema.optionalKey(OracleSettings),
  KafkaSettings: Schema.optionalKey(KafkaSettings),
  Port: Schema.optionalKey(Schema.Int),
  MySqlSettings: Schema.optionalKey(MySqlSettings),
  S3Settings: Schema.optionalKey(S3Settings),
  ResourceIdentifier: Schema.optionalKey(Schema.String),
  KinesisSettings: Schema.optionalKey(KinesisSettings),
  SslMode: Schema.optionalKey(Schema.String),
  RedshiftSettings: Schema.optionalKey(RedshiftSettings),
  EndpointType: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  Password: Schema.optionalKey(Schema.String),
  MongoDbSettings: Schema.optionalKey(MongoDbSettings),
  IbmDb2Settings: Schema.optionalKey(IbmDb2Settings),
  KmsKeyId: Schema.optionalKey(Schema.String),
  DatabaseName: Schema.optionalKey(Schema.String),
  NeptuneSettings: Schema.optionalKey(NeptuneSettings),
  ElasticsearchSettings: Schema.optionalKey(ElasticsearchSettings),
  EngineName: Schema.String,
  DocDbSettings: Schema.optionalKey(DocDbSettings),
  DynamoDbSettings: Schema.optionalKey(DynamoDbSettings),
  Username: Schema.optionalKey(Schema.String),
  MicrosoftSqlServerSettings: Schema.optionalKey(MicrosoftSqlServerSettings),
  GcpMySQLSettings: Schema.optionalKey(GcpMySQLSettings),
  ServerName: Schema.optionalKey(Schema.String),
  ExtraConnectionAttributes: Schema.optionalKey(Schema.String),
  EndpointIdentifier: Schema.optionalKey(Schema.String),
  CertificateArn: Schema.optionalKey(Schema.String),
  PostgreSqlSettings: Schema.optionalKey(PostgreSqlSettings),
});

export type AWSEndpointProps = typeof AWSEndpointPropsSchema.Type;

export const AWSEndpointResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "dms",
  resource: "endpoint",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyId"], ["ResourceIdentifier"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEndpointResourceSchema,
);

export type AWSEndpointOutputs = typeof AWSEndpointOutputsSchema.Type;

export const AWSEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ExternalId: Schema.optionalKey(Schema.String),
});

export type AWSEndpointRequest = typeof AWSEndpointRequestSchema.Type;

export const AWSEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("endpoint"),
});

/**
 * The AWSEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEndpointResource<
  Props = AWSEndpointProps,
> extends ResourceDeclaration<
  typeof AWSEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The ExternalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExternalId() {
    return this.readOutput(
      "ExternalId",
      Schema.requiredKey(AWSEndpointOutputsSchema.fields.ExternalId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEndpointResource(fields);
}

/**
 * The AWSEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEndpoint = Effect.fn("AWSEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEndpointPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEndpointResourceTypeSchema,
    {
      propsSchema: AWSEndpointPropsSchema,
      requestSchema: AWSEndpointRequestSchema,
      outputsSchema: AWSEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEndpointResource = createAWSEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
